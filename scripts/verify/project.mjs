// verify-ebs project layer for the Event Booking System server (see the verify-ebs skill).
// The shared core (cli.mjs, core.mjs) runs one instance per checkout. This file says how to
// build and serve the API, what the doctor checks, how to call the API, the flows, and map-check.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';
import { VerifyError, findChrome, freePort, sleep, sourceRevision, waitForHttp } from './core.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SKILL = join('.agents', 'skills', 'verify-ebs');
// The API process gets these values; a shell MONGO_URI or .env never reaches it.
const SERVER_ENV = {
    NODE_ENV: 'test', // mounts the example module
    LOG_LEVEL: 'info',
    JWT_SECRET: 'verify-ebs-only-secret-0123456789abcdef0123',
    CORS_ORIGINS: 'http://localhost:5173',
    API_RATE_LIMIT_MAX: '10000',
    AUTH_RATE_LIMIT_MAX: '10000',
};
const DB_NAME = 'event-booking-system-verify';

// Where `up` put the database, next to state.json.
const serverFile = (root) => join(root, '.verify', 'server.json');
function readServer(root) {
    const file = serverFile(root);
    if (!existsSync(file)) throw new VerifyError('No server record.', 'Run `down` then `up`.');
    return JSON.parse(readFileSync(file, 'utf8'));
}

// mongod from MONGOD_BIN, the PATH, or ~/.local/opt/mongodb-*/bin.
function findMongod() {
    if (process.env.MONGOD_BIN && existsSync(process.env.MONGOD_BIN)) return process.env.MONGOD_BIN;
    for (const dir of (process.env.PATH ?? '').split(':')) {
        if (dir && existsSync(join(dir, 'mongod'))) return join(dir, 'mongod');
    }
    const opt = join(homedir(), '.local', 'opt');
    if (existsSync(opt)) {
        for (const name of readdirSync(opt).sort().reverse()) {
            const bin = join(opt, name, 'bin', 'mongod');
            if (name.startsWith('mongodb') && existsSync(bin)) return bin;
        }
    }
    return null;
}

// A fingerprint of what is in dist/: every file's path and bytes, in a fixed order.
function distFingerprint(root) {
    const dist = join(root, 'dist');
    if (!existsSync(dist)) return null;
    const hash = createHash('sha256');
    const files = readdirSync(dist, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => relative(dist, join(entry.parentPath, entry.name)))
        .sort();
    for (const file of files) {
        const bytes = readFileSync(join(dist, file));
        hash.update(`${file}\0${bytes.length}\0`).update(bytes);
    }
    return hash.digest('hex').slice(0, 16);
}

// The core starts Chrome after startApp returns and records nothing when that fails. So when
// this process exits without the core's full record (one with a Chrome pid), stop every
// process group that this `up` started, and remove the partial record.
function stopGroupsIfUpFailed(instance, appPid) {
    const state = instance.read();
    if (state?.processes?.app?.pid === appPid && state.processes.chrome?.pid) return;
    const ps = execFileSync('ps', ['-eo', 'pid=,ppid=,pgid='], { encoding: 'utf8' });
    for (const line of ps.trim().split('\n')) {
        const [pid, ppid, pgid] = line.trim().split(/\s+/).map(Number);
        if (ppid !== process.pid || pgid !== pid) continue; // only group leaders we started
        try {
            process.kill(-pid, 'SIGTERM');
        } catch {
            // already gone
        }
    }
    rmSync(instance.stateFile, { force: true });
}

// ---------- the API ----------

async function call(origin, method, path, body) {
    const res = await fetch(new URL(path, origin), {
        method,
        headers: body === undefined ? {} : { 'Content-Type': 'application/json' },
        body: body === undefined ? undefined : JSON.stringify(body),
    });
    const text = await res.text();
    let json = null;
    try {
        json = text ? JSON.parse(text) : null;
    } catch {
        // not JSON: keep the text
    }
    return { status: res.status, body: json ?? (text || null) };
}

const originOf = (state) => new URL(state.base).origin;

function parseBody(raw) {
    if (raw === undefined) return undefined;
    try {
        return JSON.parse(raw);
    } catch {
        throw new VerifyError(
            `The body is not JSON: ${raw}`,
            `Quote it, e.g. '{"firstName":"Ada"}'.`,
        );
    }
}

// ---------- flows ----------

// Each step names the router route it covers (map-check reads `route`), the request, the
// expected status, and an optional check of the body. `ctx` carries values between steps.
const ID = '64b7f0c2a1b2c3d4e5f60718'; // a valid ObjectId no flow creates
export const FLOWS = {
    example: {
        about: 'Example CRUD, then the 404, 422 and 409 cases, and the removed users list',
        steps: [
            {
                name: 'health',
                route: 'GET /health',
                request: () => ['GET', '/health'],
                status: 200,
                check: (b) => b?.status === 'ok',
            },
            {
                name: 'create',
                route: 'POST /api/v1/example',
                request: () => [
                    'POST',
                    '/api/v1/example',
                    { firstName: 'Ada', lastName: 'Lovelace' },
                ],
                status: 201,
                check: (b, ctx) => Boolean((ctx.id = b?.doc?.id)) && b.doc.firstName === 'Ada',
            },
            {
                name: 'read one',
                route: 'GET /api/v1/example/:id',
                request: (ctx) => ['GET', `/api/v1/example/${ctx.id}`],
                status: 200,
                check: (b, ctx) => b?.doc?.id === ctx.id && b.doc.lastName === 'Lovelace',
            },
            {
                name: 'list',
                route: 'GET /api/v1/example',
                request: () => ['GET', '/api/v1/example?page=1&limit=5'],
                status: 200,
                check: (b) => Array.isArray(b?.data) && b.total >= 1 && b.limit === 5,
            },
            {
                name: 'update',
                route: 'PATCH /api/v1/example/:id',
                request: (ctx) => ['PATCH', `/api/v1/example/${ctx.id}`, { lastName: 'King' }],
                status: 200,
                check: (b) => b?.doc?.firstName === 'Ada' && b.doc.lastName === 'King',
            },
            {
                name: 'delete',
                route: 'DELETE /api/v1/example/:id',
                request: (ctx) => ['DELETE', `/api/v1/example/${ctx.id}`],
                status: 204,
                check: (b) => b === null,
            },
            ...['GET', 'PATCH', 'DELETE'].map((method) => ({
                name: `${method.toLowerCase()} deleted id: 404`,
                route: `${method} /api/v1/example/:id`,
                request: (ctx) => [
                    method,
                    `/api/v1/example/${ctx.id}`,
                    method === 'PATCH' ? { firstName: 'Ada' } : undefined,
                ],
                status: 404,
                check: (b) =>
                    b?.error?.code === 'NOT_FOUND' && b.error.message === 'Example not found',
            })),
            {
                name: 'update missing id: 404',
                route: 'PATCH /api/v1/example/:id',
                request: () => ['PATCH', `/api/v1/example/${ID}`, { firstName: 'Ada' }],
                status: 404,
                check: (b) => b?.error?.message === 'Example not found',
            },
            {
                name: 'create empty firstName: 422',
                route: 'POST /api/v1/example',
                request: () => ['POST', '/api/v1/example', { firstName: '', lastName: 'L' }],
                status: 422,
                check: (b) => b?.error?.code === 'VALIDATION_ERROR',
            },
            {
                name: 'update bad id: 422',
                route: 'PATCH /api/v1/example/:id',
                request: () => ['PATCH', '/api/v1/example/not-an-id', { firstName: 'Ada' }],
                status: 422,
                check: (b) => b?.error?.code === 'VALIDATION_ERROR',
            },
            {
                name: 'update empty body: 422',
                route: 'PATCH /api/v1/example/:id',
                request: () => ['PATCH', `/api/v1/example/${ID}`, {}],
                status: 422,
                check: (b) => b?.error?.code === 'VALIDATION_ERROR',
            },
            {
                name: 'list page=0: 422',
                route: 'GET /api/v1/example',
                request: () => ['GET', '/api/v1/example?page=0'],
                status: 422,
                check: (b) => b?.error?.code === 'VALIDATION_ERROR',
            },
            {
                name: 'register',
                route: 'POST /api/v1/auth/register',
                request: (ctx) => [
                    'POST',
                    '/api/v1/auth/register',
                    {
                        name: 'Verify User',
                        email: (ctx.email = `verify-${Date.now()}@example.com`),
                        password: 'Password123!',
                    },
                ],
                status: 201,
                check: (b) =>
                    typeof b?.message === 'string' && !JSON.stringify(b).includes('Password123!'),
            },
            {
                name: 'register same email: 409',
                route: 'POST /api/v1/auth/register',
                request: (ctx) => [
                    'POST',
                    '/api/v1/auth/register',
                    { name: 'Verify User', email: ctx.email, password: 'Password123!' },
                ],
                status: 409,
                check: (b) => b?.error?.code === 'EMAIL_TAKEN',
            },
            {
                name: 'register bad email: 422',
                route: 'POST /api/v1/auth/register',
                request: () => [
                    'POST',
                    '/api/v1/auth/register',
                    { name: 'Verify User', email: 'not-an-email', password: 'Password123!' },
                ],
                status: 422,
                check: (b) => b?.error?.code === 'VALIDATION_ERROR',
            },
            {
                name: 'users list removed: 404',
                route: null, // not a route any more
                request: () => ['GET', '/api/v1/users'],
                status: 404,
                check: (b) => b?.error?.code === 'NOT_FOUND',
            },
        ],
    },
};

async function runFlow(name, state) {
    const flow = FLOWS[name];
    if (!flow) throw new VerifyError(`Unknown flow "${name}".`, 'Run `flow --list`.');
    const ctx = {};
    const steps = [];
    for (const step of flow.steps) {
        const [method, path, body] = step.request(ctx);
        const res = await call(originOf(state), method, path, body);
        const ok =
            res.status === step.status && (!step.check || Boolean(step.check(res.body, ctx)));
        steps.push({
            step: step.name,
            request: `${method} ${path}`,
            expected: step.status,
            status: res.status,
            ok,
            ...(ok ? {} : { body: res.body }),
        });
        if (!ok && ['create'].includes(step.name)) break; // later steps need the id
    }
    const file = join(ROOT, state.evidence, `flow-${name}.json`);
    writeFileSync(
        file,
        JSON.stringify(
            { flow: name, revision: state.revision, at: new Date().toISOString(), steps },
            null,
            2,
        ) + '\n',
    );
    const failed = steps.filter((s) => !s.ok).length;
    return {
        ok: failed === 0 && steps.length === flow.steps.length,
        flow: name,
        passed: steps.length - failed,
        failed,
        steps,
        evidence: relative(ROOT, file),
    };
}

// ---------- map-check: the feature map and the flows cover every route ----------

const SECTIONS = [
    'Sub-features',
    'How to get to it (user POV)',
    'Driving it with verify-ebs',
    'What proves it works',
    'Gotchas',
];

function appRoutes(root) {
    const out = execFileSync(
        process.execPath,
        ['--import', 'tsx', join('scripts', 'verify', 'list-routes.mjs')],
        {
            cwd: root,
            env: {
                PATH: process.env.PATH ?? '',
                HOME: process.env.HOME ?? '',
                NODE_ENV: 'test',
                LOG_LEVEL: 'error',
            },
            encoding: 'utf8',
        },
    );
    return JSON.parse(out.trim().split('\n').pop());
}

export function mapCheck(root) {
    const routes = appRoutes(root);
    const readme = join(root, SKILL, 'features', 'README.md');
    const map = existsSync(readme) ? readFileSync(readme, 'utf8') : '';
    // Table rows: | `METHOD /path` | [Feature](file.md) | tickets |
    const rows = map
        .split('\n')
        .map((line) => line.match(/^\|\s*`([A-Z]+ [^`]+)`\s*\|\s*\[[^\]]*\]\(([^)]+)\)/))
        .filter(Boolean)
        .map((m) => ({ route: m[1], file: m[2] }));
    const mapped = new Set(rows.map((r) => r.route));
    const known = new Set(routes);
    const covered = new Set(Object.values(FLOWS).flatMap((f) => f.steps.map((s) => s.route)));
    const problems = [];
    if (!map) problems.push(`missing ${relative(root, readme)}`);
    for (const route of routes) {
        if (!mapped.has(route)) problems.push(`${route} is not in the feature map`);
        if (!covered.has(route)) problems.push(`${route} is not in any flow`);
    }
    for (const { route } of rows) {
        if (!known.has(route))
            problems.push(`${route} is in the feature map, but the app has no such route`);
    }
    for (const route of covered) {
        if (route && !known.has(route))
            problems.push(`a flow step names ${route}, but the app has no such route`);
    }
    for (const file of new Set(rows.map((r) => r.file))) {
        const path = join(root, SKILL, 'features', file);
        if (!existsSync(path)) {
            problems.push(`${file} is linked from the map but does not exist`);
            continue;
        }
        const text = readFileSync(path, 'utf8');
        for (const section of SECTIONS) {
            if (!text.includes(`## ${section}`))
                problems.push(`${file} has no "## ${section}" section`);
        }
    }
    return { ok: problems.length === 0, routes: routes.length, mapped: rows.length, problems };
}

// ---------- the project layer ----------

export default {
    name: 'event-booking-system-server',
    defaultWidths: '1440',
    help: [
        'up [--no-build]                    also starts a private MongoDB replica set (rs0) for this instance',
        'api <METHOD> <path> [json] [--expect <status>]   call the running API; the call is logged to the evidence folder',
        'flow <name> | flow --list          run a whole API journey; results go to the evidence folder',
        'map-check                          feature map and flows cover every route (no instance needed)',
    ],

    // Builds dist/, starts mongod (rs0) and the built server in one process group on free ports.
    async startApp(instance, args) {
        // Fail before the build when there is no Chrome binary at all.
        if (!findChrome()) {
            throw new VerifyError(
                'No Chrome found.',
                'Set CHROME_BIN, or install one under ~/.cache/ms-playwright (npx playwright install chromium-headless-shell).',
            );
        }
        // build.json holds the source revision dist/ was built from (doctor compares it with the
        // source) and a fingerprint of dist/ itself (so a later `npm run build` is seen).
        const buildFile = join(instance.dir, 'build.json');
        let revision;
        if (args['no-build']) {
            if (!existsSync(buildFile)) {
                throw new VerifyError(
                    'No record of a verify build to reuse.',
                    'Run `up` without --no-build.',
                );
            }
            const build = JSON.parse(readFileSync(buildFile, 'utf8'));
            if (build.dist !== distFingerprint(instance.root)) {
                throw new VerifyError(
                    'dist/ is not the verify build: it changed after `up` built it.',
                    'Run `up` without --no-build.',
                );
            }
            revision = build.revision;
        } else {
            revision = sourceRevision(instance.root);
            rmSync(buildFile, { force: true });
            try {
                execFileSync('npm', ['run', 'build'], { cwd: instance.root, stdio: 'pipe' });
            } catch (err) {
                throw new VerifyError(
                    `Build failed: ${String(err.stdout).slice(-1500)}`,
                    'Fix the TypeScript errors (npm run build).',
                );
            }
            mkdirSync(instance.dir, { recursive: true });
            const dist = distFingerprint(instance.root);
            writeFileSync(buildFile, JSON.stringify({ revision, dist }, null, 2) + '\n');
        }
        const mongod = findMongod();
        if (!mongod) {
            throw new VerifyError(
                'No mongod found.',
                'Install MongoDB 8, or set MONGOD_BIN to the mongod binary.',
            );
        }
        const [port, dbPort] = [await freePort(), await freePort()];
        const dbPath = join(instance.dir, 'mongo');
        rmSync(dbPath, { recursive: true, force: true });
        mkdirSync(dbPath, { recursive: true });
        const mongoUri = `mongodb://127.0.0.1:${dbPort}/${DB_NAME}?replicaSet=rs0`;
        const proc = instance.start(
            'app',
            process.execPath,
            [join('scripts', 'verify', 'stack.mjs')],
            {
                ...SERVER_ENV,
                PORT: String(port),
                MONGO_URI: mongoUri,
                VERIFY_MONGOD: mongod,
                VERIFY_DB_PORT: String(dbPort),
                VERIFY_DB_PATH: dbPath,
            },
        );
        // Record the stack now: `down` can stop it even if this process dies before the core
        // writes its record (no Chrome pid yet, so the core's `up` restarts it, not reuses it).
        instance.write({
            processes: { app: proc, chrome: { pid: null } },
            chromeProfile: join(instance.dir, 'chrome-profile'),
        });
        process.once('exit', () => stopGroupsIfUpFailed(instance, proc.pid));
        const base = `http://127.0.0.1:${port}/health`;
        await waitForHttp(base, 'The server');
        writeFileSync(
            serverFile(instance.root),
            JSON.stringify({ mongoUri, mongod, dbPath }, null, 2) + '\n',
        );
        return { ...proc, base, revision };
    },

    async doctor(_page, state) {
        const checks = [];
        const buildFile = join(ROOT, '.verify', 'build.json');
        const build = existsSync(buildFile) ? JSON.parse(readFileSync(buildFile, 'utf8')) : {};
        const dist = distFingerprint(ROOT);
        checks.push({
            check: 'dist/ is the verify build',
            ok: build.dist === dist,
            detail: `recorded ${build.dist}, dist/ now ${dist}`,
            ...(build.dist === dist ? {} : { hint: 'Run `down` then `up` to rebuild.' }),
        });
        const origin = originOf(state);
        const health = await call(origin, 'GET', '/health');
        checks.push({
            check: 'GET /health says ok',
            ok: health.status === 200 && health.body?.status === 'ok',
            detail: `HTTP ${health.status}`,
        });
        const { mongoUri } = readServer(ROOT);
        let conn;
        try {
            conn = await mongoose
                .createConnection(mongoUri, { serverSelectionTimeoutMS: 3000 })
                .asPromise();
            const hello = await conn.db.admin().command({ hello: 1 });
            checks.push({
                check: 'MongoDB is the primary of replica set rs0',
                ok: hello.setName === 'rs0' && hello.isWritablePrimary === true,
                detail: `${mongoUri.replace(/\?.*$/, '')} setName=${hello.setName} primary=${hello.isWritablePrimary}`,
            });
        } catch (err) {
            checks.push({
                check: 'MongoDB is the primary of replica set rs0',
                ok: false,
                detail: err.message,
            });
        } finally {
            await conn?.close();
        }
        const example = await call(origin, 'GET', '/api/v1/example?limit=1');
        checks.push({
            check: 'example module mounted (NODE_ENV=test)',
            ok: example.status === 200,
            detail: `GET /api/v1/example -> HTTP ${example.status}`,
        });
        return { checks };
    },

    // Opens an API address in the instance's Chrome tab (the JSON shows as text).
    async go(page, path) {
        const state = JSON.parse(readFileSync(join(ROOT, '.verify', 'state.json'), 'utf8'));
        await page.navigate(new URL(path, originOf(state)).href);
        return { path };
    },

    async settle() {
        await sleep(100);
    },

    commands: {
        async api(args, { instance }) {
            const state = instance.require();
            const [method, path, raw] = args._;
            if (!method || !path)
                throw new VerifyError(
                    'Missing method or path.',
                    'Example: api GET /api/v1/example',
                );
            const res = await call(originOf(state), method.toUpperCase(), path, parseBody(raw));
            const expect = args.expect === undefined ? null : Number(args.expect);
            const entry = {
                at: new Date().toISOString(),
                request: `${method.toUpperCase()} ${path}`,
                body: parseBody(raw),
                status: res.status,
                response: res.body,
            };
            appendFileSync(
                join(ROOT, state.evidence, 'api-calls.jsonl'),
                JSON.stringify(entry) + '\n',
            );
            return {
                ok: expect === null || res.status === expect,
                status: res.status,
                body: res.body,
            };
        },

        async flow(args, { instance }) {
            if (args.list) {
                return {
                    ok: true,
                    flows: Object.entries(FLOWS).map(([name, f]) => ({
                        name,
                        about: f.about,
                        steps: f.steps.length,
                    })),
                };
            }
            const name = args._[0];
            if (!name) throw new VerifyError('Missing the flow name.', 'Run `flow --list`.');
            return runFlow(name, instance.require());
        },

        'map-check'(_args, { root }) {
            return mapCheck(root);
        },
    },
};

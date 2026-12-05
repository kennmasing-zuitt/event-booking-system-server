import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';
import { describe, expect, it } from 'vitest';
import { env } from '../config/env.js';

const exampleFile = (name: string) => parseEnv(readFileSync(name, 'utf8'));

// Loads env.ts in a fresh process with only the given variables set
function loadEnv(vars: Record<string, string>) {
    const out = execFileSync(
        process.execPath,
        [
            '--import',
            'tsx',
            '--input-type=module',
            '-e',
            "const { env } = await import('./src/core/config/env.ts');" +
                'console.log(JSON.stringify({ MONGO_URI: env.MONGO_URI, CORS_ORIGINS: env.CORS_ORIGINS }));',
        ],
        { env: vars, encoding: 'utf8' },
    );
    return JSON.parse(out) as { MONGO_URI: string; CORS_ORIGINS: string[] };
}

describe('configuration', () => {
    it('development defaults point at this project and the local client', () => {
        const dev = loadEnv({ NODE_ENV: 'development' });

        expect(dev.MONGO_URI).toBe('mongodb://localhost:27017/event-booking-system?replicaSet=rs0');
        expect(dev.CORS_ORIGINS).toEqual(['http://localhost:5173']);
    });

    it('.env.example has exactly the variables that env.ts reads', () => {
        expect(Object.keys(exampleFile('.env.example')).sort()).toEqual(Object.keys(env).sort());
    });

    it('.env.example uses the development defaults', () => {
        const file = exampleFile('.env.example');
        const dev = loadEnv({ NODE_ENV: 'development' });

        expect(file.MONGO_URI).toBe(dev.MONGO_URI);
        expect(file.CORS_ORIGINS).toBe(dev.CORS_ORIGINS.join(','));
    });

    it('.env.test.example reads only known variables and a test database', () => {
        const file = exampleFile('.env.test.example');

        expect(Object.keys(env)).toEqual(expect.arrayContaining(Object.keys(file)));
        expect(new URL(file.MONGO_URI!).pathname).toContain('test');
    });
});

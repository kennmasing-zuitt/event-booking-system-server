import mongoose from 'mongoose';
import { afterEach, describe, expect, it, vi } from 'vitest';

const names = async () => (await import('../index.js')).mods.map((m) => m.name);

describe('module registration', () => {
    afterEach(() => {
        vi.doUnmock('../../core/config/env.js');
        vi.resetModules();
    });

    it('registers the example module when NODE_ENV is test', async () => {
        expect(await names()).toEqual(expect.arrayContaining(['example', 'auth']));
    });

    it.each(['development', 'production'])(
        'does not register the example module when NODE_ENV is %s',
        async (nodeEnv) => {
            vi.resetModules();
            // The re-import compiles the models again; mongoose keeps one registry per process.
            mongoose.deleteModel(/.*/);
            vi.doMock('../../core/config/env.js', async (importOriginal) => {
                const { env } = await importOriginal<typeof import('../../core/config/env.js')>();
                return {
                    env: {
                        ...env,
                        NODE_ENV: nodeEnv,
                        isTest: false,
                        isDev: nodeEnv === 'development',
                        isDevelopment: nodeEnv === 'development',
                        isProduction: nodeEnv === 'production',
                        isProd: nodeEnv === 'production',
                    },
                };
            });

            const list = await names();

            expect(list).not.toContain('example');
            expect(list).toContain('auth');
        },
    );
});

// vitest.config.ts (project root)
import { existsSync, readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';
import { defineConfig } from 'vitest/config';

// Load .env.test when it exists. In CI there's no file; the workflow sets the variables instead.
const testEnv = existsSync('.env.test') ? parseEnv(readFileSync('.env.test', 'utf8')) : {};

export default defineConfig({
    test: {
        env: testEnv as Record<string, string>,
        include: ['src/**/*.test.ts'],
        setupFiles: ['src/tests/setup.ts'],
        // All test files share one database, so run them one at a time
        fileParallelism: false,
        testTimeout: 15_000,
    },
});

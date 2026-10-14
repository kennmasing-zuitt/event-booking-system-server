// tests/setup.ts
// Runs before every test file (see setupFiles in vitest.config.ts).
import mongoose from 'mongoose';
import { beforeAll, afterEach, afterAll } from 'vitest';
import { env } from '../core/config/env.js';
import { connectDB, disconnectDB } from '../core/loaders/connectToMongo.js';

beforeAll(async () => {
    // Safety guard: tests delete data, so never run them against a real database
    if (!env.MONGO_URI.includes('test')) {
        throw new Error(`Refusing to run tests: MONGO_URI database name must contain "test"`);
    }
    await connectDB();
});

afterEach(async () => {
    // Start every test from an empty database
    const db = mongoose.connection.db;
    if (!db) return;
    const collections = await db.collections();
    await Promise.all(collections.map((c) => c.deleteMany({})));
});

afterAll(async () => {
    await disconnectDB();
});

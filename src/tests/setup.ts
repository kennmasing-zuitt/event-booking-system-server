// tests/setup.ts
// Runs before every test file (see setupFiles in vitest.config.ts).
import mongoose from 'mongoose';
import { beforeAll, afterEach, afterAll } from 'vitest';
import { connectDB, disconnectDB } from '../core/loaders/connectToMongo.js';

beforeAll(async () => {
    // Safety guard: tests delete data, so never run them against a real database
    await connectDB();
    const dbName = mongoose.connection.name;
    if (!dbName.includes('test')) {
        await disconnectDB();
        throw new Error(`Refusing to run tests: database "${dbName}" must contain "test"`);
    }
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

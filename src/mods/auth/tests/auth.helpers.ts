// src/tests/helpers.ts
import request from 'supertest';
import { createApp } from '../../../core/loaders/app.js';
import { authService } from '../service/index.js';

export const app = createApp();
export const api = () => request(app);

export const testUser = {
    name: 'Test User',
    email: 'test@example.com',
    password: 'Password123!',
};

// Seeds a user directly through the service (no HTTP)
export async function registerTestUser(overrides: Partial<typeof testUser> = {}) {
    const body = { ...testUser, ...overrides };
    const user = await authService.register(body.name, body.email, body.password);
    return { user, body };
}

export const bearer = (token: string) => ({ Authorization: `Bearer ${token}` });

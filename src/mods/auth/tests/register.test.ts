import { describe, it, expect } from 'vitest';
import { usersService } from '../../users/service/index.js';
import { api, registerTestUser, testUser } from './auth.helpers.js';

const REGISTER = '/api/v1/auth/register';

describe('POST /api/v1/auth/register', () => {
    it('creates a user without returning the password', async () => {
        const res = await api().post(REGISTER).send(testUser);

        expect(res.status).toBe(201);
        expect(res.body).toEqual({ message: 'Registered! You can now log in.' });

        const user = await usersService.findByEmail(testUser.email);
        expect(user).toBeTruthy();
        expect(user!.password).not.toBe(testUser.password);
    });

    it('rejects a duplicate email with 409 EMAIL_TAKEN', async () => {
        await registerTestUser(); // seed via service
        const res = await api().post(REGISTER).send(testUser); // hit the route

        expect(res.status).toBe(409);
        expect(res.body.error.code).toBe('EMAIL_TAKEN');
    });
});

import { describe, it, expect } from 'vitest';
import { usersService } from '../../users/service/index.js';
import { api, registerTestUser, testUser } from './auth.helpers.js';
import { AUTH_URLS } from '../rest/routes/paths.js';

// const AUTH_URLS.register = '/api/v1/auth/register';

describe(`POST ${AUTH_URLS.register}`, () => {
    it('creates a user without returning the password', async () => {
        const res = await api().post(AUTH_URLS.register).send(testUser);

        expect(res.status).toBe(201);
        expect(res.body).toEqual({ message: 'Registered! You can now log in.' });

        const user = await usersService.findByEmail(testUser.email);
        expect(user).toBeTruthy();
        expect(user!.password).not.toBe(testUser.password);
    });

    it('rejects a duplicate email with 409 EMAIL_TAKEN', async () => {
        await registerTestUser(); // seed via service
        const res = await api().post(AUTH_URLS.register).send(testUser); // hit the route

        expect(res.status).toBe(409);
        expect(res.body.error.code).toBe('EMAIL_TAKEN');
    });

    it('rejects invalid input with 422 VALIDATION_ERROR and creates no user', async () => {
        const res = await api()
            .post(AUTH_URLS.register)
            .send({ ...testUser, email: 'not-an-email' });

        expect(res.status).toBe(422);
        expect(res.body.error.code).toBe('VALIDATION_ERROR');
        expect(await usersService.findByEmail('not-an-email')).toBeNull();
    });
});

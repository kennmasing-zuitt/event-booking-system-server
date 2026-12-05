import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../loaders/app.js';

const api = () => request(createApp());

describe('mounted routes', () => {
    it('answers GET /health with 200', async () => {
        const res = await api().get('/health');

        expect(res.status).toBe(200);
        expect(res.body).toEqual({ status: 'ok' });
    });

    it('has no users list route: GET /api/v1/users gives 404', async () => {
        const res = await api().get('/api/v1/users');

        expect(res.status).toBe(404);
        expect(res.body.error.code).toBe('NOT_FOUND');
    });
});

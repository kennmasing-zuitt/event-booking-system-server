import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../../../core/loaders/app.js';
import { EXAMPLE_URLS, exampleUrl } from '../rest/routes/paths.js';

const api = () => request(createApp());
// A valid ObjectId that no test creates
const MISSING_ID = '64b7f0c2a1b2c3d4e5f60718';

async function createOne(body = { firstName: 'Ada', lastName: 'Lovelace' }) {
    const res = await api().post(EXAMPLE_URLS.collection).send(body);
    expect(res.status).toBe(201);
    return res.body.doc as { id: string; firstName: string; lastName: string };
}

describe('example module (REST, test only)', () => {
    it('POST creates a record and returns it with 201', async () => {
        const res = await api()
            .post(EXAMPLE_URLS.collection)
            .send({ firstName: ' Ada ', lastName: 'Lovelace' });

        expect(res.status).toBe(201);
        expect(res.body.doc).toMatchObject({ firstName: 'Ada', lastName: 'Lovelace' });
        expect(res.body.doc.id).toMatch(/^[0-9a-f]{24}$/);
    });

    it('GET /:id reads one record', async () => {
        const created = await createOne();

        const res = await api().get(exampleUrl(created.id));

        expect(res.status).toBe(200);
        expect(res.body.doc).toMatchObject({ id: created.id, firstName: 'Ada' });
    });

    it('GET / lists records with pagination', async () => {
        await createOne();
        await createOne({ firstName: 'Grace', lastName: 'Hopper' });

        const res = await api().get(EXAMPLE_URLS.collection).query({ page: 1, limit: 1 });

        expect(res.status).toBe(200);
        expect(res.body).toMatchObject({ page: 1, limit: 1, total: 2, totalPages: 2 });
        expect(res.body.data).toHaveLength(1);
    });

    it('PATCH /:id changes only the sent fields', async () => {
        const created = await createOne();

        const res = await api().patch(exampleUrl(created.id)).send({ lastName: 'King' });

        expect(res.status).toBe(200);
        expect(res.body.doc).toMatchObject({ id: created.id, firstName: 'Ada', lastName: 'King' });
        const read = await api().get(exampleUrl(created.id));
        expect(read.body.doc).toMatchObject({ firstName: 'Ada', lastName: 'King' });
    });

    it('DELETE /:id removes the record with 204, then GET gives 404', async () => {
        const created = await createOne();

        const res = await api().delete(exampleUrl(created.id));

        expect(res.status).toBe(204);
        expect(res.text).toBe('');
        const read = await api().get(exampleUrl(created.id));
        expect(read.status).toBe(404);
    });

    it.each([
        ['GET', () => api().get(exampleUrl(MISSING_ID))],
        ['PATCH', () => api().patch(exampleUrl(MISSING_ID)).send({ firstName: 'Ada' })],
        ['DELETE', () => api().delete(exampleUrl(MISSING_ID))],
    ])('%s of a missing id gives 404 NOT_FOUND', async (_method, send) => {
        const res = await send();

        expect(res.status).toBe(404);
        expect(res.body.error.code).toBe('NOT_FOUND');
        // The service answered, not the catch-all for unknown routes
        expect(res.body.error.message).toBe('Example not found');
    });

    it.each([
        [
            'POST with an empty firstName',
            () => api().post(EXAMPLE_URLS.collection).send({ firstName: '', lastName: 'L' }),
        ],
        ['GET with page=0', () => api().get(EXAMPLE_URLS.collection).query({ page: 0 })],
        ['GET with an id that is not an ObjectId', () => api().get(exampleUrl('not-an-id'))],
        [
            'PATCH with an id that is not an ObjectId',
            () => api().patch(exampleUrl('not-an-id')).send({ firstName: 'A' }),
        ],
        ['PATCH with an empty body', () => api().patch(exampleUrl(MISSING_ID)).send({})],
        [
            'PATCH with a blank lastName',
            () => api().patch(exampleUrl(MISSING_ID)).send({ lastName: ' ' }),
        ],
        ['DELETE with an id that is not an ObjectId', () => api().delete(exampleUrl('not-an-id'))],
    ])('%s gives 422 VALIDATION_ERROR', async (_case, send) => {
        const res = await send();

        expect(res.status).toBe(422);
        expect(res.body.error.code).toBe('VALIDATION_ERROR');
    });

    it('a rejected PATCH leaves the record unchanged', async () => {
        const created = await createOne();

        const res = await api().patch(exampleUrl(created.id)).send({ firstName: '' });

        expect(res.status).toBe(422);
        const read = await api().get(exampleUrl(created.id));
        expect(read.body.doc).toMatchObject({ firstName: 'Ada', lastName: 'Lovelace' });
    });
});

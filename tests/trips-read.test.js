
import { describe, expect, test } from 'vitest';
import request from 'supertest';
import app from '../app.js';

describe('GET /api/trips', () => {
    test('returns all trips successfully', async () => {
        const response = await request(app).get('/api/trips');

        expect(response.status).toBe(200);
        expect(response.body.data).toBeInstanceOf(Array);
        expect(response.body.data.length).toBeGreaterThan(0);
        expect(response.body.pagination.totalItems).toBe(6);
    });

    test('returns the expected fields for each trip', async () => {
        const response = await request(app).get('/api/trips');

        expect(response.status).toBe(200);

        const trip = response.body.data[0];

        expect(trip).toHaveProperty('id');
        expect(trip).toHaveProperty('name');
        expect(trip).toHaveProperty('description');
        expect(trip).toHaveProperty('region');
        expect(trip).toHaveProperty('startStation');
        expect(trip).toHaveProperty('endStation');
        expect(trip).toHaveProperty('highlights');
        expect(trip).toHaveProperty('operatingMonths');
    });
});

describe('GET /api/trips/:id', () => {
    test('returns a trip by its ID', async () => {
        const response = await request(app)
            .get('/api/trips/alpine-panorama');

        expect(response.status).toBe(200);
        expect(response.body.id).toBe('alpine-panorama');
        expect(response.body.name).toBeTruthy();
        expect(response.body.region).toBeTruthy();
        expect(response.body.startStation).toBeTruthy();
        expect(response.body.endStation).toBeTruthy();
    });

    test('returns 404 when the trip does not exist', async () => {
        const response = await request(app)
            .get('/api/trips/nonexistent-trip');

        expect(response.status).toBe(404);
        expect(response.body).toEqual({
            error: 'Trip not found',
        });
    });
});

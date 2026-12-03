import { beforeEach, describe, expect, test } from 'vitest';
import request from 'supertest';
import bcrypt from 'bcrypt';
import app from '../app.js';

import bookingModel from '../src/models/schemas/bookings.js';
import userModel from '../src/models/schemas/users.js';
import roleModel from '../src/models/schemas/roles.js';

import { createUser } from '../src/models/users.js';

const CUSTOMER_A = {
    displayName: 'Booking Test Customer A',
    username: 'bookingtestcustomerA',
    email: 'bookingtestA@example.com',
    password: 'CustomerPass123',
};

const CUSTOMER_B = {
    displayName: 'Booking Test Customer B',
    username: 'bookingtestcustomerB',
    email: 'bookingtestB@example.com',
    password: 'CustomerPass123',
};

const ADMIN = {
    displayName: 'Booking Test Admin',
    username: 'bookingtestadmin',
    email: 'bookingtestadmin@example.com',
    password: 'AdminPass123',
};

async function createTestUsers() {
    const adminRole = await roleModel.findOne({ name: 'admin' });

    await createUser(CUSTOMER_A);
    await createUser(CUSTOMER_B);

    const passwordHash = await bcrypt.hash(ADMIN.password, 12);

    await userModel.create({
        displayName: ADMIN.displayName,
        username: ADMIN.username,
        email: ADMIN.email,
        passwordHash,
        role: adminRole._id,
    });
}

async function loginAs(user) {
    const agent = request.agent(app);

    await agent.post('/login').send({
        email: user.email,
        password: user.password,
    });

    return agent;
}

async function createBooking({
    id,
    email,
    createdAt = new Date(),
}) {
    return bookingModel.create({
        id,
        scheduleId: 1,
        tripId: 'test-trip',
        ticketClass: 'First Class',
        selectedDay: '2026-12-15',
        passengers: [
            {
                firstName: 'Test',
                lastName: 'Passenger',
                email,
                phone: '0240000000',
            },
        ],
        createdAt,
        updatedAt: createdAt,
    });
}

describe('Bookings API Read Tests', () => {
    beforeEach(async () => {
        await createTestUsers();
    });

    test('A customer with no bookings receives an empty array', async () => {
        const customer = await loginAs(CUSTOMER_A);

        const response = await customer.get('/api/bookings/me');

        expect(response.status).toBe(200);
        expect(response.body).toEqual([]);
    });

    test('A customer only receives their own bookings', async () => {
        await createBooking({
            id: 'booking-A1',
            email: CUSTOMER_A.email,
        });

        await createBooking({
            id: 'booking-A2',
            email: CUSTOMER_A.email,
        });

        await createBooking({
            id: 'booking-B1',
            email: CUSTOMER_B.email,
        });

        const customer = await loginAs(CUSTOMER_A);

        const response = await customer.get('/api/bookings/me');

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(2);

        const bookingIds = response.body.map((booking) => booking.id);

        expect(bookingIds).toContain('booking-A1');
        expect(bookingIds).toContain('booking-A2');
        expect(bookingIds).not.toContain('booking-B1');
    });

    test('An admin can retrieve all bookings', async () => {
        await createBooking({
            id: 'booking-admin-A1',
            email: CUSTOMER_A.email,
        });

        await createBooking({
            id: 'booking-admin-A2',
            email: CUSTOMER_A.email,
        });

        await createBooking({
            id: 'booking-admin-B1',
            email: CUSTOMER_B.email,
        });

        const admin = await loginAs(ADMIN);

        const response = await admin.get('/api/bookings');

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(3);

        const bookingIds = response.body.map((booking) => booking.id);

        expect(bookingIds).toContain('booking-admin-A1');
        expect(bookingIds).toContain('booking-admin-A2');
        expect(bookingIds).toContain('booking-admin-B1');
    });

    test('An admin with no bookings receives an empty array', async () => {
        const admin = await loginAs(ADMIN);

        const response = await admin.get('/api/bookings');

        expect(response.status).toBe(200);
        expect(response.body).toEqual([]);
    });

    test('A customer cannot retrieve all bookings', async () => {
        const customer = await loginAs(CUSTOMER_A);

        const response = await customer.get('/api/bookings');

        expect(response.status).toBe(403);
    });

    test('An unauthenticated visitor cannot retrieve their bookings', async () => {
        const response = await request(app).get('/api/bookings/me');

        expect(response.status).toBe(401);
    });
});

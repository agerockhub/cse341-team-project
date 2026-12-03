import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../app.js';
import bookingModel from '../src/models/schemas/bookings.js';

describe('Booking creation', () => {
  it('should create a booking when valid booking details are submitted', async () => {
    const bookingDetails = {
      scheduleId: '1',
      tripId: 'alpine-panorama',
      ticketClass: 'standard',
      selectedDay: 'monday',
      'passengers[0][firstName]': 'John',
      'passengers[0][lastName]': 'Doe',
      'passengers[0][email]': 'john@example.com',
      'passengers[0][phone]': '0241234567',
    };

    const response = await request(app)
      .post('/trips/book')
      .type('form')
      .send(bookingDetails);

    expect(response.status).toBe(302);
    expect(response.headers.location).toMatch(
      /^\/trips\/confirmation\/JR[A-Z0-9]+$/
    );

    const confirmationCode = response.headers.location.split('/').pop();

    const savedBooking = await bookingModel
      .findOne({ id: confirmationCode })
      .lean();

    expect(savedBooking).not.toBeNull();
    expect(savedBooking.tripId).toBe('alpine-panorama');
    expect(savedBooking.scheduleId).toBe(1);
    expect(savedBooking.ticketClass).toBe('standard');
    expect(savedBooking.selectedDay).toBe('monday');
    expect(savedBooking.passengers[0].email).toBe('john@example.com');
  });

  it('should reject a booking when required passenger information is missing', async () => {
    const bookingDetails = {
      scheduleId: '1',
      tripId: 'alpine-panorama',
      ticketClass: 'standard',
      selectedDay: 'monday',
      'passengers[0][firstName]': 'John',
      'passengers[0][lastName]': 'Doe',
      'passengers[0][email]': '',
      'passengers[0][phone]': '0241234567',
    };

    const response = await request(app)
      .post('/trips/book')
      .type('form')
      .send(bookingDetails);

    expect(response.status).toBe(400);

    const bookings = await bookingModel.find({}).lean();

    expect(bookings).toHaveLength(0);
  });
});

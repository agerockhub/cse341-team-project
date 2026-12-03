
# Booking Pagination and Filtering — Week 06 Task 3

## Feature Set 3: Bookings API

### Assignment requirements

The Week 06 assignment requires automated tests covering:

- Booking pagination.
- Ticket-class filtering.
- Booking-date filtering.
- Multiple-page results.
- Requests returning no matching bookings.

### Existing application functionality

Inspection of `src/routes/api-routes.js` confirms that the application currently provides:

| Endpoint | Description |
|---|---|
| GET /api/bookings/me | Retrieves bookings belonging to the authenticated user |
| GET /api/bookings | Retrieves all bookings for administrators |

### Missing functionality

The existing booking API does not currently provide:

- Booking pagination.
- Ticket-class filtering.
- Booking-date filtering.

Consequently, multiple-page booking results and no-match filtering scenarios cannot be tested through the required API functionality.

### Instructor authorization

The instructor authorized the team to leave missing application functionality unimplemented.

Therefore, no new booking API routes, controllers, models, or filtering functionality have been introduced for this task.

No artificial tests have been written against nonexistent endpoints.

### Conclusion

The required booking pagination and filtering functionality is unavailable in the current application.

This limitation is documented for the graders in accordance with the instructor's authorization.

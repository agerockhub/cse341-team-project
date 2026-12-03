# W06 Task 2: Trips API Write Tests

## Assignment requirement

Task 2 of Feature Set 1 requires automated tests for creating, updating, and deleting trips through the Trips API.

The tests should verify:
- HTTP response statuses and response bodies.
- Changes made to the temporary MongoDB database.
- Authentication and administrator permissions required by the actual routes.

## Project inspection

The existing Trips API routes and controllers were inspected.

The project currently provides:
- GET /api/trips
- GET /api/trips/:id

The required trip creation, update, and deletion API routes are not implemented.

The project does contain POST /trips/book, but this is a website route for creating bookings, not trips. It does not satisfy the Trips API write-testing requirement.

## Instructor authorization

The instructor provided the following guidance:

"I would do tests on what they have done and explain that the other routes were team members who dropped the course. You can leave a note for the graders that I have authorized it."

## Decision

Following the instructor's authorization:
- No nonexistent trip API routes were invented.
- No tests were written for unavailable trip write operations.
- The missing functionality and instructor authorization are documented for the graders.
- Testing remains focused on functionality implemented in the project.

## Conclusion

Task 2 could not be completed exactly as originally described because the required trip write endpoints are absent from the project. This documentation records the inspection and the instructor-authorized exception.

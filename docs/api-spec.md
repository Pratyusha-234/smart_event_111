# API Specification

## Auth
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/logout
- POST /api/auth/forgot-password
- PATCH /api/auth/reset-password

## Users
- GET /api/users/me
- PATCH /api/users/me
- GET /api/users
- PATCH /api/users/:id

## Events
- GET /api/events
- POST /api/events
- GET /api/events/:id
- PATCH /api/events/:id
- DELETE /api/events/:id
- POST /api/events/:id/vendors
- GET /api/events/:id/vendors
- POST /api/events/:id/guests/upload

## Tasks
- GET /api/tasks
- POST /api/tasks
- PATCH /api/tasks/:id
- DELETE /api/tasks/:id
- PATCH /api/tasks/:id/status

## Vendors
- GET /api/vendors
- POST /api/vendors
- GET /api/vendors/:id
- PATCH /api/vendors/:id
- DELETE /api/vendors/:id

## Guests
- GET /api/guests
- POST /api/guests
- PATCH /api/guests/:id
- DELETE /api/guests/:id
- PATCH /api/guests/:id/rsvp

## Budgets & Expenses
- GET /api/budgets
- POST /api/budgets
- PATCH /api/budgets/:id
- DELETE /api/budgets/:id
- POST /api/budgets/:id/expenses
- PATCH /api/expenses/:id
- DELETE /api/expenses/:id

## Notifications
- GET /api/notifications
- PATCH /api/notifications/:id/read
- POST /api/notifications/test

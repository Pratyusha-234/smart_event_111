# Smart Event Management Platform

## Overview
- React frontend for multi-role dashboards (admin, organizer, vendor, guest).
- Node.js + Express backend exposing REST APIs.
- MySQL stores users, events, tasks, vendors, guests, budgets, notifications.

## Key Modules
1. Authentication & Authorization: JWT-based, role middleware.
2. Event Lifecycle: plan, assign vendors, track tasks, budgets, guests.
3. Collaboration: notifications, dashboards, reminders.
4. Reporting: budget tracking, progress status, vendor performance.

## Technology Stack
- Frontend: React, React Router, Context API, CSS Modules.
- Backend: Node.js, Express, mysql2, Joi for validation.
- Database: MySQL 8.

## Deployment
- Env split for dev/prod.
- Backend exposes REST on /api.
- Frontend served via Vite build.
- Optional Nginx reverse proxy.

## Future Enhancements
- Real-time updates via WebSocket.
- Automated reminders via cron jobs.
- Payment gateway integration for vendor payouts.

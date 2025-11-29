# Database Tables Analysis & Usage Guide

## Overview
This document explains how all database tables are used in the Smart Event Management system.

## Table Relationships

```
users (1) ──┐
            ├──> events (1:N) ──┬──> tasks (1:N)
            │                   ├──> budgets (1:N)
            │                   ├──> guests (1:N)
            │                   └──> event_vendors (N:M) ──> vendors (N:M)
            │
            ├──> vendors (1:N)
            └──> notifications (1:N)

budgets (1) ──> expenses (1:N)
```

## Table Usage Details

### 1. **users** Table ✅
**Location:** `backend/src/services/auth.service.js`, `backend/src/controllers/users.controller.js`

**Usage:**
- **Registration:** Creates new users with hashed passwords
- **Login:** Authenticates users and generates JWT tokens
- **Profile Management:** Update user profile (name, phone)
- **User Management:** Admin can view and update user status/role

**Fields Used:**
- `id`, `first_name`, `last_name`, `email`, `phone`, `role`, `password_hash`, `status`

**Endpoints:**
- `POST /api/auth/register` - Create user
- `POST /api/auth/login` - Authenticate user
- `GET /api/users/me` - Get current user
- `PATCH /api/users/me` - Update profile
- `GET /api/users` - List all users (Admin)
- `PATCH /api/users/:id` - Update user (Admin)

---

### 2. **events** Table ✅
**Location:** `backend/src/services/event.service.js`, `backend/src/controllers/events.controller.js`

**Usage:**
- **Event Management:** Create, read, update, delete events
- **Event Listing:** List events by organizer or all events (Admin)

**Fields Used:**
- `id`, `organizer_id`, `name`, `type`, `location`, `start_date`, `end_date`, `description`, `budget`, `status`

**Endpoints:**
- `GET /api/events` - List events
- `GET /api/events/:id` - Get event details
- `POST /api/events` - Create event (Admin/Organizer)
- `PATCH /api/events/:id` - Update event (Admin/Organizer)
- `DELETE /api/events/:id` - Delete event (Admin)

**Relationships:**
- One event has many tasks
- One event has many budgets
- One event has many guests
- One event has many vendors (via event_vendors)

---

### 3. **tasks** Table ✅
**Location:** `backend/src/services/task.service.js`, `backend/src/controllers/tasks.controller.js`

**Usage:**
- **Task Management:** Create, update, delete tasks for events
- **Task Board:** Kanban-style task management

**Fields Used:**
- `id`, `event_id`, `title`, `description`, `assignee_id`, `priority`, `status`, `due_date`

**Endpoints:**
- `GET /api/tasks?eventId=X` - List tasks for an event
- `POST /api/tasks` - Create task
- `PATCH /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

**Relationships:**
- Many tasks belong to one event
- Task can be assigned to a user (assignee_id → users.id)

---

### 4. **vendors** Table ✅
**Location:** `backend/src/services/vendor.service.js`, `backend/src/controllers/vendors.controller.js`

**Usage:**
- **Vendor Management:** CRUD operations for vendors
- **Vendor Listing:** List all vendors

**Fields Used:**
- `id`, `name`, `service_type`, `contact_email`, `contact_phone`, `user_id`

**Endpoints:**
- `GET /api/vendors` - List vendors
- `GET /api/vendors/:id` - Get vendor
- `POST /api/vendors` - Create vendor
- `PATCH /api/vendors/:id` - Update vendor
- `DELETE /api/vendors/:id` - Delete vendor

**Relationships:**
- Vendor can be linked to a user account (user_id → users.id)
- Vendor can be assigned to multiple events (via event_vendors)

---

### 5. **event_vendors** Table ❌ **NOT IMPLEMENTED**
**Status:** This table exists but is NOT being used in the codebase!

**Purpose:**
- Many-to-many relationship between events and vendors
- One event can have multiple vendors
- One vendor can work on multiple events

**Expected Fields:**
- `id`, `event_id`, `vendor_id`, `role`, `status`, `assigned_at`, `notes`

**Missing Functionality:**
- Assign vendor to event
- Remove vendor from event
- Get vendors for an event
- Get events for a vendor

**Should be implemented in:**
- `backend/src/services/event.service.js` - Add vendor management methods
- `backend/src/controllers/events.controller.js` - Add vendor endpoints
- `backend/src/routes/events.routes.js` - Add vendor routes

---

### 6. **guests** Table ✅
**Location:** `backend/src/services/guest.service.js`, `backend/src/controllers/guests.controller.js`

**Usage:**
- **Guest Management:** Manage guest lists for events
- **RSVP Tracking:** Track guest RSVP status

**Fields Used:**
- `id`, `event_id`, `name`, `email`, `phone`, `rsvp_status`

**Endpoints:**
- `GET /api/guests?eventId=X` - List guests for an event
- `POST /api/guests` - Add guest
- `PATCH /api/guests/:id` - Update guest
- `DELETE /api/guests/:id` - Remove guest

**Relationships:**
- Many guests belong to one event

---

### 7. **budgets** Table ✅
**Location:** `backend/src/services/budget.service.js`, `backend/src/controllers/budgets.controller.js`

**Usage:**
- **Budget Management:** Create and manage budgets by category for events
- **Budget Tracking:** Track allocated vs spent amounts

**Fields Used:**
- `id`, `event_id`, `category`, `allocated_amount`, `spent_amount`

**Endpoints:**
- `GET /api/budgets?eventId=X` - List budgets for an event
- `POST /api/budgets` - Create budget
- `PATCH /api/budgets/:id` - Update budget
- `DELETE /api/budgets/:id` - Delete budget

**Relationships:**
- Many budgets belong to one event
- One budget has many expenses

---

### 8. **expenses** Table ⚠️ **PARTIALLY IMPLEMENTED**
**Location:** `backend/src/services/budget.service.js` (only createExpense exists)

**Usage:**
- **Expense Tracking:** Track expenses against budgets
- Currently only CREATE is implemented

**Fields Used:**
- `id`, `budget_id`, `description`, `amount`, `expense_date`

**Current Endpoints:**
- `POST /api/budgets/:id/expenses` - Create expense

**Missing Functionality:**
- `GET /api/budgets/:id/expenses` - List expenses for a budget
- `GET /api/expenses/:id` - Get expense details
- `PATCH /api/expenses/:id` - Update expense
- `DELETE /api/expenses/:id` - Delete expense (should also update budget spent_amount)

**Relationships:**
- Many expenses belong to one budget

---

### 9. **notifications** Table ✅
**Location:** `backend/src/services/notification.service.js`, `backend/src/controllers/notifications.controller.js`

**Usage:**
- **Notification System:** Send notifications to users
- **Read Status:** Track read/unread notifications

**Fields Used:**
- `id`, `user_id`, `type`, `message`, `is_read`, `created_at`

**Endpoints:**
- `GET /api/notifications` - List user's notifications
- `POST /api/notifications` - Create notification
- `PATCH /api/notifications/:id/read` - Mark as read

**Relationships:**
- Many notifications belong to one user

---

## Missing Implementations

### 1. **event_vendors Service** (HIGH PRIORITY)
Create methods to:
- Assign vendor to event
- Remove vendor from event
- Get all vendors for an event
- Get all events for a vendor

### 2. **Complete Expense Service** (MEDIUM PRIORITY)
Add full CRUD operations:
- List expenses
- Get expense details
- Update expense
- Delete expense (with budget update)

### 3. **Enhanced Event Service**
Add methods to:
- Get event with all related data (vendors, guests, tasks, budgets)
- Get event statistics

---

## Recommended Next Steps

1. **Implement event_vendors functionality** - This is critical for the many-to-many relationship
2. **Complete expense management** - Add full CRUD for expenses
3. **Add relationship queries** - Use JOINs to get related data efficiently
4. **Add validation** - Ensure data integrity with foreign key constraints


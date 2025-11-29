# API Endpoints Guide

## Complete API Reference for Smart Event Management

### Base URL
```
http://localhost:5000/api
```

---

## Authentication Endpoints

### Register User
```
POST /api/auth/register
Body: {
  firstName: string,
  lastName: string,
  email: string,
  phone: string,
  role: "ADMIN" | "ORGANIZER" | "VENDOR" | "GUEST",
  password: string
}
```

### Login
```
POST /api/auth/login
Body: {
  email: string,
  password: string
}
```

### Logout
```
POST /api/auth/logout
Headers: Authorization: Bearer <token>
```

---

## Users Endpoints

### Get Current User
```
GET /api/users/me
Headers: Authorization: Bearer <token>
```

### Update Profile
```
PATCH /api/users/me
Headers: Authorization: Bearer <token>
Body: {
  firstName: string,
  lastName: string,
  phone: string
}
```

### List All Users (Admin only)
```
GET /api/users
Headers: Authorization: Bearer <token>
```

### Update User (Admin only)
```
PATCH /api/users/:id
Headers: Authorization: Bearer <token>
Body: {
  status: string,
  role: "ADMIN" | "ORGANIZER" | "VENDOR" | "GUEST"
}
```

---

## Events Endpoints

### List Events
```
GET /api/events
GET /api/events?organizerId=123
Headers: Authorization: Bearer <token>
```

### Get Event Details
```
GET /api/events/:id
Headers: Authorization: Bearer <token>
```

### Create Event (Admin/Organizer)
```
POST /api/events
Headers: Authorization: Bearer <token>
Body: {
  name: string,
  type: string,
  location: string,
  startDate: datetime,
  endDate: datetime,
  description: string,
  budget: number
}
```

### Update Event (Admin/Organizer)
```
PATCH /api/events/:id
Headers: Authorization: Bearer <token>
Body: {
  name?: string,
  type?: string,
  location?: string,
  start_date?: datetime,
  end_date?: datetime,
  description?: string,
  status?: "PLANNED" | "ONGOING" | "COMPLETED" | "CANCELLED",
  budget?: number
}
```

### Delete Event (Admin only)
```
DELETE /api/events/:id
Headers: Authorization: Bearer <token>
```

---

## Event Vendors Endpoints (NEW)

### Get Vendors for Event
```
GET /api/events/:eventId/vendors
Headers: Authorization: Bearer <token>
```

### Assign Vendor to Event (Admin/Organizer)
```
POST /api/events/:eventId/vendors
Headers: Authorization: Bearer <token>
Body: {
  vendorId: number,
  role: string,
  status?: "PENDING" | "CONFIRMED" | "CANCELLED",
  notes?: string
}
```

### Update Vendor Assignment (Admin/Organizer)
```
PATCH /api/events/:eventId/vendors/:id
Headers: Authorization: Bearer <token>
Body: {
  role?: string,
  status?: "PENDING" | "CONFIRMED" | "CANCELLED",
  notes?: string
}
```

### Remove Vendor from Event (Admin/Organizer)
```
DELETE /api/events/:eventId/vendors/:id
DELETE /api/events/:eventId/vendors/vendor/:vendorId
Headers: Authorization: Bearer <token>
```

---

## Vendors Endpoints

### List Vendors
```
GET /api/vendors
Headers: Authorization: Bearer <token>
```

### Get Vendor Details
```
GET /api/vendors/:id
Headers: Authorization: Bearer <token>
```

### Create Vendor (Admin/Organizer)
```
POST /api/vendors
Headers: Authorization: Bearer <token>
Body: {
  name: string,
  serviceType: string,
  contactEmail: string,
  contactPhone: string,
  userId?: number
}
```

### Update Vendor (Admin/Organizer)
```
PATCH /api/vendors/:id
Headers: Authorization: Bearer <token>
Body: {
  name?: string,
  serviceType?: string,
  contactEmail?: string,
  contactPhone?: string
}
```

### Delete Vendor (Admin only)
```
DELETE /api/vendors/:id
Headers: Authorization: Bearer <token>
```

### Get Events for Vendor (NEW)
```
GET /api/vendors/:vendorId/events
Headers: Authorization: Bearer <token>
```

---

## Tasks Endpoints

### List Tasks
```
GET /api/tasks?eventId=123
Headers: Authorization: Bearer <token>
```

### Create Task
```
POST /api/tasks
Headers: Authorization: Bearer <token>
Body: {
  eventId: number,
  title: string,
  description: string,
  assigneeId?: number,
  priority: "LOW" | "MEDIUM" | "HIGH",
  status: "TODO" | "IN_PROGRESS" | "DONE",
  dueDate: datetime
}
```

### Update Task
```
PATCH /api/tasks/:id
Headers: Authorization: Bearer <token>
Body: {
  title?: string,
  description?: string,
  assigneeId?: number,
  priority?: "LOW" | "MEDIUM" | "HIGH",
  status?: "TODO" | "IN_PROGRESS" | "DONE",
  dueDate?: datetime
}
```

### Delete Task
```
DELETE /api/tasks/:id
Headers: Authorization: Bearer <token>
```

---

## Guests Endpoints

### List Guests
```
GET /api/guests?eventId=123
Headers: Authorization: Bearer <token>
```

### Add Guest
```
POST /api/guests
Headers: Authorization: Bearer <token>
Body: {
  eventId: number,
  name: string,
  email: string,
  phone: string,
  rsvpStatus?: "PENDING" | "CONFIRMED" | "DECLINED"
}
```

### Update Guest
```
PATCH /api/guests/:id
Headers: Authorization: Bearer <token>
Body: {
  name?: string,
  email?: string,
  phone?: string,
  rsvpStatus?: "PENDING" | "CONFIRMED" | "DECLINED"
}
```

### Remove Guest
```
DELETE /api/guests/:id
Headers: Authorization: Bearer <token>
```

---

## Budgets Endpoints

### List Budgets
```
GET /api/budgets?eventId=123
Headers: Authorization: Bearer <token>
```

### Create Budget (Admin/Organizer)
```
POST /api/budgets
Headers: Authorization: Bearer <token>
Body: {
  eventId: number,
  category: string,
  allocatedAmount: number,
  spentAmount?: number
}
```

### Update Budget (Admin/Organizer)
```
PATCH /api/budgets/:id
Headers: Authorization: Bearer <token>
Body: {
  category?: string,
  allocatedAmount?: number,
  spentAmount?: number
}
```

### Delete Budget (Admin/Organizer)
```
DELETE /api/budgets/:id
Headers: Authorization: Bearer <token>
```

### Add Expense to Budget (Admin/Organizer)
```
POST /api/budgets/:id/expenses
Headers: Authorization: Bearer <token>
Body: {
  description: string,
  amount: number,
  expenseDate: date
}
```

---

## Expenses Endpoints (NEW - Full CRUD)

### List Expenses
```
GET /api/expenses?budgetId=123
GET /api/expenses?eventId=123
Headers: Authorization: Bearer <token>
```

### Get Expense Details
```
GET /api/expenses/:id
Headers: Authorization: Bearer <token>
```

### Create Expense (Admin/Organizer)
```
POST /api/expenses
Headers: Authorization: Bearer <token>
Body: {
  budgetId: number,
  description: string,
  amount: number,
  expenseDate: date
}
```

### Update Expense (Admin/Organizer)
```
PATCH /api/expenses/:id
Headers: Authorization: Bearer <token>
Body: {
  description?: string,
  amount?: number,
  expenseDate?: date
}
```

### Delete Expense (Admin/Organizer)
```
DELETE /api/expenses/:id
Headers: Authorization: Bearer <token>
```

---

## Notifications Endpoints

### List Notifications
```
GET /api/notifications
Headers: Authorization: Bearer <token>
```

### Create Notification
```
POST /api/notifications
Headers: Authorization: Bearer <token>
Body: {
  userId: number,
  type: string,
  message: string
}
```

### Mark Notification as Read
```
PATCH /api/notifications/:id/read
Headers: Authorization: Bearer <token>
```

---

## Table Relationships Summary

### users
- **Used in:** Authentication, User Management
- **Relationships:**
  - One user can organize many events
  - One user can be assigned many tasks
  - One user can receive many notifications
  - One user can be linked to one vendor account

### events
- **Used in:** Event Management
- **Relationships:**
  - One event belongs to one organizer (user)
  - One event has many tasks
  - One event has many budgets
  - One event has many guests
  - One event has many vendors (via event_vendors)

### event_vendors (NEW)
- **Used in:** Vendor-Event Assignments
- **Relationships:**
  - Links events and vendors (many-to-many)
  - Stores assignment details (role, status, notes)

### vendors
- **Used in:** Vendor Management
- **Relationships:**
  - One vendor can be linked to one user account
  - One vendor can be assigned to many events (via event_vendors)

### tasks
- **Used in:** Task Management
- **Relationships:**
  - One task belongs to one event
  - One task can be assigned to one user

### guests
- **Used in:** Guest Management
- **Relationships:**
  - One guest belongs to one event

### budgets
- **Used in:** Budget Management
- **Relationships:**
  - One budget belongs to one event
  - One budget has many expenses

### expenses (NEW - Full CRUD)
- **Used in:** Expense Tracking
- **Relationships:**
  - One expense belongs to one budget

### notifications
- **Used in:** Notification System
- **Relationships:**
  - One notification belongs to one user

---

## Usage Examples

### Example: Create Event with Vendors and Budget

```javascript
// 1. Create Event
const event = await fetch('/api/events', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'Summer Festival',
    type: 'Music Festival',
    location: 'Central Park',
    startDate: '2024-07-15T10:00:00',
    endDate: '2024-07-15T22:00:00',
    description: 'Annual summer music festival',
    budget: 50000
  })
});

// 2. Assign Vendors to Event
await fetch(`/api/events/${event.id}/vendors`, {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    vendorId: 1,
    role: 'Catering',
    status: 'CONFIRMED'
  })
});

// 3. Create Budget
const budget = await fetch('/api/budgets', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    eventId: event.id,
    category: 'Food & Beverages',
    allocatedAmount: 10000
  })
});

// 4. Add Expense
await fetch('/api/expenses', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    budgetId: budget.id,
    description: 'Catering deposit',
    amount: 2500,
    expenseDate: '2024-06-01'
  })
});
```

---

## Notes

- All endpoints (except `/api/auth/*`) require authentication
- Role-based access control is enforced on certain endpoints
- Date formats should be ISO 8601 (YYYY-MM-DDTHH:mm:ss)
- All amounts should be numbers (not strings)
- The `event_vendors` table enables many-to-many relationships between events and vendors
- Expenses automatically update the `spent_amount` in budgets when created/updated/deleted


# EventHive

> **Event & Ticket Booking Platform**
>
> A scalable, modular backend platform for managing community events, ticket reservations with seat-count inventory, and role-based event organization.

## Features

- User registration and login with JWT authentication.
- Role-based authorization for attendees and organizers.
- Create, retrieve, update, and delete events.
- Event booking with seat availability management.
- View personal booking history.
- Cancel bookings and restore available seats.
- Prevent duplicate bookings for the same event.
- Input validation using Zod.
- Centralized error handling.

## Technology Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** PostgreSQL
- **Database Hosting:** Neon
- **Validation:** Zod
- **Authentication:** JWT
- **Password Hashing:** bcryptjs
- **Version Control:** Git & GitHub

## Live Demo 

[EventHive](https://eventhive-mu.vercel.app/)

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/prottoymankin/EventHive
```

### 2. Navigate to the project directory

```bash
cd EventHive
```

### 3. Install dependencies

```bash
npm install
```

### 4. Environment Variables

Create a `.env` file in the root directory and configure the following variables:

```env
PORT=5000
DATABASE_URL=your_neon_database_url
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d
```

Make sure to add your actual environment variable values before running the application.

### 5. Run the Application

Start the development server:

```bash
npm run dev
```

The server will start on the configured port.

## API Documentation

All API endpoints are listed below, including their HTTP methods, required authentication, request parameters, and response details.

### Authentication

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/v1/auth/signup` | Register a new user | Not Required |
| POST | `/api/v1/auth/login` | Login to an existing account | Not Required |

### Events

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/v1/events` | Create a new event | Organizer |
| GET | `/api/v1/events` | Retrieve all events | Not Required |
| GET | `/api/v1/events/:id` | Retrieve a single event by ID | Not Required |
| PATCH | `/api/v1/events/:id` | Update an existing event | Organizer |
| DELETE | `/api/v1/events/:id` | Delete an event | Organizer |

### Bookings

| Method | Endpoint | Description | Authentication |
|---|---|---|---|
| POST | `/api/v1/bookings` | Book tickets for an event | Required (Attendee / Organizer) |
| GET | `/api/v1/bookings` | Retrieve the authenticated user's bookings | Required |
| PATCH | `/api/v1/bookings/:id/cancel` | Cancel an existing booking | Required |


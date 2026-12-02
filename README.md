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

#### 1. User Registration

  - Endpoint: `POST /api/v1/auth/signup`
  - Access: Public
  - Request Body: `role` is optional and defaults to `attendee` when omitted. Only `attendee` and `organizer` are accepted.

  ```json
  {
    "name": "Sarah Connor",
    "email": "sarah@eventhive.com",
    "password": "securePassword123",
    "role": "organizer"
  }
  ```

  - Success Response

  ```json
  {
    "success": true,
    "message": "User registered successfully",
    "data": {
      "id": 1,
      "name": "Sarah Connor",
      "email": "sarah@eventhive.com",
      "role": "organizer",
      "created_at": "2026-11-15T09:00:00.000Z",
      "updated_at": "2026-11-15T09:00:00.000Z"
    }
  }
  ```

#### 2. User Login

  - Endpoint: `POST /api/v1/auth/login`
  - Access: Public
  - Request Body:

  ```json
  {
    "email": "sarah@eventhive.com",
    "password": "securePassword123"
  }
  ```

  - Success Response:

  ```json
  {
    "success": true,
    "message": "Login successful",
    "data": {
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "user": {
        "id": 1,
        "name": "Sarah Connor",
        "email": "sarah@eventhive.com",
        "role": "organizer"
      }
    }
  }
  ```

### Events

#### 3. Create Event

  - Endpoint: `POST /api/v1/events`
  - Access: Protected (`organizer` role only)
  Headers: `Authorization: Bearer <JWT_TOKEN>` (or `Authorization: <JWT_TOKEN>`)
  - Request Body:

  ```json
  {
    "title": "TypeScript Advanced Architecture",
    "description": "Deep dive into enterprise TS patterns and modular design.",
    "category": "tech",
    "date": "2026-12-10T10:00:00.000Z",
    "location": "Dhaka Tech Hub",
    "total_seats": 50,
    "price": 1500.00
  }
  ```

  - Success Respose:

  ```json
  {
    "success": true,
    "message": "Event created successfully",
    "data": {
      "id": 1,
      "title": "TypeScript Advanced Architecture",
      "description": "Deep dive into enterprise TS patterns and modular design.",
      "category": "tech",
      "date": "2026-12-10T10:00:00.000Z",
      "location": "Dhaka Tech Hub",
      "total_seats": 50,
      "available_seats": 50,
      "price": "1500.00",
      "organizer_id": 1,
      "created_at": "2026-11-15T10:30:00.000Z",
      "updated_at": "2026-11-15T10:30:00.000Z"
    }
  }
  ```

#### 4. Get All Events

  - Endpoint: `GET /api/v1/events`
  - Access: Public
  - Success Response:

  ```json
  {
    "success": true,
    "message": "Events retrieved successfully",
    "data": [
      {
        "id": 1,
        "title": "TypeScript Advanced Architecture",
        "description": "Deep dive into enterprise TS patterns and modular design.",
        "category": "tech",
        "date": "2026-12-10T10:00:00.000Z",
        "location": "Dhaka Tech Hub",
        "total_seats": 50,
        "available_seats": 50,
        "price": "1500.00",
        "organizer_id": 1,
        "created_at": "2026-11-15T10:30:00.000Z",
        "updated_at": "2026-11-15T10:30:00.000Z"
      }
    ]
  }
  ```

#### 5. Get Single Event by ID

  - Endpoint: GET /api/v1/events/:id
  - Access: Public
  - Success Response:

  ```json
  {
    "success": true,
    "message": "Event retrieved successfully",
    "data": {
      "id": 1,
      "title": "TypeScript Advanced Architecture",
      "description": "Deep dive into enterprise TS patterns and modular design.",
      "category": "tech",
      "date": "2026-12-10T10:00:00.000Z",
      "location": "Dhaka Tech Hub",
      "total_seats": 50,
      "available_seats": 50,
      "price": "1500.00",
      "organizer_id": 1,
      "organizer": {
        "id": 1,
        "name": "Sarah Connor",
        "email": "sarah@eventhive.com"
      },
      "created_at": "2026-11-15T10:30:00.000Z",
      "updated_at": "2026-11-15T10:30:00.000Z"
    }
  }
  ```

#### 6. Update Event

  - Endpoint: `PATCH /api/v1/events/:id`
  - Access: Protected (`organizer` role who created the event)
  - Headers: `Authorization: Bearer <JWT_TOKEN>` (or `Authorization: <JWT_TOKEN>`)
  - Updatable fields: `title`, `description`, `category`, `date`, `location`, `total_seats`, `price` (at least one required).
  - Request Body:

  ```json
  {
    "title": "TypeScript Masterclass",
    "total_seats": 60
  }
  ```

  - Success Response:

  ```json
  {
    "success": true,
    "message": "Event updated successfully",
    "data": {
      "id": 1,
      "title": "TypeScript Masterclass",
      "description": "Deep dive into enterprise TS patterns and modular design.",
      "category": "tech",
      "date": "2026-12-10T10:00:00.000Z",
      "location": "Dhaka Tech Hub",
      "total_seats": 60,
      "available_seats": 60,
      "price": "1500.00",
      "organizer_id": 1,
      "created_at": "2026-11-15T10:30:00.000Z",
      "updated_at": "2026-11-15T11:00:00.000Z"
    }
  }
  ```

#### 7. Delete Event

  - Endpoint: `DELETE /api/v1/events/:id`
  - Access: Protected (organizer role who created the event)
  - Headers: `Authorization: Bearer <JWT_TOKEN>` (or `Authorization: <JWT_TOKEN>`)
  - Success Response:

  ```json
  {
    "success": true,
    "message": "Event deleted successfully",
  }
  ```

### Bookings

#### 8. Book Event Tickets

  - Endpoint: `POST /api/v1/bookings`
  - Access: Protected (`attendee` or `organizer`)
  Headers: `Authorization: Bearer <JWT_TOKEN> `(or `Authorization: <JWT_TOKEN>`)
  - Request Body:

  ```json
  {
    "event_id": 1,
    "tickets_booked": 2
  }
  ```

  - Success Response:

  ```json
  {
    "success": true,
    "message": "Tickets booked successfully",
    "data": {
      "id": 1,
      "event_id": 1,
      "attendee_id": 2,
      "tickets_booked": 2,
      "total_price": "3000.00",
      "status": "confirmed",
      "created_at": "2026-11-15T11:15:00.000Z",
      "updated_at": "2026-11-15T11:15:00.000Z"
    }
  }
  ```

#### 9. Get User Bookings

  - Endpoint: `GET /api/v1/bookings`
  - Access: Protected (any authenticated user)
  - Headers: `Authorization: Bearer <JWT_TOKEN>` (or `Authorization: <JWT_TOKEN>`)
  - Success Response:

  ```json
  {
    "success": true,
    "message": "Bookings retrieved successfully",
    "data": [
      {
        "id": 1,
        "event": {
          "id": 1,
          "title": "TypeScript Masterclass",
          "date": "2026-12-10T10:00:00.000Z",
          "location": "Dhaka Tech Hub"
        },
        "tickets_booked": 2,
        "total_price": "3000.00",
        "status": "confirmed",
        "created_at": "2026-11-15T11:15:00.000Z"
      }
    ]
  }
  ```

#### 10. Cancel Booking

  - Endpoint: `PATCH /api/v1/bookings/:id/cancel`
  - Access: Protected (any authenticated user, attendee or organizer, who owns the booking)
  - Headers: `Authorization: Bearer <JWT_TOKEN>` (or `Authorization: <JWT_TOKEN>`)
  - Success Response:

  ```json
  {
    "success": true,
    "message": "Booking cancelled successfully",
    "data": {
      "id": 1,
      "event_id": 1,
      "attendee_id": 2,
      "tickets_booked": 2,
      "total_price": "3000.00",
      "status": "cancelled",
      "created_at": "2026-11-15T11:15:00.000Z",
      "updated_at": "2026-11-15T12:00:00.000Z"
    }
  }
  ```
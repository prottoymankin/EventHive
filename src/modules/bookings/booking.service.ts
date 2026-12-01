import { pool } from "../../config/db";
import { AppError } from "../../utils/AppError";
import { BookEventPayload } from "./booking.schema";
import { Event } from '../events/event.interface';
import { Booking, BookingWithEvent } from "./booking.interface";

const bookEvent = async (payload: BookEventPayload, user_id: number) => {
  const { event_id, tickets_booked } = payload;

  const event_query_result = await pool.query<Event>(`
    SELECT * FROM events
    WHERE id = $1
  `, [event_id]);

  const event = event_query_result.rows[0];

  if (!event) {
    throw new AppError(404, "Event not found");
  }

  const booking = await pool.query<Booking>(`
    SELECT *
    FROM bookings
    WHERE event_id = $1 
    AND attendee_id = $2 
    AND status = 'confirmed'
  `, [event_id, user_id]);

  if (booking.rowCount !== 0) {
    throw new AppError (409, "You have already booked this event.");
  } 

  const is_booking_closed = Date.now() > new Date(event.date).getTime();

  if (is_booking_closed) {
    throw new AppError(400, "Booking is closed. The booking deadline for this event has passed.");
  }

  if (event.organizer_id === user_id) {
    throw new AppError(403, "You cannot book your own event.")
  }

  if (event.available_seats < payload.tickets_booked) {
    throw new AppError(400, `Not enough tickets available to complete your booking.`);
  }

  const total_price = tickets_booked * Number(event.price);

  await pool.query<Event>(`
    UPDATE events
    SET available_seats = available_seats - $1
    WHERE id = $2
  `, [tickets_booked, payload.event_id]);

  const booking_query_result = await pool.query<Booking>(`
    INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `, [event_id, user_id, tickets_booked, total_price]);

  return booking_query_result.rows[0];
};

const getBookings = async (user_id: number) => {
  const booking_query_result = await pool.query<BookingWithEvent>(`
    SELECT
      bookings.id,
      json_build_object(
        'id', events.id,
        'title', events.title,
        'date', events.date,
        'location', events.location 
      ) AS event,
      bookings.tickets_booked,
      bookings.total_price,
      bookings.status,
      bookings.created_at
    FROM bookings
    INNER JOIN events
    ON bookings.event_id = events.id
    WHERE attendee_id = $1
    ORDER BY created_at DESC
  `, [user_id]);

  return booking_query_result.rows;
};

const cancelBooking = async (id: number, user_id: number) => {
  const booking_query_result = await pool.query<Booking>(`
    SELECT *
    FROM bookings
    WHERE id = $1
  `, [id]);

  const booking = booking_query_result.rows[0];

  if (!booking) {
    throw new AppError(400, "No booking found");
  }

  if (booking.attendee_id !== user_id) {
    throw new AppError(403, "You are not allowed to cancel this booking.");
  }

  if (booking.status === "cancelled") {
    throw new AppError(409, "This booking has already been cancelled.");
  }

  const event_query_result = await pool.query<Event>(`
    SELECT *
    FROM events
    WHERE id = $1
  `, [booking.event_id]);

  const event = event_query_result.rows[0]

  const is_event_started = Date.now() > new Date(event!.date).getTime();

  if (is_event_started) {
    throw new AppError(400, "Booking cannot be cancelled after the event has started.")
  }

  const update_status_query_result = await pool.query<Booking>(`
    UPDATE bookings
    SET status = 'cancelled', updated_at = NOW()
    WHERE id = $1
  `, [id]);

  await pool.query(`
    UPDATE events
    SET available_seats = available_seats + $1, updated_at = NOW()
    WHERE id = $2
  `, [booking.tickets_booked ,booking.event_id]);

  return update_status_query_result.rows[0];
};

export const bookingService = {
  bookEvent,
  getBookings,
  cancelBooking
};
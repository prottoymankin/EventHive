export interface Booking {
  id: number;
  event_id: number;
  attendee_id: number;
  tickets_booked: number;
  total_price: string;
  status: "confirmed" | "cancelled";
  created_at: Date;
  updated_at: Date;
}

export interface BookingWithEvent extends Omit<
  Booking,
  "event_id" | "attendee_id" | "updated_at"
> {
  event: {
    id: number;
    title: string;
    date: string;
    location: string;
  };
}
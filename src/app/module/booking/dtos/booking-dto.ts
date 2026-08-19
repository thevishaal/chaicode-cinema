import { z } from "zod";

export const bookSeatSchema = z.object({
  seatId: z.number().positive().int(),
  movieId: z.number().int().positive(),
  showId: z.number().int().positive(),
});

export const cancelBookingSchema = z.object({
  bookingId: z.uuid(),
});

export type BookSeatType = z.infer<typeof bookSeatSchema>;
export type CancelBookingType = z.infer<typeof cancelBookingSchema>;

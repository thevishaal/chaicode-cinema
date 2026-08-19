import { and, eq } from "drizzle-orm";
import { db } from "../../common/db";
import {
  bookingTable,
  moviesTable,
  seatsTable,
  showsTable,
  usersTable,
} from "../../common/db/schema";
import { BookSeatType, CancelBookingType } from "./dtos/booking-dto";

export const BookingError = {
  SEAT_UNAVAILABLE: "SEAT_UNAVAILABLE",
  NOT_AUTHORIZED_OR_NOT_FOUND: "NOT_AUTHORIZED_OR_NOT_FOUND",
  BOOKING_NOT_FOUND: "BOOKING_NOT_FOUND",
} as const;

export type BookingErrorCode = (typeof BookingError)[keyof typeof BookingError];

export class BookingRepository {
  static async getAllSeats() {
    return await db
      .select({
        //* get seat name and seat id
        seatId: seatsTable.id,
        seatName: seatsTable.name,

        //* booking detail
        bookingId: bookingTable.id,
        bookingUserId: bookingTable.userId,
        bookedAt: bookingTable.bookedAt,
        status: bookingTable.status,
        userName: usersTable.name,
        showId: showsTable.id,
        movieId: showsTable.movieId,
        movieTitle: moviesTable.title,
      })
      .from(seatsTable)
      .leftJoin(bookingTable, eq(seatsTable.id, bookingTable.seatId))
      .leftJoin(usersTable, eq(bookingTable.userId, usersTable.id))
      .leftJoin(showsTable, eq(bookingTable.showId, showsTable.id))
      .leftJoin(moviesTable, eq(showsTable.movieId, moviesTable.id))
      .orderBy(seatsTable.id);
  }

  //* get seat By Id
  static async getSeatById(seatId: number) {
    return await db.select().from(seatsTable).where(eq(seatsTable.id, seatId));
  }

  //* get show By Id
  static async getShowById(showId: number) {
    return await db.select().from(showsTable).where(eq(showsTable.id, showId));
  }

  //* get User bookings
  static async getUserBooking(userId: string) {
    return await db
      .select()
      .from(bookingTable)
      .where(eq(bookingTable.userId, userId));
  }

  //* Atomic transaction for booking seat
  static async bookSeatTxn(userId: string, data: BookSeatType) {
    return await db.transaction(async (tx) => {
      // Locked + update seat automatically
      // ensures isBooked = 0
      // PostgreSQL guarantees only one UPDATE succeeds when two race on the same row.
      const [lockedSeat] = await tx
        .update(seatsTable)
        .set({
          isBooked: 1,
        })
        .where(and(eq(seatsTable.id, data.seatId), eq(seatsTable.isBooked, 0)))
        .returning();

      if (!lockedSeat) {
        throw new Error(BookingError.SEAT_UNAVAILABLE);
      }

      // Create the permanent booking
      const [bookingRecord] = await tx
        .insert(bookingTable)
        .values({
          userId,
          seatId: data.seatId,
          showId: data.showId,
          status: "confirmed",
          bookedAt: new Date(),
        })
        .returning();

      return { seat: lockedSeat, booking: bookingRecord };
    });
  }

  //* Atomic transaction for cancelling seat
  static async cancelBookTxn(userId: string, data: CancelBookingType) {
    await db.transaction(async (tx) => {
      // Find and cancel the booking - and check the ownership same query
      const [cancelledBooking] = await tx
        .update(bookingTable)
        .set({
          status: "cancel",
        })
        .where(
          and(
            eq(bookingTable.id, data.bookingId),
            eq(bookingTable.userId, userId),
            eq(bookingTable.status, "confirmed"),
          ),
        )
        .returning();

      // If nothing was updated
      if (!cancelledBooking) {
        throw new Error(BookingError.NOT_AUTHORIZED_OR_NOT_FOUND);
      }

      // Free the seat
      await tx
        .update(seatsTable)
        .set({ isBooked: 0 })
        .where(eq(seatsTable.id, cancelledBooking.seatId));
    });
  }
}

import { ApiError } from "../../common/utils/api-error";
import { AuthRepository } from "../auth/auth-repository";
import { MovieRepository } from "../movie/movie-repository";
import { BookingError, BookingRepository } from "./booking-repository";
import { BookSeatType, CancelBookingType } from "./dtos/booking-dto";

export class BookingServices {
  static async getAllSeats() {
    const seats = await BookingRepository.getAllSeats();
    return seats;
  }

  static async getMyBookings(userId: string) {
    const myBookings = await BookingRepository.getUserBooking(userId);

    return myBookings;
  }

  static async bookSeat(userId: string, data: BookSeatType) {
    try {
      const errors: string[] = [];

      const seat = await BookingRepository.getSeatById(data.seatId);
      if (!seat || seat.length === 0)
        errors.push(BookingError.SEAT_UNAVAILABLE);

      const show = await BookingRepository.getShowById(data.showId);
      if (!show || show.length === 0) errors.push("Show is not available");

      const movie = await MovieRepository.getMovieById(data.movieId);
      if (!movie || movie.length === 0) errors.push("Movie is not available");

      if (errors.length > 0) {
        throw ApiError.badRequest(errors.join(", "));
      }

      return await BookingRepository.bookSeatTxn(userId, data);
    } catch (error) {
      // Type-safe error handling
      if (
        error instanceof Error &&
        error.message === BookingError.SEAT_UNAVAILABLE
      ) {
        throw ApiError.conflict("Seat is already booked or does not exist.");
      }

      throw error;
    }
  }

  static async cancelBookingSeat(userId: string, data: CancelBookingType) {
    try {
      await BookingRepository.cancelBookTxn(userId, data);
      return { message: "Booking Cancelled successfully" };
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === BookingError.NOT_AUTHORIZED_OR_NOT_FOUND
      ) {
        throw ApiError.forbidden(
          "You do not have permission to cancel this booking, or it does not exist",
        );
      }

      throw error;
    }
  }
}

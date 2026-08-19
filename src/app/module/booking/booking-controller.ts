import { Request, Response, NextFunction } from "express";
import { ApiResponse } from "../../common/utils/api-response";
import { BookingServices } from "./booking-services";
import { AuthRequest } from "../../common/middlewares/authenticate-middleware";
import { ApiError } from "../../common/utils/api-error";
import { bookSeatSchema, cancelBookingSchema } from "./dtos/booking-dto";

export class BookingController {
  static async getAllSeats(
    _req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const seats = await BookingServices.getAllSeats();

      ApiResponse.ok(res, "All seats are fetched successfully", seats);
    } catch (error) {
      next(error);
    }
  }

  static async getMyBookings(
    req: AuthRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const userId = req.user?.userId;
      if (!userId) {
        throw ApiError.unauthorized();
      }

      const myBookings = await BookingServices.getMyBookings(userId);
      ApiResponse.ok(res, "User bookings fetched successfully", myBookings);
    } catch (error) {
      next(error);
    }
  }

  static async bookSeat(
    req: AuthRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const userId = req.user?.userId;
      if (!userId) throw ApiError.unauthorized();

      const validatedData = bookSeatSchema.parse(req.body);
      const result = await BookingServices.bookSeat(userId, validatedData);

      ApiResponse.created(res, "Seat booked successfully", result);
    } catch (error) {
      next(error);
    }
  }

  static async cancelBookingSeat(
    req: AuthRequest,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    const userId = req.user?.userId;
    if (!userId) throw ApiError.unauthorized();

    const validatedData = cancelBookingSchema.parse(req.body);

    const { message } = await BookingServices.cancelBookingSeat(
      userId,
      validatedData,
    );

    ApiResponse.ok(res, message);
  }
}

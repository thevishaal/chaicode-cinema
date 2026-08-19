import { Router } from "express";
import { BookingController } from "./booking-controller";
import { restrictMiddleware } from "../../common/middlewares/authenticate-middleware";

const router: Router = Router();

// Public route - No Auth required
router.get("/seats", BookingController.getAllSeats);

// Protected: Auth required for all booking operations
router.get(
  "/my-bookings",
  restrictMiddleware(),
  BookingController.getMyBookings,
);

router.post("/book", restrictMiddleware(), BookingController.bookSeat);

router.post(
  "/cancel",
  restrictMiddleware(),
  BookingController.cancelBookingSeat,
);

export default router;

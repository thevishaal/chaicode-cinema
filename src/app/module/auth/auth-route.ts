import { Router } from "express";
import { AuthControllers } from "./auth-controller";
import { restrictMiddleware } from "../../common/middlewares/authenticate-middleware";

const router: Router = Router();

// 1. create an user
router.post("/sign-up", AuthControllers.signUp);

// 2. sign-in
router.post("/sign-in", AuthControllers.singIn);

// 3. verify an user
router.post("/verify", AuthControllers.verifyEmail);

// 4. forgot-password
router.post("/forgot-password", AuthControllers.forgotPassword);

// 5. reset-password
router.post("/reset-password", AuthControllers.resetPassword);

// 6. change-password
router.patch(
  "/change-password",
  restrictMiddleware(),
  AuthControllers.changePassword,
);

// 7. me
router.get("/me", restrictMiddleware(), AuthControllers.me);

// 8. refresh
router.post("/refresh", AuthControllers.refreshToken);

export default router;

import { Router } from "express";
import { AuthControllers } from "./auth-controller";

const router: Router = Router();

// 1. create an user
router.post("/sign-up", AuthControllers.signUp);

// 2. sign-in
router.post("/sign-in", AuthControllers.singIn);

// // 3. verify an user
// router.get("/verify/:token");

// // 4. forgot-password
router.post("/forgot-password", AuthControllers.forgotPassword);

// // 5. reset-password
router.post("/reset-password", AuthControllers.resetPassword);

// // 6. change-password
// router.patch("/change-password");

// // 7. me
// router.get("/me");

// // 8. refresh
// router.post("/refresh");

export default router;

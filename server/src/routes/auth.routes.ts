import {
  loginSchema,
  registerSchema,
  checkUserExistsSchema,
} from "../schemas/auth.schema";
import authController from "../controllers/auth.controller";

import { Router } from "express";
import { validateBody, validateParams } from "../middlewares/validate";

const router = Router();

router.post(
  "/check-user-exists/:email",
  validateParams(checkUserExistsSchema),
  authController.checkUserExists,
);
router.post(
  "/register",
  validateBody(registerSchema),
  authController.registerUser,
);
router.post("/login", validateBody(loginSchema), authController.login);
router.post("/refresh-token", authController.refreshToken);
router.post("/logout", authController.logout);

export default router;

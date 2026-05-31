import userController from "../controllers/user.controller";

import { Router } from "express";
import { authenticate } from "../middlewares/auth";

const router = Router();

router.get("/admins", authenticate, userController.getAdmins);
router.get("/students", authenticate, userController.getStudents);

export default router;

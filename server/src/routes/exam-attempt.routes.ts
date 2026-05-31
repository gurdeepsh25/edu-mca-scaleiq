import examAttemptController from "../controllers/exam-attempt.controller";

import { Router } from "express";
import { authenticate } from "../middlewares/auth";

const router = Router();

router.post("/start/:examId", authenticate, examAttemptController.startExam);
router.post(
  "/submit/:attemptId",
  authenticate,
  examAttemptController.submitExam,
);

export default router;

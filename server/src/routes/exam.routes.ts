import examController from "../controllers/exam.controller";

import { Router } from "express";
import { authenticate } from "../middlewares/auth";

const router = Router();

router.post("/", authenticate, examController.createExam);
router.get("/", authenticate, examController.getAllExams);
router.get("/:examId", authenticate, examController.getExamById);
router.patch("/:examId", authenticate, examController.updateExam);
router.patch(
  "/:examId/assign-students",
  authenticate,
  examController.assignStudents,
);
router.delete("/:examId", authenticate, examController.deleteExam);

export default router;

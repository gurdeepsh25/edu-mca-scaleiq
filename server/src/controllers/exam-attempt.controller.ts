import examModel from "../models/exam.model";
import examAttemptModel from "../models/exam-attempt.model";

import { sendResponse } from "../utils/response";
import { asyncHandler } from "../utils/async-handler";

class ExamAttemptController {
  startExam = asyncHandler(async (req, res) => {
    const examId = req.params.examId as string;

    const studentId = req.user!._id;

    if (req.user!.role !== "user") {
      return sendResponse(res, 403, "Only students can start exams");
    }

    const exam = await examModel.findOne({
      _id: examId,
      assignedStudents: studentId,
      status: "published",
    });

    if (!exam) {
      return sendResponse(res, 404, "Exam not found or not assigned");
    }

    const existingAttempt = await examAttemptModel.findOne({
      exam: examId,
      student: studentId,
      status: "in-progress",
    });

    if (existingAttempt) {
      return sendResponse(
        res,
        200,
        "Existing exam attempt found",
        existingAttempt,
      );
    }

    const attempt = await examAttemptModel.create({
      student: studentId,
      exam: examId,
    });

    sendResponse(res, 201, "Exam started successfully", attempt);
  });

  submitExam = asyncHandler(async (req, res) => {
    const attemptId = req.params.attemptId as string;

    const { answers } = req.body;

    const studentId = req.user!._id;

    if (req.user!.role !== "user") {
      return sendResponse(res, 403, "Only students can submit exams");
    }

    const attempt = await examAttemptModel.findById(attemptId);

    if (!attempt) {
      return sendResponse(res, 404, "Exam attempt not found");
    }

    if (attempt.student.toString() !== studentId) {
      return sendResponse(res, 403, "Access denied");
    }

    if (attempt.status === "submitted") {
      return sendResponse(res, 409, "Exam already submitted");
    }

    const exam = await examModel.findById(attempt.exam);

    if (!exam) {
      return sendResponse(res, 404, "Exam not found");
    }

    let score = 0;

    for (const answer of answers) {
      const question = exam.questions.find(
        (q) => q._id?.toString() === answer.questionId,
      );

      if (!question) continue;

      if (question.correctAnswer === answer.selectedOption) {
        score += question.marks;
      }
    }

    attempt.answers = answers;

    attempt.score = score;

    attempt.status = "submitted";

    attempt.submittedAt = new Date();

    await attempt.save();

    return sendResponse(res, 200, "Exam submitted successfully", {
      score,
      attempt,
    });
  });
}

export default new ExamAttemptController();

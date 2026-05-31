import examModel from "../models/exam.model";
import examAttemptModel from "../models/exam-attempt.model";

import { sendResponse } from "../utils/response";
import { asyncHandler } from "../utils/async-handler";

class ExamController {
  createExam = asyncHandler(async (req, res) => {
    const {
      subject,
      title,
      type,
      durationInMinutes,
      questions,
      startDate,
      endDate,
      status,
    } = req.body;

    const createdBy = req.user!._id;

    await examModel.create({
      subject,
      title,
      type,
      durationInMinutes,
      questions,
      startDate,
      endDate,
      status,
      createdBy,
    });

    sendResponse(res, 201, "Exam created successfully");
  });

  getAllExams = asyncHandler(async (req, res) => {
    const userId = req.user!._id;

    const role = req.user!.role;

    if (role === "admin") {
      const exams = await examModel.find().sort({ createdAt: -1 });
      return sendResponse(res, 200, "Exams fetched successfully", exams);
    }

    const exams = await examModel
      .find({
        assignedStudents: userId,
        status: "published",
      })
      .sort({ createdAt: -1 });

    const attempts = await examAttemptModel.find({
      student: userId,
    });

    const examsWithAttempts = exams.map((exam) => {
      const attempt = attempts.find(
        (a) => a.exam.toString() === exam._id.toString(),
      );

      return {
        ...exam.toObject(),
        attempt: attempt
          ? {
              _id: attempt._id,
              status: attempt.status,
              score: attempt.score,
              startedAt: attempt.startedAt,
              submittedAt: attempt.submittedAt,
            }
          : null,
      };
    });

    sendResponse(res, 200, "Exams fetched successfully", examsWithAttempts);
  });

  getExamById = asyncHandler(async (req, res) => {
    const examId = req.params.examId as string;

    const userId = req.user!._id;

    const role = req.user!.role;

    let exam;

    if (role === "admin") {
      exam = await examModel.findById(examId);

      if (!exam) {
        return sendResponse(res, 404, "Exam not found");
      }

      return sendResponse(res, 200, "Exam fetched successfully", exam);
    }

    exam = await examModel.findOne({
      _id: examId,
      assignedStudents: userId,
      status: "published",
    });

    if (!exam) {
      return sendResponse(res, 404, "Exam not found");
    }

    const attempt = await examAttemptModel.findOne({
      exam: examId,
      student: userId,
    });

    return sendResponse(res, 200, "Exam fetched successfully", {
      ...exam.toObject(),
      attempt: attempt
        ? {
            _id: attempt._id,
            status: attempt.status,
            score: attempt.score,
            startedAt: attempt.startedAt,
            submittedAt: attempt.submittedAt,
          }
        : null,
    });
  });

  updateExam = asyncHandler(async (req, res) => {
    const examId = req.params.examId as string;

    const {
      subject,
      title,
      type,
      durationInMinutes,
      questions,
      startDate,
      endDate,
      status,
    } = req.body;

    if (req.user!.role !== "admin") {
      return sendResponse(res, 403, "Access denied");
    }

    const exam = await examModel.findById(examId);

    if (!exam) {
      return sendResponse(res, 404, "Exam not found");
    }

    exam.subject = subject ?? exam.subject;

    exam.title = title ?? exam.title;

    exam.type = type ?? exam.type;

    exam.durationInMinutes = durationInMinutes ?? exam.durationInMinutes;

    exam.questions = questions ?? exam.questions;

    exam.startDate = startDate ?? exam.startDate;

    exam.endDate = endDate ?? exam.endDate;

    exam.status = status ?? exam.status;

    await exam.save();

    sendResponse(res, 200, "Exam updated successfully", exam);
  });

  assignStudents = asyncHandler(async (req, res) => {
    const examId = req.params.examId as string;

    const { studentIds } = req.body;

    if (req.user!.role !== "admin") {
      return sendResponse(res, 403, "Access denied");
    }

    const exam = await examModel.findById(examId);

    if (!exam) {
      return sendResponse(res, 404, "Exam not found");
    }

    exam.assignedStudents = studentIds;

    await exam.save();

    sendResponse(res, 200, "Students assigned successfully");
  });

  deleteExam = asyncHandler(async (req, res) => {
    const examId = req.params.examId as string;

    if (req.user!.role !== "admin") {
      return sendResponse(res, 403, "Access denied");
    }

    const exam = await examModel.findById(examId);

    if (!exam) {
      return sendResponse(res, 404, "Exam not found");
    }

    await exam.deleteOne();

    sendResponse(res, 200, "Exam deleted successfully");
  });
}

export default new ExamController();

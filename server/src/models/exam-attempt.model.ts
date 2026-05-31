import mongoose, { Document, Schema, Types } from "mongoose";

interface IAnswer {
  questionId: Types.ObjectId;
  selectedOption: number;
}

export interface IExamAttempt extends Document {
  _id: Types.ObjectId;
  student: Types.ObjectId;
  exam: Types.ObjectId;
  answers: IAnswer[];
  score: number;
  status: "in-progress" | "submitted";
  startedAt: Date;
  submittedAt?: Date;
}

const AnswerSchema = new Schema<IAnswer>(
  {
    questionId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    selectedOption: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false },
);

const ExamAttemptSchema = new Schema<IExamAttempt>(
  {
    student: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    exam: {
      type: Schema.Types.ObjectId,
      ref: "Exam",
      required: true,
      index: true,
    },
    answers: {
      type: [AnswerSchema],
      default: [],
    },
    score: {
      type: Number,
      default: 0,
      min: 0,
    },
    status: {
      type: String,
      enum: ["in-progress", "submitted"],
      default: "in-progress",
      index: true,
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    submittedAt: Date,
  },
  {
    timestamps: true,
  },
);

export default mongoose.model<IExamAttempt>("ExamAttempt", ExamAttemptSchema);

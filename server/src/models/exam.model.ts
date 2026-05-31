import mongoose, { Document, Schema, Types } from "mongoose";

interface IOption {
  text: string;
}

interface IQuestion {
  _id: Types.ObjectId;
  question: string;
  options: IOption[];
  correctAnswer: number;
  marks: number;
}

export interface IExam extends Document {
  _id: Types.ObjectId;
  subject: string;
  title: string;
  type: "MCQ";
  durationInMinutes: number;
  questions: IQuestion[];
  assignedStudents: Types.ObjectId[];
  startDate?: Date;
  endDate?: Date;
  createdBy: Types.ObjectId;
  status: "draft" | "published";
}

const OptionSchema = new Schema<IOption>(
  {
    text: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false },
);

const QuestionSchema = new Schema<IQuestion>(
  {
    question: {
      type: String,
      required: true,
      trim: true,
    },
    options: {
      type: [OptionSchema],
      validate: {
        validator: (options: IOption[]) => options.length >= 2,
        message: "At least 2 options are required",
      },
      required: true,
    },
    correctAnswer: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: function (value: number) {
          const question = this as IQuestion;
          return value < question.options.length;
        },
        message: "Correct answer index is invalid",
      },
    },
    marks: {
      type: Number,
      default: 1,
      min: 1,
    },
  },
  { _id: true },
);

const ExamSchema = new Schema<IExam>(
  {
    subject: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    type: {
      type: String,
      required: true,
      enum: {
        values: ["MCQ"],
        message: "Type must be MCQ",
      },
      default: "MCQ",
      index: true,
    },
    durationInMinutes: {
      type: Number,
      required: true,
      min: 1,
    },
    questions: {
      type: [QuestionSchema],
      default: [],
      validate: {
        validator: (questions: IQuestion[]) => questions.length >= 1,
        message: "At least 1 question is required",
      },
    },
    assignedStudents: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    startDate: Date,
    endDate: Date,
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      required: true,
      enum: ["draft", "published"],
      default: "draft",
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

export default mongoose.model<IExam>("Exam", ExamSchema);

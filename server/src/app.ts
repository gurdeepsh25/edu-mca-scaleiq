import cors from "cors";
import helmet from "helmet";
import express from "express";
import compression from "compression";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";
import examRoutes from "./routes/exam.routes";
import examAttemptRoutes from "./routes/exam-attempt.routes";

import { env } from "./config/env";

const app = express();

app.set("trust proxy", 1);
app.use(helmet());
app.use(compression());
app.disable("x-powered-by");

app.use(cors({ origin: env.CLIENT_URL, credentials: true }));

app.use(cookieParser());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "1mb" }));

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/exams", examRoutes);
app.use("/api/v1/exam-attempts", examAttemptRoutes);

export default app;

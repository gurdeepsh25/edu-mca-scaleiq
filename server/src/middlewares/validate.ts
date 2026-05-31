import { ZodSchema, ZodError } from "zod";
import { sendError } from "../utils/response";
import { Request, Response, NextFunction } from "express";

const handleZodError = (res: Response, err: ZodError) => {
  const fieldErrors: Record<string, string> = {};

  for (const issue of err.issues) {
    const field = issue.path.join(".");
    if (!fieldErrors[field]) {
      fieldErrors[field] = issue.message;
    }
  }

  return sendError(res, 400, "Validation failed", fieldErrors);
};

export const validateBody =
  (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        return handleZodError(res, err);
      }
      return sendError(res, 500, "Unexpected validation error");
    }
  };

export const validateParams =
  (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.params);
      next();
    } catch (err) {
      if (err instanceof ZodError) {
        return handleZodError(res, err);
      }
      return sendError(res, 500, "Unexpected validation error");
    }
  };

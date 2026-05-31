import userModel from "../models/user.model";

import { verifyToken } from "../utils/jwt";
import { sendError } from "../utils/response";
import { asyncHandler } from "../utils/async-handler";
import { Request, Response, NextFunction } from "express";

export const authenticate = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const token = req.cookies?.access_token;

    if (!token) {
      return sendError(res, 401, "Unauthorized: No token provided");
    }

    let decoded: { userId: string };

    try {
      decoded = verifyToken(token) as { userId: string };
    } catch (err) {
      return sendError(res, 401, "Invalid or expired token");
    }

    const user = await userModel.findById(decoded.userId);

    if (!user) {
      return sendError(res, 401, "User not found");
    }

    req.user = {
      _id: user._id.toString(),
      role: user.role,
    };

    next();
  },
);

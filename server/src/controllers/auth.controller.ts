import userModel from "../models/user.model";

import {
  verifyToken,
  generateAccessToken,
  generateRefreshToken,
} from "../utils/jwt";
import { asyncHandler } from "../utils/async-handler";
import { sendError, sendResponse } from "../utils/response";
import { clearAuthCookies, setAuthCookies } from "../utils/cookie";

class AuthController {
  checkUserExists = asyncHandler(async (req, res) => {
    const email = req.params.email as string;

    const user = await userModel.findOne({ email });

    if (!user) {
      return sendResponse(res, 200, "User lookup completed successfully", {
        userExists: false,
      });
    }

    sendResponse(res, 200, "User found", {
      userExists: true,
    });
  });

  registerUser = asyncHandler(async (req, res) => {
    const { email, password, role, firstName, middleName, lastName } = req.body;

    const user = await userModel.findOne({ email });

    if (user) {
      return sendError(
        res,
        409,
        "A user with the provided contact details already exists.",
      );
    }

    await userModel.create({
      email,
      password,
      role,
      firstName,
      middleName,
      lastName,
    });

    sendResponse(res, 201, "User registered successfully");
  });

  login = asyncHandler(async (req, res) => {
    const { email, password, rememberMe } = req.body;

    const user = await userModel.findOne({ email }).select("+password");

    if (!user) {
      return sendError(res, 401, "Invalid email or password");
    }

    const isPasswordCorrect = await user.comparePassword(password);

    if (!isPasswordCorrect) {
      return sendError(res, 401, "Invalid email or password");
    }

    const accessToken = generateAccessToken(user._id.toString(), rememberMe);
    const refreshToken = generateRefreshToken(user._id.toString(), rememberMe);

    setAuthCookies(res, accessToken, refreshToken, rememberMe);

    sendResponse(res, 200, "Login successful", {
      user,
    });
  });

  refreshToken = asyncHandler(async (req, res) => {
    const token = req?.cookies?.refresh_token || req?.body?.refreshToken;

    if (!token) {
      return sendError(res, 401, "Refresh token is required");
    }

    let decoded: { userId: string; rememberMe?: boolean };

    try {
      decoded = verifyToken(token) as {
        userId: string;
        rememberMe?: boolean;
      };
    } catch (err) {
      return sendError(res, 401, "Invalid or expired refresh token");
    }

    const user = await userModel.findById(decoded.userId);

    if (!user) {
      clearAuthCookies(res);
      return sendError(res, 401, "User no longer exists");
    }

    const accessToken = generateAccessToken(
      decoded.userId,
      decoded.rememberMe || false,
    );

    setAuthCookies(res, accessToken);

    sendResponse(res, 200, "Token refreshed successfully", { accessToken });
  });

  logout = asyncHandler(async (_req, res) => {
    clearAuthCookies(res);
    sendResponse(res, 200, "Logged out successfully");
  });
}

export default new AuthController();

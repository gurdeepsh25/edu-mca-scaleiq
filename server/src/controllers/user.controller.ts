import userModel from "../models/user.model";

import { sendResponse } from "../utils/response";
import { asyncHandler } from "../utils/async-handler";

class UserController {
  getAdmins = asyncHandler(async (req, res) => {
    if (req.user!.role !== "admin") {
      return sendResponse(res, 403, "Access denied");
    }

    const admins = await userModel
      .find({ role: "admin" })
      .select("_id firstName middleName lastName email")
      .sort({
        firstName: 1,
        middleName: 1,
        lastName: 1,
      });

    sendResponse(res, 200, "Admins fetched successfully", admins);
  });

  getStudents = asyncHandler(async (req, res) => {
    if (req.user!.role !== "admin") {
      return sendResponse(res, 403, "Access denied");
    }

    const students = await userModel
      .find({ role: "user" })
      .select("_id firstName middleName lastName email")
      .sort({
        firstName: 1,
        middleName: 1,
        lastName: 1,
      });

    sendResponse(res, 200, "Students fetched successfully", students);
  });
}

export default new UserController();

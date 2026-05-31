import { z } from "zod";

export const SignInSchema = z.object({
  email: z
    .string()
    .nonempty("Email is required")
    .email("Invalid email format")
    .toLowerCase()
    .trim()
    .max(255, "Email too long"),
  password: z
    .string()
    .nonempty("Password is required")
    .min(6, "Password must be at least 6 characters")
    .max(128, "Password too long"),
  // .regex(
  //   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
  //   "Password must contain: lowercase, uppercase, number, and special character"
  // ),
});

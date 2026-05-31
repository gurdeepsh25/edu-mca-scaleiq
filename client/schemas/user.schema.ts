import { z } from "zod";

export const AddUserSchema = z
  .object({
    firstName: z
      .string()
      .trim()
      .min(1, "First name is required")
      .max(50, "First name is too long"),
    middleName: z.string().trim().max(50, "Middle name is too long").optional(),
    lastName: z.string().trim().max(50, "Last name is too long").optional(),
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
    confirmPassword: z.string().nonempty("Confirm password is required"),
    role: z.enum(["admin", "user"]),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

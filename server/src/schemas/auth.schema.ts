import { z } from "zod";

export const checkUserExistsSchema = z.object({
  email: z
    .string()
    .nonempty("Email is required")
    .email("Invalid email format")
    .toLowerCase()
    .trim()
    .max(255, "Email too long")
    .optional(),
});

export const registerSchema = z.object({
  email: z
    .string()
    .nonempty("Email is required")
    .email("Invalid email format")
    .toLowerCase()
    .trim()
    .max(255, "Email too long")
    .optional(),
  password: z
    .string()
    .nonempty("Password is required")
    .min(6, "Password must be at least 6 characters")
    .max(128, "Password too long"),
  role: z.enum(["admin", "user"]),
  firstName: z.string().min(1),
  middleName: z.string().optional(),
  lastName: z.string().optional(),
});

export const loginSchema = z.object({
  email: z
    .string()
    .nonempty("Email is required")
    .email("Invalid email format")
    .toLowerCase()
    .trim()
    .max(255, "Email too long")
    .optional(),
  password: z
    .string()
    .nonempty("Password is required")
    .min(6, "Password must be at least 6 characters")
    .max(128, "Password too long"),
  rememberMe: z.boolean().optional(),
});

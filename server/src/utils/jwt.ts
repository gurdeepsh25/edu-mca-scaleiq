import jwt from "jsonwebtoken";

import { env } from "../config/env";

const JWT_SECRET = env.JWT_SECRET;

export const generateAccessToken = (
  userId: string,
  rememberMe: boolean = false,
) => {
  const expiresIn = rememberMe ? "12h" : "2h";
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn });
};

export const generateRefreshToken = (
  userId: string,
  rememberMe: boolean = false,
) => {
  const expiresIn = rememberMe ? "14d" : "2d";
  return jwt.sign({ userId, rememberMe }, JWT_SECRET, { expiresIn });
};

export const verifyToken = (token: string) => {
  return jwt.verify(token, JWT_SECRET);
};

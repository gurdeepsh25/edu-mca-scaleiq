import { Response } from "express";
import { env } from "../config/env";

export const setAuthCookies = (
  res: Response,
  accessToken: string,
  refreshToken?: string,
  rememberMe: boolean = false,
) => {
  const accessMaxAge = rememberMe ? 12 * 60 * 60 * 1000 : 120 * 60 * 1000; // 12h or 2h
  const refreshMaxAge = rememberMe
    ? 14 * 24 * 60 * 60 * 1000 // 14d
    : 48 * 60 * 60 * 1000; // 2d

  res.cookie("access_token", accessToken, {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: accessMaxAge,
  });

  if (refreshToken) {
    res.cookie("refresh_token", refreshToken, {
      httpOnly: true,
      secure: env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: refreshMaxAge,
    });
  }
};

export const clearAuthCookies = (res: Response) => {
  res.clearCookie("access_token", {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
  });

  res.clearCookie("refresh_token", {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
  });
};

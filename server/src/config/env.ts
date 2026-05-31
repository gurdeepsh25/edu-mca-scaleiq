import dotenv from "dotenv";
dotenv.config();

export const env = {
  PORT: process.env.PORT!,
  NODE_ENV: process.env.NODE_ENV!,
  CLIENT_URL: process.env.CLIENT_URL!,
  MONGODB_URI: process.env.MONGODB_URI!,
  JWT_SECRET: process.env.JWT_SECRET!,
};

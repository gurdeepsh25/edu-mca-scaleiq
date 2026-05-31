/// <reference path="./types/express.d.ts" />

import app from "./app";

import { env } from "./config/env";
import { connectDatabase } from "./config/db";

const bootstrap = async () => {
  try {
    await connectDatabase();

    const server = app.listen(env.PORT, () => {
      console.log(`Server running on Port ${env.PORT}`);
      console.log(`Environment: ${env.NODE_ENV}`);
    });

    process.on("SIGTERM", () => {
      console.log("SIGTERM received, shutting down gracefully");
      server.close(() => {
        console.log("Process terminated");
      });
    });
  } catch (error) {
    console.error("Failed to start server: ", error);
    process.exit(1);
  }
};

bootstrap();

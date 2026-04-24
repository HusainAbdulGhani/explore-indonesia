import dotenv from "dotenv";
import { defineConfig, env } from "prisma/config";

// Prisma 7 CLI loads env via this config file (not Next.js).
// Prefer `.env.local` in dev, fall back to `.env`.
dotenv.config({ path: ".env.local" });
dotenv.config();

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // Prefer DIRECT_URL for migrations/db push (bypasses poolers).
    // `env()` throws if missing, so use `process.env` first.
    url:
      process.env.DIRECT_URL ??
      process.env.DATABASE_URL ??
      env("DATABASE_URL"),
  },
});


import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./server/db/scheme.ts",
  out: "./drizzle",
  dialect: "sqlite",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});

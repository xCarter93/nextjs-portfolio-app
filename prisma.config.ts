import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  // Left undefined when unset so `prisma generate` works without a database.
  datasource: { url: process.env.POSTGRES_URL_NON_POOLING },
});

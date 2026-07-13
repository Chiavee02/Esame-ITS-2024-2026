import { Prisma, PrismaClient } from "@prisma/client";
import { config } from "dotenv";
import { z } from "zod";

config({ quiet: true });

const envSchema = z.object({
  DATABASE_URL: z
    .string({
      required_error: "DATABASE_URL is required"
    })
    .min(1, "DATABASE_URL is required")
    .refine(
      (value) => value.startsWith("postgresql://") || value.startsWith("postgres://"),
      "DATABASE_URL must start with postgresql:// or postgres://"
    )
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  const messages = parsedEnv.error.issues.map((issue) => `- ${issue.path.join(".")}`);
  console.error(`Database check failed. Missing or invalid environment variables:\n${messages.join("\n")}`);
  process.exit(1);
}

const databaseUrl = new URL(parsedEnv.success ? parsedEnv.data.DATABASE_URL : "postgresql://placeholder");
const databaseName = databaseUrl.pathname.replace(/^\//, "") || "(not available)";
const prisma = new PrismaClient();

const main = async () => {
  await prisma.$queryRaw`SELECT 1`;
  console.log("Database connection successful.");
};

main()
  .catch((error: unknown) => {
    const message = error instanceof Error ? error.message : "";

    if (error instanceof Prisma.PrismaClientInitializationError) {
      if (message.includes("does not exist")) {
        console.error(
          `Database connection failed. Database "${databaseName}" does not exist. Run npm run db:create or create it in pgAdmin.`
        );
      } else if (message.includes("Authentication failed")) {
        console.error("Database connection failed. Check the PostgreSQL username and password in DATABASE_URL.");
      } else {
        console.error(
          "Database connection failed. Check PostgreSQL status, database name, and DATABASE_URL credentials."
        );
      }
    } else {
      console.error("Database connection failed. Check backend/.env and PostgreSQL.");
    }
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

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
  console.error(`Database creation failed. Missing or invalid environment variables:\n${messages.join("\n")}`);
  process.exit(1);
}

const appDatabaseUrl = new URL(parsedEnv.data.DATABASE_URL);
const databaseName = decodeURIComponent(appDatabaseUrl.pathname.replace(/^\//, ""));

if (!databaseName) {
  console.error("Database creation failed. DATABASE_URL must include a database name.");
  process.exit(1);
}

if (!/^[A-Za-z0-9_-]+$/.test(databaseName)) {
  console.error(
    "Database creation failed. Automatic creation supports only database names with letters, numbers, underscore or hyphen."
  );
  process.exit(1);
}

const maintenanceUrl = new URL(appDatabaseUrl.toString());
maintenanceUrl.pathname = "/postgres";

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: maintenanceUrl.toString()
    }
  }
});

const quoteIdentifier = (identifier: string) => `"${identifier.replace(/"/g, '""')}"`;

const main = async () => {
  const existingDatabases = await prisma.$queryRaw<Array<{ datname: string }>>`
    SELECT datname FROM pg_database WHERE datname = ${databaseName}
  `;

  if (existingDatabases.length > 0) {
    console.log(`Database "${databaseName}" already exists.`);
    return;
  }

  await prisma.$executeRawUnsafe(`CREATE DATABASE ${quoteIdentifier(databaseName)}`);
  console.log(`Database "${databaseName}" created successfully.`);
};

main()
  .catch((error: unknown) => {
    const message = error instanceof Error ? error.message : "";

    if (error instanceof Prisma.PrismaClientInitializationError && message.includes("Authentication failed")) {
      console.error("Database creation failed. Check the PostgreSQL username and password in DATABASE_URL.");
    } else if (message.includes("permission denied")) {
      console.error("Database creation failed. The configured PostgreSQL user cannot create databases.");
    } else {
      console.error("Database creation failed. Check PostgreSQL status and DATABASE_URL credentials.");
    }

    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

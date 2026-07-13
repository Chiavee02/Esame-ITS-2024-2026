import bcrypt from "bcrypt";
import { PrismaClient, Role } from "@prisma/client";
import { config } from "dotenv";
import { z } from "zod";

config({ quiet: true });

const prisma = new PrismaClient();

const seedEnvSchema = z.object({
  adminFirstName: z.string().min(1),
  adminLastName: z.string().min(1),
  adminEmail: z.string().email(),
  adminPassword: z.string().min(8),
  SEED_USER_1_FIRST_NAME: z.string().min(1),
  SEED_USER_1_LAST_NAME: z.string().min(1),
  SEED_USER_1_EMAIL: z.string().email(),
  SEED_USER_1_PASSWORD: z.string().min(8),
  SEED_USER_2_FIRST_NAME: z.string().min(1),
  SEED_USER_2_LAST_NAME: z.string().min(1),
  SEED_USER_2_EMAIL: z.string().email(),
  SEED_USER_2_PASSWORD: z.string().min(8),
  SEED_USER_3_FIRST_NAME: z.string().min(1),
  SEED_USER_3_LAST_NAME: z.string().min(1),
  SEED_USER_3_EMAIL: z.string().email(),
  SEED_USER_3_PASSWORD: z.string().min(8)
});

type SeedEnv = z.infer<typeof seedEnvSchema>;

type SeedUser = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: Role;
};

const upsertSeedUser = async (user: SeedUser) => {
  const passwordHash = await bcrypt.hash(user.password, 12);

  return prisma.user.upsert({
    where: { email: user.email.toLowerCase() },
    update: {
      firstName: user.firstName,
      lastName: user.lastName,
      passwordHash,
      role: user.role
    },
    create: {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email.toLowerCase(),
      passwordHash,
      role: user.role
    }
  });
};

const readRequiredEnv = (name: string, fallbackName?: string) => {
  const value = process.env[name] ?? (fallbackName ? process.env[fallbackName] : undefined);

  if (!value) {
    return {
      value: undefined,
      missingName: fallbackName ? `${name} or ${fallbackName}` : name
    };
  }

  return { value };
};

const loadSeedEnv = (): SeedEnv => {
  const requiredValues = {
    adminFirstName: readRequiredEnv("ADMIN_NAME", "SEED_ADMIN_FIRST_NAME"),
    adminLastName: readRequiredEnv("ADMIN_SURNAME", "SEED_ADMIN_LAST_NAME"),
    adminEmail: readRequiredEnv("ADMIN_EMAIL", "SEED_ADMIN_EMAIL"),
    adminPassword: readRequiredEnv("ADMIN_PASSWORD", "SEED_ADMIN_PASSWORD"),
    SEED_USER_1_FIRST_NAME: readRequiredEnv("SEED_USER_1_FIRST_NAME"),
    SEED_USER_1_LAST_NAME: readRequiredEnv("SEED_USER_1_LAST_NAME"),
    SEED_USER_1_EMAIL: readRequiredEnv("SEED_USER_1_EMAIL"),
    SEED_USER_1_PASSWORD: readRequiredEnv("SEED_USER_1_PASSWORD"),
    SEED_USER_2_FIRST_NAME: readRequiredEnv("SEED_USER_2_FIRST_NAME"),
    SEED_USER_2_LAST_NAME: readRequiredEnv("SEED_USER_2_LAST_NAME"),
    SEED_USER_2_EMAIL: readRequiredEnv("SEED_USER_2_EMAIL"),
    SEED_USER_2_PASSWORD: readRequiredEnv("SEED_USER_2_PASSWORD"),
    SEED_USER_3_FIRST_NAME: readRequiredEnv("SEED_USER_3_FIRST_NAME"),
    SEED_USER_3_LAST_NAME: readRequiredEnv("SEED_USER_3_LAST_NAME"),
    SEED_USER_3_EMAIL: readRequiredEnv("SEED_USER_3_EMAIL"),
    SEED_USER_3_PASSWORD: readRequiredEnv("SEED_USER_3_PASSWORD")
  };

  const missingVariables = Object.values(requiredValues)
    .map((entry) => entry.missingName)
    .filter((name): name is string => Boolean(name));

  if (missingVariables.length > 0) {
    throw new Error(
      `Missing seed environment variables:\n${missingVariables.map((name) => `- ${name}`).join("\n")}`
    );
  }

  const parsedEnv = seedEnvSchema.safeParse(
    Object.fromEntries(
      Object.entries(requiredValues).map(([key, entry]) => [key, entry.value])
    )
  );

  if (!parsedEnv.success) {
    const details = parsedEnv.error.issues
      .map((issue) => `- ${issue.path.join(".")}: ${issue.message}`)
      .join("\n");

    throw new Error(`Invalid seed environment variables:\n${details}`);
  }

  return parsedEnv.data;
};

const main = async () => {
  const env = loadSeedEnv();

  const users: SeedUser[] = [
    {
      firstName: env.adminFirstName,
      lastName: env.adminLastName,
      email: env.adminEmail,
      password: env.adminPassword,
      role: Role.ADMIN
    },
    {
      firstName: env.SEED_USER_1_FIRST_NAME,
      lastName: env.SEED_USER_1_LAST_NAME,
      email: env.SEED_USER_1_EMAIL,
      password: env.SEED_USER_1_PASSWORD,
      role: Role.USER
    },
    {
      firstName: env.SEED_USER_2_FIRST_NAME,
      lastName: env.SEED_USER_2_LAST_NAME,
      email: env.SEED_USER_2_EMAIL,
      password: env.SEED_USER_2_PASSWORD,
      role: Role.USER
    },
    {
      firstName: env.SEED_USER_3_FIRST_NAME,
      lastName: env.SEED_USER_3_LAST_NAME,
      email: env.SEED_USER_3_EMAIL,
      password: env.SEED_USER_3_PASSWORD,
      role: Role.USER
    }
  ];

  await Promise.all(users.map(upsertSeedUser));
};

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error: unknown) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });

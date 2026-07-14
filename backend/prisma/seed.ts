import bcrypt from "bcrypt";
import { AssignmentStatus, PrismaClient, Role } from "@prisma/client";
import { config } from "dotenv";
import { z } from "zod";

config({ quiet: true });

const prisma = new PrismaClient();

const seedEnvSchema = z.object({
  adminFirstName: z.string().min(1),
  adminLastName: z.string().min(1),
  adminEmail: z.string().email(),
  adminPassword: z.string().min(8),
  SEED_USER_1_FIRST_NAME: z.string().min(1).default("Luca"),
  SEED_USER_1_LAST_NAME: z.string().min(1).default("Rossi"),
  SEED_USER_1_EMAIL: z.string().email().default("luca.rossi@example.com"),
  SEED_USER_1_PASSWORD: z.string().min(8).default("Dipendente123!"),
  SEED_USER_2_FIRST_NAME: z.string().min(1).default("Giulia"),
  SEED_USER_2_LAST_NAME: z.string().min(1).default("Bianchi"),
  SEED_USER_2_EMAIL: z.string().email().default("giulia.bianchi@example.com"),
  SEED_USER_2_PASSWORD: z.string().min(8).default("Dipendente123!"),
  SEED_USER_3_FIRST_NAME: z.string().min(1).default("Marco"),
  SEED_USER_3_LAST_NAME: z.string().min(1).default("Verdi"),
  SEED_USER_3_EMAIL: z.string().email().default("marco.verdi@example.com"),
  SEED_USER_3_PASSWORD: z.string().min(8).default("Dipendente123!")
});

type SeedEnv = z.infer<typeof seedEnvSchema>;

type SeedUser = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: Role;
};

const fixedIds = {
  referent2: "20000000-0000-4000-8000-000000000002",
  employee4: "20000000-0000-4000-8000-000000000004",
  employee5: "20000000-0000-4000-8000-000000000005"
};

const categories = [
  {
    id: "30000000-0000-4000-8000-000000000001",
    name: "Sicurezza",
    description: "Formazione obbligatoria su sicurezza e prevenzione."
  },
  {
    id: "30000000-0000-4000-8000-000000000002",
    name: "Informatica",
    description: "Competenze digitali e strumenti aziendali."
  },
  {
    id: "30000000-0000-4000-8000-000000000003",
    name: "Privacy",
    description: "Protezione dei dati e conformita normativa."
  },
  {
    id: "30000000-0000-4000-8000-000000000004",
    name: "Soft Skills",
    description: "Comunicazione, leadership e collaborazione."
  },
  {
    id: "30000000-0000-4000-8000-000000000005",
    name: "Amministrazione",
    description: "Processi amministrativi e procedure interne."
  },
  {
    id: "30000000-0000-4000-8000-000000000006",
    name: "Qualita",
    description: "Standard, audit e miglioramento continuo."
  }
];

const courses = [
  ["40000000-0000-4000-8000-000000000001", "Sicurezza generale lavoratori", 3001, 8, true],
  ["40000000-0000-4000-8000-000000000002", "Antincendio base", 3001, 4, true],
  ["40000000-0000-4000-8000-000000000003", "Excel operativo", 3002, 6, false],
  ["40000000-0000-4000-8000-000000000004", "Cybersecurity awareness", 3002, 3, true],
  ["40000000-0000-4000-8000-000000000005", "GDPR e trattamento dati", 3003, 5, true],
  ["40000000-0000-4000-8000-000000000006", "Comunicazione efficace", 3004, 6, false],
  ["40000000-0000-4000-8000-000000000007", "Gestione del tempo", 3004, 4, false],
  ["40000000-0000-4000-8000-000000000008", "Procedure amministrative interne", 3005, 5, true],
  ["40000000-0000-4000-8000-000000000009", "Audit qualita interno", 3006, 7, false],
  ["40000000-0000-4000-8000-000000000010", "Problem solving strutturato", 3004, 5, false]
] as const;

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
  const values = {
    adminFirstName: readRequiredEnv("ADMIN_NAME", "SEED_ADMIN_FIRST_NAME").value,
    adminLastName: readRequiredEnv("ADMIN_SURNAME", "SEED_ADMIN_LAST_NAME").value,
    adminEmail: readRequiredEnv("ADMIN_EMAIL", "SEED_ADMIN_EMAIL").value,
    adminPassword: readRequiredEnv("ADMIN_PASSWORD", "SEED_ADMIN_PASSWORD").value,
    SEED_USER_1_FIRST_NAME: process.env.SEED_USER_1_FIRST_NAME,
    SEED_USER_1_LAST_NAME: process.env.SEED_USER_1_LAST_NAME,
    SEED_USER_1_EMAIL: process.env.SEED_USER_1_EMAIL,
    SEED_USER_1_PASSWORD: process.env.SEED_USER_1_PASSWORD,
    SEED_USER_2_FIRST_NAME: process.env.SEED_USER_2_FIRST_NAME,
    SEED_USER_2_LAST_NAME: process.env.SEED_USER_2_LAST_NAME,
    SEED_USER_2_EMAIL: process.env.SEED_USER_2_EMAIL,
    SEED_USER_2_PASSWORD: process.env.SEED_USER_2_PASSWORD,
    SEED_USER_3_FIRST_NAME: process.env.SEED_USER_3_FIRST_NAME,
    SEED_USER_3_LAST_NAME: process.env.SEED_USER_3_LAST_NAME,
    SEED_USER_3_EMAIL: process.env.SEED_USER_3_EMAIL,
    SEED_USER_3_PASSWORD: process.env.SEED_USER_3_PASSWORD
  };

  const missingAdminValues = [
    ["ADMIN_NAME or SEED_ADMIN_FIRST_NAME", values.adminFirstName],
    ["ADMIN_SURNAME or SEED_ADMIN_LAST_NAME", values.adminLastName],
    ["ADMIN_EMAIL or SEED_ADMIN_EMAIL", values.adminEmail],
    ["ADMIN_PASSWORD or SEED_ADMIN_PASSWORD", values.adminPassword]
  ]
    .filter(([, value]) => !value)
    .map(([name]) => `- ${name}`);

  if (missingAdminValues.length > 0) {
    throw new Error(`Missing seed environment variables:\n${missingAdminValues.join("\n")}`);
  }

  const parsedEnv = seedEnvSchema.safeParse(values);

  if (!parsedEnv.success) {
    const details = parsedEnv.error.issues
      .map((issue) => `- ${issue.path.join(".")}: ${issue.message}`)
      .join("\n");

    throw new Error(`Invalid seed environment variables:\n${details}`);
  }

  return parsedEnv.data;
};

const hashPassword = (password: string) => bcrypt.hash(password, 12);

const upsertSeedUser = async (user: SeedUser, id?: string) => {
  const passwordHash = await hashPassword(user.password);

  return prisma.user.upsert({
    where: { email: user.email.toLowerCase() },
    update: {
      firstName: user.firstName,
      lastName: user.lastName,
      passwordHash,
      role: user.role
    },
    create: {
      id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email.toLowerCase(),
      passwordHash,
      role: user.role
    }
  });
};

const toDate = (value: string) => new Date(`${value}T09:00:00.000Z`);

const main = async () => {
  const env = loadSeedEnv();

  const referent1 = await upsertSeedUser({
    firstName: env.adminFirstName,
    lastName: env.adminLastName,
    email: env.adminEmail,
    password: env.adminPassword,
    role: Role.REFERENTE_ACADEMY
  });

  const referent2 = await upsertSeedUser(
    {
      firstName: "Elena",
      lastName: "Ferrari",
      email: "referente.academy@example.com",
      password: env.adminPassword,
      role: Role.REFERENTE_ACADEMY
    },
    fixedIds.referent2
  );

  const employees = await Promise.all([
    upsertSeedUser({
      firstName: env.SEED_USER_1_FIRST_NAME,
      lastName: env.SEED_USER_1_LAST_NAME,
      email: env.SEED_USER_1_EMAIL,
      password: env.SEED_USER_1_PASSWORD,
      role: Role.DIPENDENTE
    }),
    upsertSeedUser({
      firstName: env.SEED_USER_2_FIRST_NAME,
      lastName: env.SEED_USER_2_LAST_NAME,
      email: env.SEED_USER_2_EMAIL,
      password: env.SEED_USER_2_PASSWORD,
      role: Role.DIPENDENTE
    }),
    upsertSeedUser({
      firstName: env.SEED_USER_3_FIRST_NAME,
      lastName: env.SEED_USER_3_LAST_NAME,
      email: env.SEED_USER_3_EMAIL,
      password: env.SEED_USER_3_PASSWORD,
      role: Role.DIPENDENTE
    }),
    upsertSeedUser(
      {
        firstName: "Sara",
        lastName: "Neri",
        email: "sara.neri@example.com",
        password: env.SEED_USER_1_PASSWORD,
        role: Role.DIPENDENTE
      },
      fixedIds.employee4
    ),
    upsertSeedUser(
      {
        firstName: "Paolo",
        lastName: "Gallo",
        email: "paolo.gallo@example.com",
        password: env.SEED_USER_1_PASSWORD,
        role: Role.DIPENDENTE
      },
      fixedIds.employee5
    )
  ]);

  for (const category of categories) {
    await prisma.category.upsert({
      where: { name: category.name },
      update: {
        description: category.description,
        active: true
      },
      create: category
    });
  }

  const categoryByIndex = Object.fromEntries(categories.map((category, index) => [3001 + index, category.id]));

  for (const [id, title, categoryKey, durationHours, mandatory] of courses) {
    await prisma.course.upsert({
      where: { id },
      update: {
        title,
        description: `Percorso formativo: ${title}.`,
        categoryId: categoryByIndex[categoryKey],
        durationHours,
        mandatory,
        active: true,
        createdById: referent1.id
      },
      create: {
        id,
        title,
        description: `Percorso formativo: ${title}.`,
        categoryId: categoryByIndex[categoryKey],
        durationHours,
        mandatory,
        active: true,
        createdById: referent1.id
      }
    });
  }

  const assignmentMatrix = [
    [1, 0, "2026-05-05", "2026-06-05", AssignmentStatus.COMPLETED, "2026-05-28"],
    [2, 1, "2026-05-12", "2026-06-12", AssignmentStatus.EXPIRED, null],
    [3, 2, "2026-06-01", "2026-08-01", AssignmentStatus.ASSIGNED, null],
    [4, 3, "2026-06-10", "2026-07-10", AssignmentStatus.CANCELLED, null],
    [5, 4, "2026-07-01", "2026-09-01", AssignmentStatus.ASSIGNED, null],
    [6, 0, "2026-05-20", "2026-07-20", AssignmentStatus.ASSIGNED, null],
    [7, 1, "2026-06-02", "2026-07-02", AssignmentStatus.COMPLETED, "2026-06-29"],
    [8, 2, "2026-04-12", "2026-05-12", AssignmentStatus.EXPIRED, null],
    [9, 3, "2026-07-01", "2026-08-15", AssignmentStatus.ASSIGNED, null],
    [10, 4, "2026-03-15", "2026-04-15", AssignmentStatus.COMPLETED, "2026-04-10"],
    [1, 1, "2026-07-05", "2026-08-05", AssignmentStatus.ASSIGNED, null],
    [2, 2, "2026-06-05", "2026-07-05", AssignmentStatus.EXPIRED, null],
    [3, 3, "2026-05-10", "2026-06-10", AssignmentStatus.COMPLETED, "2026-06-08"],
    [4, 4, "2026-07-03", "2026-09-03", AssignmentStatus.ASSIGNED, null],
    [5, 0, "2026-06-18", "2026-08-18", AssignmentStatus.ASSIGNED, null],
    [6, 1, "2026-04-01", "2026-05-01", AssignmentStatus.CANCELLED, null],
    [7, 2, "2026-05-25", "2026-06-25", AssignmentStatus.COMPLETED, "2026-06-20"],
    [8, 3, "2026-07-02", "2026-08-02", AssignmentStatus.ASSIGNED, null],
    [9, 4, "2026-06-11", "2026-07-11", AssignmentStatus.EXPIRED, null],
    [10, 0, "2026-07-08", "2026-10-08", AssignmentStatus.ASSIGNED, null]
  ] as const;

  for (const [assignmentIndex, [courseNumber, employeeIndex, assignedAt, dueDate, status, completedAt]] of assignmentMatrix.entries()) {
    const assignmentId = `50000000-0000-4000-8000-${String(assignmentIndex + 1).padStart(12, "0")}`;
    await prisma.courseAssignment.upsert({
      where: {
        id: assignmentId
      },
      update: {
        courseId: `40000000-0000-4000-8000-${String(courseNumber).padStart(12, "0")}`,
        employeeId: employees[employeeIndex].id,
        assignedById: assignmentIndex % 2 === 0 ? referent1.id : referent2.id,
        assignedAt: toDate(assignedAt),
        dueDate: toDate(dueDate),
        status,
        completedAt: completedAt ? toDate(completedAt) : null,
        cancelledAt: status === AssignmentStatus.CANCELLED ? toDate(dueDate) : null
      },
      create: {
        id: assignmentId,
        courseId: `40000000-0000-4000-8000-${String(courseNumber).padStart(12, "0")}`,
        employeeId: employees[employeeIndex].id,
        assignedById: assignmentIndex % 2 === 0 ? referent1.id : referent2.id,
        assignedAt: toDate(assignedAt),
        dueDate: toDate(dueDate),
        status,
        completedAt: completedAt ? toDate(completedAt) : null,
        cancelledAt: status === AssignmentStatus.CANCELLED ? toDate(dueDate) : null
      }
    });
  }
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

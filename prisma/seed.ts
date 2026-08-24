import "dotenv/config";
import argon2 from "argon2";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const passwordHash = await argon2.hash("dev-password-123");

  const employer = await prisma.user.upsert({
    where: {
      email: "employer@jobboard.local",
    },
    update: {},
    create: {
      email: "employer@jobboard.local",
      passwordHash,
      role: "EMPLOYER",
      employerProfile: {
        create: {
          companyName: "JobBoard Demo",
        },
      },
    },
    include: {
      employerProfile: true,
    },
  });

  console.log("Seeded employer:", employer);
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
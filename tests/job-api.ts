import "dotenv/config";
import jwt from "jsonwebtoken";
import { prisma } from "../src/infrastructure/database/prisma";

async function main() {
  const employer = await prisma.user.findUnique({
    where: {
      email: "employer@jobboard.local",
    },
  });

  if (!employer) {
    throw new Error("Seed employer not found");
  }

  const token = jwt.sign(
    {
      role: employer.role,
    },
    process.env.JWT_SECRET!,
    {
      subject: employer.id,
      expiresIn: "1h",
    },
  );

  console.log("JWT:");
  console.log(token);
}

main()
  .catch((error) => {
    console.error("JWT test failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
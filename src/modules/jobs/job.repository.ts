import { prisma } from "../../infrastructure/database/prisma";

export class JobRepository {
  async findMany() {
    return prisma.job.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  async findById(id: string) {
    return prisma.job.findUnique({
      where: {
        id,
      },
    });
  }

  async create(data: {
    employerId: string;
    title: string;
    description: string;
    location: string;
    type: "FULL_TIME" | "PART_TIME" | "CONTRACT" | "INTERNSHIP" | "FREELANCE";
    salaryMin?: number;
    salaryMax?: number;
  }) {
    return prisma.job.create({
      data,
    });
  }
}
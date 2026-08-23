import { prisma } from "../../infrastructure/database/prisma";

export class JobRepository {
  async findEmployerByUserId(userId: string) {
    return prisma.employerProfile.findUnique({
      where: {
        userId,
      },
    });
  }

  async create(data: {
    employerId: string;
    title: string;
    description: string;
    location: string;
    type:
      | "FULL_TIME"
      | "PART_TIME"
      | "CONTRACT"
      | "INTERNSHIP"
      | "FREELANCE";
    salaryMin?: number;
    salaryMax?: number;
  }) {
    return prisma.job.create({
      data,
    });
  }
}
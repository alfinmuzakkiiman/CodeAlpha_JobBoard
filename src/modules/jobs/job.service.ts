import { JobRepository } from "./job.repository";
import type { CreateJobInput } from "./job.schema";

type CurrentUser = {
  id: string;
  role: "CANDIDATE" | "EMPLOYER";
};

export class JobService {
  constructor(private readonly jobRepository: JobRepository) {}

  async createJob(user: CurrentUser, input: CreateJobInput) {
    if (user.role !== "EMPLOYER") {
      throw new Error("Only employers can create jobs");
    }

    const employer = await this.jobRepository.findEmployerByUserId(user.id);

    if (!employer) {
      throw new Error("Employer profile not found");
    }

    return this.jobRepository.create({
      employerId: employer.id,
      title: input.title,
      description: input.description,
      location: input.location,
      type: input.type,
      salaryMin: input.salaryMin,
      salaryMax: input.salaryMax,
    });
  }
}
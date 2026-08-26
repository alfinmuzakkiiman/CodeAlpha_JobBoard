import { z } from "zod";

export const createJobSchema = z.object({
    title: z.string().trim().min(1).max(150),
    description: z.string().trim().min(1).max(5000),
    location: z.string().trim().min(1).max(100),
    type: z.enum([
        "FULL_TIME",
        "PART_TIME",
        "CONTRACT",
        "INTERNSHIP",
        "FREELANCE",
    ]),
    salaryMin: z.number().int().nonnegative().optional(),
    salaryMax: z.number().int().nonnegative().optional(),
});

export type CreateJobInput = z.infer<typeof createJobSchema>;
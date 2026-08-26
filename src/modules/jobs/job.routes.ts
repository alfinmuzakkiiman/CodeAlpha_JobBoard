import { Router } from "express";
import { JobRepository } from "./job.repository";
import { JobService } from "./job.service";
import { createJobSchema } from "./job.schema";
import { authMiddleware } from "../../shared/middleware/auth.middleware";

const router = Router();

const jobRepository = new JobRepository();
const jobService = new JobService(jobRepository);

router.post("/", authMiddleware,async (req, res) => {
  try {
    const input = createJobSchema.parse(req.body);

    const user = req.user;

    if (!user) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const job = await jobService.createJob(user, input);

    return res.status(201).json(job);
  } catch (error) {
    if (error instanceof Error) {
      return res.status(400).json({
        message: error.message,
      });
    }

    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

export default router;
import express from "express";
import cors from "cors";
import helmet from "helmet";

import jobRoutes from "./modules/jobs/job.routes";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use("/api/jobs", jobRoutes);

app.get("/", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "Job Board API is running",
  });
});

export default app;
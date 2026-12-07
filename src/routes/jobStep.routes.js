import express from "express";

import JobStepController from "../controllers/jobStep.controller.js";

const router = express.Router();

router.get("/:jobId", JobStepController.getJobSteps);
router.put("/", JobStepController.updateJobstep);

export default router;

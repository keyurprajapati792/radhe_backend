import JobStep from "../models/jobStep.model.js";
import Job from "../models/job.model.js";

class JobStepService {
  async getJobSteps(jobId) {
    const steps = await JobStep.find({
      jobId,
    })
      .populate("processId")
      .sort({ sequence: 1 });

    return {
      success: true,
      data: steps,
    };
  }

  async updateJobstep(data) {
    const { steps } = data;

    if (!Array.isArray(steps) || steps.length === 0) {
      return { success: true, message: "Nothing to update" };
    }

    for (const step of steps) {
      const update = {};
      if (step.remarks !== undefined) update.remarks = step.remarks;
      if (step.status !== undefined) update.status = step.status;

      if (Object.keys(update).length === 0) continue;

      await JobStep.findByIdAndUpdate(step.jobStepId, { $set: update });
    }

    // update job status automatically
    const firstStep = await JobStep.findById(steps[0].jobStepId);
    if (firstStep) {
      const allSteps = await JobStep.find({ jobId: firstStep.jobId });
      const allCompleted = allSteps.every((s) => s.status === "completed");

      if (allCompleted) {
        await Job.findByIdAndUpdate(firstStep.jobId, { status: "completed" });
      }
    }

    return {
      success: true,
      message: "Job card updated successfully",
    };
  }
}

export default new JobStepService();

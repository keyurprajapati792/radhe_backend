import JobStepService from "../services/jobStep.service.js";

class JobStepController {
  async getJobSteps(req, res) {
    try {
      const response = await JobStepService.getJobSteps(req.params.jobId);

      return res.status(200).json(response);
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }

  async updateJobstep(req, res) {
    try {
      const response = await JobStepService.updateJobstep(req.body);

      return res.status(200).json(response);
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    }
  }
}

export default new JobStepController();

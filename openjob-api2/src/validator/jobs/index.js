const Joi = require("joi");

const JobPayloadSchema = Joi.object({
  company_id: Joi.string().required(),
  category_id: Joi.string().required(),
  title: Joi.string().required(),
  description: Joi.string().required(),
  job_type: Joi.string().optional(),
  experience_level: Joi.string().optional(),
  location_type: Joi.string().optional(),
  location_city: Joi.string().optional(),
  salary_min: Joi.number().optional(),
  salary_max: Joi.number().optional(),
  is_salary_visible: Joi.boolean().optional(),
  status: Joi.string().optional(),
}).unknown();

const validateJobPayload = (req, res, next) => {
  const { error } = JobPayloadSchema.validate(req.body);
  if (error)
    return res
      .status(400)
      .json({
        status: "failed",
        message: error.details[0].message.replace(/"/g, ""),
      });
  next();
};

module.exports = { validateJobPayload };

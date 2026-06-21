const Joi = require("joi");

const UserPayloadSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().optional(),
}).unknown();

const validateUserPayload = (req, res, next) => {
  const { error } = UserPayloadSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      status: "failed",
      message: error.details[0].message.replace(/"/g, ""),
    });
  }
  next();
};

module.exports = { validateUserPayload };

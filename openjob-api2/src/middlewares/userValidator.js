const Joi = require("joi");
const ClientError = require("../exceptions/ClientError");

const userPayloadSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid("user", "admin").optional(),
});

const validateUserPayload = (req, res, next) => {
  const { error } = userPayloadSchema.validate(req.body);
  if (error) {
    throw new ClientError(error.details[0].message);
  }
  next();
};

module.exports = { validateUserPayload };

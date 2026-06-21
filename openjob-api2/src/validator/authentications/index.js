const Joi = require("joi");

const LoginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const TokenSchema = Joi.object({
  refreshToken: Joi.string().required(),
});

const validateLoginPayload = (req, res, next) => {
  const { error } = LoginSchema.validate(req.body);
  if (error)
    return res.status(400).json({
      status: "failed",
      message: error.details[0].message.replace(/"/g, ""),
    });
  next();
};

const validateRefreshToken = (req, res, next) => {
  const { error } = TokenSchema.validate(req.body);
  if (error)
    return res.status(400).json({
      status: "failed",
      message: error.details[0].message.replace(/"/g, ""),
    });
  next();
};

module.exports = { validateLoginPayload, validateRefreshToken };

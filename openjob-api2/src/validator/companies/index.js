const Joi = require("joi");

const CompanyPayloadSchema = Joi.object({
  name: Joi.string().strict().required(),
  location: Joi.string().strict().required(),
  description: Joi.string().strict().optional().allow(""),
  logo: Joi.string().strict().optional().allow(""),
});

const validateCompanyPayload = (req, res, next) => {
  const { error } = CompanyPayloadSchema.validate(req.body, { convert: false });
  if (error) {
    return res.status(400).json({
      status: "failed",
      message: error.details[0].message.replace(/"/g, ""),
    });
  }
  next();
};

module.exports = { validateCompanyPayload };
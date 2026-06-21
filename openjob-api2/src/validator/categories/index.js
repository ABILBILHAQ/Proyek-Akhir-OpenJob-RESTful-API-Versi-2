const Joi = require("joi");

const CategoryPayloadSchema = Joi.object({
  name: Joi.string().required(),
});

const validateCategoryPayload = (req, res, next) => {
  const { error } = CategoryPayloadSchema.validate(req.body);
  if (error)
    return res
      .status(400)
      .json({
        status: "failed",
        message: error.details[0].message.replace(/"/g, ""),
      });
  next();
};

module.exports = { validateCategoryPayload };

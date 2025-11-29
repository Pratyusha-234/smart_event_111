import Joi from "joi";

export const registerSchema = Joi.object({
  body: Joi.object({
    firstName: Joi.string().max(80).required(),
    lastName: Joi.string().allow("", null),
    email: Joi.string().email().required(),
    phone: Joi.string().allow("", null),
    role: Joi.string()
      .valid("ADMIN", "ORGANIZER", "VENDOR", "GUEST")
      .required(),
    password: Joi.string().min(6).required(),
  }).required(),
  params: Joi.object().optional(),
  query: Joi.object().optional(),
});

export const loginSchema = Joi.object({
  body: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }).required(),
  params: Joi.object().optional(),
  query: Joi.object().optional(),
});

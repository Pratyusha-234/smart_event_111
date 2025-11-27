import Joi from 'joi';

export const eventSchema = Joi.object({
  body: Joi.object({
    name: Joi.string().max(150).required(),
    type: Joi.string().max(80).allow('', null),
    location: Joi.string().max(200).allow('', null),
    startDate: Joi.date().required(),
    endDate: Joi.date().allow(null),
    description: Joi.string().allow('', null),
    budget: Joi.number().precision(2).allow(null),
  }).required(),
});

export const eventUpdateSchema = Joi.object({
  body: Joi.object({
    name: Joi.string().max(150),
    type: Joi.string().max(80),
    location: Joi.string().max(200),
    start_date: Joi.date(),
    end_date: Joi.date(),
    description: Joi.string().allow(''),
    status: Joi.string().valid('PLANNED', 'ONGOING', 'COMPLETED', 'CANCELLED'),
    budget: Joi.number().precision(2),
  }).min(1),
});


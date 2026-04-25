import Joi from 'joi';

export const postCompaniesPayloadScheme = Joi.object({
  name: Joi.string().required().min(2).max(100),
  location: Joi.string().required(),
  description: Joi.string().required(),
});

export const putCompaniesPayloadScheme = Joi.object({
  name: Joi.string().min(2).max(100),
  location: Joi.string(),
  description: Joi.string(),
});

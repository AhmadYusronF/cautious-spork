/* eslint-disable camelcase */
import Joi from 'joi';

export const postJobsPayloadScheme = Joi.object({
  company_id: Joi.string().max(50).required(),
  category_id: Joi.string().max(50).required(),
  title: Joi.string().max(255).required(),
  description: Joi.string().required(),
  job_type: Joi.string().required(),
  experience_level: Joi.string().required(),
  location_type: Joi.string().required(),
  location_city: Joi.string().max(100),
  salary_min: Joi.number().integer().min(0),
  salary_max: Joi.number().integer().min(0),
  is_salary_visible: Joi.boolean(),
  status: Joi.string().required(),
});

export const putJobsPayloadScheme = Joi.object({
  title: Joi.string().max(255),
  description: Joi.string(),
  salary_max: Joi.number().integer().min(0),
});

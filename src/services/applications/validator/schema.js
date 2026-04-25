/* eslint-disable camelcase */
import Joi from 'joi';

export const postApplicationsPayloadScheme = Joi.object({
  user_id: Joi.required(),
  job_id: Joi.required(),
  status: Joi.string().required(),
});

export const putApplicationsPayloadScheme = Joi.object({
  status: Joi.string().required(),
});

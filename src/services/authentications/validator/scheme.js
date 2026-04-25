import Joi from 'joi';

export const postAuthenticationsPayloadScheme = Joi.object({
  email: Joi.string().required(),
  password: Joi.string().required(),
});

export const putAuthenticationsPayloadScheme = Joi.object({
  refreshToken: Joi.string().required(),
});

export const deleteAuthenticationPayloadScheme = Joi.object({
  refreshToken: Joi.string().required(),
});

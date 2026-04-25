import Joi from 'joi';

export const categoriesPayloadScheme = Joi.object({
  name: Joi.string().required(),
});

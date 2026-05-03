import Joi from 'joi';

export const favoritesValidator = {
  add: Joi.object({
    establishmentId: Joi.number().required()
  }),

  remove: Joi.object({
    establishmentId: Joi.number().required()
  })
};
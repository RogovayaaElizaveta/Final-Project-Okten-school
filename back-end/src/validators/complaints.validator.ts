import Joi from 'joi';

export const complaintsValidator = {
  create: Joi.object({
    targetType: Joi.string().valid(
      'ESTABLISHMENT','REVIEW','USER'
    ).required(),

    targetId: Joi.number().required(),

    text: Joi.string().required()
  }),

  moderate: Joi.object({
    complaintId: Joi.number().required(),

    status: Joi.string().valid(
      'NEW','REVIEWED','RESOLVED'
    ).required()
  })
};
import Joi from 'joi';

export const reviewValidator = {
  create: Joi.object({
    establishmentId: Joi.number().required(),
    rating: Joi.number().min(1).max(5).required(),
    comment: Joi.string().allow(''),
    bill: Joi.number().min(0).optional(),
    complaint: Joi.boolean().default(false)
  }),

  moderate: Joi.object({
    reviewId: Joi.number().required(),
    isApproved: Joi.boolean().required(),
    reason: Joi.string().allow('')
  })
};
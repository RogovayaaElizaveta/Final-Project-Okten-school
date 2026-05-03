import Joi from 'joi';

export const adminValidator = {
  moderateEstablishment: Joi.object({
    establishmentId: Joi.number().required(),
    status: Joi.string().valid('PENDING','APPROVED','REJECTED').required(),
    reason: Joi.string().allow('')
  }),

  moderateReview: Joi.object({
    reviewId: Joi.number().required(),
    isApproved: Joi.boolean().required(),
    reason: Joi.string().allow('')
  }),

  banUser: Joi.object({
    userId: Joi.number().required(),
    reason: Joi.string().allow('')
  }),

  statsQuery: Joi.object({
    from: Joi.date().optional(),
    to: Joi.date().optional()
  })
};
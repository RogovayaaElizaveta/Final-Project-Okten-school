import Joi from 'joi';

export const establishmentValidator = {
  create: Joi.object({
    name: Joi.string().required(),
    description: Joi.string().allow(''),
    address: Joi.string().required(),

    latitude: Joi.number().required(),
    longitude: Joi.number().required(),

    category: Joi.string().valid(
      'CAFE','BAR','CLUB','RESTAURANT','EVENT_HALL'
    ).required(),

    open_time: Joi.string().required(),
    close_time: Joi.string().required(),

    average_check: Joi.number().min(0).required(),

    tags: Joi.array().items(Joi.string()).default([]),

    phone: Joi.string().allow('').optional(),

    wifi: Joi.boolean().default(false),
    parking: Joi.boolean().default(false),
    live_music: Joi.boolean().default(false)
  }),

  update: Joi.object({
    name: Joi.string(),
    description: Joi.string().allow(''),
    address: Joi.string(),

    latitude: Joi.number(),
    longitude: Joi.number(),

    category: Joi.string().valid(
      'CAFE','BAR','CLUB','RESTAURANT','EVENT_HALL'
    ),

    open_time: Joi.string(),
    close_time: Joi.string(),

    average_check: Joi.number().min(0),

    tags: Joi.array().items(Joi.string()),

    phone: Joi.string().allow('').optional(),

    wifi: Joi.boolean(),
    parking: Joi.boolean(),
    live_music: Joi.boolean()
  }),

  moderate: Joi.object({
    establishmentId: Joi.number().required(),
    status: Joi.string().valid(
      'PENDING','APPROVED','REJECTED'
    ).required(),
    moderatedBy: Joi.number().required(),
    reason: Joi.string().allow('')
  })
};
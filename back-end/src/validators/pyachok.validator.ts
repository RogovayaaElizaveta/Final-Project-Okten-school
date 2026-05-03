import Joi from 'joi';

export const pyachokValidator = {

  create: Joi.object({
    establishmentId: Joi.number().required(),

    date: Joi.date().required(),
    time: Joi.string().required(),

    description: Joi.string().allow(''),

    gender: Joi.string().valid('MALE','FEMALE','ANY').default('ANY'),

    peopleCount: Joi.number().min(1).default(1),

    budget: Joi.number().min(0).allow(null),

    paymentType: Joi.string().valid('ME','SPLIT','OTHER').required()
  }),

  updateStatus: Joi.object({
    status: Joi.string()
      .valid('OPEN','MATCHED','CLOSED','CANCELLED')
      .required()
  })
};
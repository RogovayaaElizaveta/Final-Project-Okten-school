import Joi from 'joi';

export const newsValidator = {
  create: Joi.object({
    title: Joi.string().required(),
    content: Joi.string().required(),

    type: Joi.string().valid(
      'GENERAL','PROMO','EVENT'
    ).required(),

   establishment_id: Joi.number().allow(null),

    isPaid: Joi.boolean().default(false),

    // 🔥 optional monetization control
    paidUntil: Joi.date().allow(null)
  }).custom((value, helpers) => {
    if ((value.type === 'PROMO' || value.type === 'EVENT') && !value.isPaid) {
      return helpers.error('any.invalid');
    }
    return value;
  })
};
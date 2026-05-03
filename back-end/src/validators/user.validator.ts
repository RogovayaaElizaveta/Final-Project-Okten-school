import Joi from 'joi';

export const usersValidator = {
  updateProfile: Joi.object({
    name: Joi.string().min(2).max(50),
    phone: Joi.string().allow(''),
    avatar: Joi.string().allow(''),
    is18PlusConfirmed: Joi.boolean().default(false)
  }),

  changeRole: Joi.object({
    userId: Joi.number().required(),
    role: Joi.string().valid(
      'USER',
      'OWNER',
      'ADMIN',
      'SUPER_ADMIN',
      'CRITIC'
    ).required()
  }),

  banUser: Joi.object({
    userId: Joi.number().required(),
    reason: Joi.string().allow('')
  })
};
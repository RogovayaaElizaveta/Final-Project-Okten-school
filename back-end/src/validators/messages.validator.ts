import Joi from 'joi';

export const messagesValidator = {
  send: Joi.object({
    receiverId: Joi.number().required(),
    establishmentId: Joi.number().allow(null),

    message: Joi.string().required()
  })
};
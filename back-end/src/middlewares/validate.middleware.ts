import { Request, Response, NextFunction } from 'express';
import { Schema } from 'joi';

type Source = 'body' | 'query' | 'params';

export const validate =
  (schema: Schema, source: Source = 'body') =>
  (req: Request, res: Response, next: NextFunction) => {
    const data =
      source === 'query'
        ? req.query
        : source === 'params'
        ? req.params
        : req.body;

    const { error, value } = schema.validate(data, {
      abortEarly: false,
      stripUnknown: true
    });

    if (error) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: error.details.map((d) => ({
          field: d.path.join('.'),
          message: d.message.replace(/"/g, '')
        }))
      });
    }

    if (source === 'query') req.query = value;
    else if (source === 'params') req.params = value;
    else req.body = value;

    next();
  };
import jwt from 'jsonwebtoken';
import { config } from '../configs/env';

export const generateTokens = (payload: any) => {
  const accessToken = jwt.sign(payload, config.JWT_ACCESS_SECRET, {
    expiresIn: config.ACCESS_TOKEN_EXPIRES_IN
  });

  const refreshToken = jwt.sign(payload, config.JWT_REFRESH_SECRET, {
    expiresIn: config.REFRESH_TOKEN_EXPIRES_IN
  });

  return { accessToken, refreshToken };
};
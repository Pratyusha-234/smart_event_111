import jwt from 'jsonwebtoken';
import { failure } from '../utils/response.js';

export const authenticate = (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) {
    return failure(res, 'Unauthorized', 401);
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    return next();
  } catch (error) {
    return failure(res, 'Invalid token', 401);
  }
};


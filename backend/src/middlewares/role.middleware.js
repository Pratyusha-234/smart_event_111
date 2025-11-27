import { failure } from '../utils/response.js';

export const allowRoles = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return failure(res, 'Forbidden', 403);
  }
  return next();
};


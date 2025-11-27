import { registerUser, loginUser } from '../services/auth.service.js';
import { success } from '../utils/response.js';

export const register = async (req, res, next) => {
  try {
    const user = await registerUser(req.body);
    return success(res, user, 'User registered', 201);
  } catch (error) {
    return next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const result = await loginUser(req.body);
    return success(res, result, 'Login successful');
  } catch (error) {
    return next(error);
  }
};

export const logout = (req, res) =>
  success(res, {}, 'Logged out. Frontend should remove token.');


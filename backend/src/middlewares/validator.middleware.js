import { failure } from '../utils/response.js';

export const validate = (schema) => async (req, res, next) => {
  try {
    const value = await schema.validateAsync(
      {
        body: req.body,
        params: req.params,
        query: req.query,
      },
      { abortEarly: false }
    );
    req.validated = value;
    return next();
  } catch (error) {
    return failure(res, error.details?.map((d) => d.message).join(', '), 422);
  }
};


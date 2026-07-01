import { Request, Response, NextFunction } from 'express';
import { ZodSchema, ZodError } from 'zod';
import { AppError } from '../errors/AppError';

export const validateDto = (schema: ZodSchema) => {
  return async (req: Request, _res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errors = error.issues.map((e: any) => ({
          field: e.path.join('.'),
          message: e.message,
        }));
        // Generar un 400 Bad Request
        next(new AppError(400, 'Error de validación', true, errors));
      } else {
        next(error);
      }
    }
  };
};

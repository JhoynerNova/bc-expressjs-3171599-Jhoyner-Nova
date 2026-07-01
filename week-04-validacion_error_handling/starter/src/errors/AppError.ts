// ============================================
// ERRORS — AppError (clase de errores operacionales)
// Dominio: Administración de Edificios
// ============================================

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;
  public readonly details?: any[];

  constructor(statusCode: number, message: string, isOperational = true, details?: any[]) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.details = details;
    // Fix necesario en TypeScript + CommonJS al extender clases nativas
    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}

export function isAppError(err: unknown): err is AppError {
  return err instanceof AppError;
}

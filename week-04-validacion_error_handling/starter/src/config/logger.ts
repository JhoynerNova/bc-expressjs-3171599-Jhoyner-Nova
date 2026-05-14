// ============================================
// CONFIG — logger de Winston + stream para Morgan
// Dominio: Administración de Edificios
// ============================================
import { createLogger, format, transports } from 'winston';
import morgan from 'morgan';

const isDev = process.env['NODE_ENV'] !== 'production';

// Winston logger configurado por entorno
export const logger = createLogger({
  level: isDev ? 'http' : 'warn',
  format: format.combine(
    format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    isDev
      ? format.combine(
          format.colorize(),
          format.printf(({ timestamp, level, message }) => `${timestamp} [${level}]: ${message}`)
        )
      : format.json()
  ),
  transports: [
    new transports.Console(),
    // En producción: archivo de errores
    ...(!isDev
      ? [new transports.File({ filename: 'logs/error.log', level: 'error' })]
      : []),
  ],
});

// Stream de Morgan que redirige a logger.http()
const morganStream = { write: (message: string) => logger.http(message.trim()) };

// Middleware de Morgan con la stream de Winston
const morganFormat = isDev ? 'dev' : 'combined';
export const morganMiddleware = morgan(morganFormat, { stream: morganStream });

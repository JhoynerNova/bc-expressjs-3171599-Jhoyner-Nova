import app from './app';
import { logger } from './config/logger';

const PORT = process.env['PORT'] ? Number(process.env['PORT']) : 3000;

const server = app.listen(PORT, () => {
  logger.info(`🏢 Servidor Administración de Edificios corriendo en http://localhost:${PORT}`);
});

// Graceful shutdown
function gracefulShutdown(signal: string): void {
  logger.info(`${signal} recibido. Cerrando servidor...`);
  server.close(() => {
    logger.info('Servidor cerrado correctamente.');
    process.exit(0);
  });
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

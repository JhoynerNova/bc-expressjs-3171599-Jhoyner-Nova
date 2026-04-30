import { createApp } from './app.js';

const PORT = process.env.PORT ?? '3000';
const app = createApp();

// Graceful shutdown: cerrar limpiamente ante SIGTERM o SIGINT
const server = app.listen(Number(PORT), () => {
  console.log(`🏢 Servidor Administración de Edificios corriendo en http://localhost:${PORT}`);
});

function gracefulShutdown(signal: string): void {
  console.log(`\n${signal} recibido. Cerrando servidor...`);
  server.close(() => {
    console.log('Servidor cerrado correctamente.');
    process.exit(0);
  });
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

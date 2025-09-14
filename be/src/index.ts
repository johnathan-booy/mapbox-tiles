import fastify from 'fastify';
import healthRoutes from '@/routes/healthRoutes.js';

const server = fastify({ logger: true });

server.register(healthRoutes);

const start = async () => {
  try {
    server.listen({ port: process.env.PORT ? parseInt(process.env.PORT, 10) : 3000 });
    server.log.info('Server started successfully');
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();

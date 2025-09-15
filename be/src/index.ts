import fastify from 'fastify';

// Routes
import healthRoutes from '@/routes/healthRoutes.js';
import userRoutes from '@/routes/userRoutes.js';

const server = fastify({ logger: true });

server.register(healthRoutes);
server.register(userRoutes);

const start = async () => {
  try {
    await server.listen({
      port: process.env.PORT ? parseInt(process.env.PORT, 10) : 3000,
      host: '0.0.0.0',
    });
    server.log.info('Server started successfully');
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
};

start();

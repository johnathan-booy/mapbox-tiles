import fastify from 'fastify';
import fastifyCors from '@fastify/cors';

// Routes
import healthRoutes from '@/routes/healthRoutes.js';
import userRoutes from '@/routes/userRoutes.js';
import plantingSiteRoutes from './routes/plantingSiteRoutes.js';
import mapboxTileRoutes from './routes/mapboxTileRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';

const server = fastify({ logger: true });

// Add CORS
server.register(fastifyCors, {
  origin: '*',
});

// Global validation error handler
server.setErrorHandler((error, _request, reply) => {
  if (error.validation) {
    return reply.code(400).send({
      status: 'error',
      message: error.message,
    });
  }

  // For other errors, use default handler
  reply.send(error);
});

server.register(healthRoutes);
server.register(userRoutes);
server.register(plantingSiteRoutes);
server.register(mapboxTileRoutes);
server.register(categoryRoutes);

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

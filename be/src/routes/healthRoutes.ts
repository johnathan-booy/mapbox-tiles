import { testConnection } from '@/services/database.js';
import type { FastifyInstance, FastifyReply } from 'fastify';

export default async function healthRoutes(fastify: FastifyInstance) {
  fastify.get('/health', async (_request, reply: FastifyReply) => {
    const isDbConnected = await testConnection();

    if (!isDbConnected) {
      return reply.code(500).send({
        status: 'error',
        message: 'Database connection failed',
      });
    }

    return reply.code(200).send({
      status: 'ok',
      message: 'Service is healthy',
      timestamp: new Date().toISOString(),
    });
  });
}

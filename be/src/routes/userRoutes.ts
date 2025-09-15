import UserController from '@/controllers/userController.js';
import type { FastifyInstance } from 'fastify';

const createUserSchema = {
  body: {
    type: 'object',
    required: ['firstName', 'lastName', 'email'],
    properties: {
      firstName: { type: 'string', minLength: 1 },
      lastName: { type: 'string', minLength: 1 },
      email: { type: 'string', format: 'email' },
    },
  },
};

export default async function userRoutes(fastify: FastifyInstance) {
  fastify.post('/users', { schema: createUserSchema }, UserController.createUser);
}

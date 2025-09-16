import UserController from '@/controllers/userController.js';
import { CreateUserSchema } from '@/schemas/userSchema.js';
import type { FastifyTypeBox } from '@/types/fastify.js';
import type { TypeBoxTypeProvider } from '@fastify/type-provider-typebox';

export default async function userRoutes(fastify: FastifyTypeBox) {
  const server = fastify.withTypeProvider<TypeBoxTypeProvider>();

  server.post('/users', { schema: CreateUserSchema }, UserController.createUser);
}

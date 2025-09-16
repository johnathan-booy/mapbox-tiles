import CategoryController from '@/controllers/categoryController.js';

// Schemas
import { CreateCategorySchema } from '@/schemas/categorySchema.js';

// Types
import type { FastifyTypeBox } from '@/types/fastify.js';
import type { TypeBoxTypeProvider } from '@fastify/type-provider-typebox';

export default async function categoryRoutes(fastify: FastifyTypeBox) {
  const server = fastify.withTypeProvider<TypeBoxTypeProvider>();

  server.post('/categories', { schema: CreateCategorySchema }, CategoryController.createCategory);
}
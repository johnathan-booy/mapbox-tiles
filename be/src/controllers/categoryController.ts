import { UniqueConstraintError } from 'sequelize';

// Models
import { CategoryModel } from '@/models/categoryModel.js';

// Types
import type { CreateCategorySchema } from '@/schemas/categorySchema.js';
import type { FastifyReplyTypeBox, FastifyRequestTypeBox } from '@/types/fastify.js';

export default class CategoryController {
  static async createCategory(
    request: FastifyRequestTypeBox<typeof CreateCategorySchema>,
    reply: FastifyReplyTypeBox<typeof CreateCategorySchema>
  ) {
    try {
      const { name } = request.body;

      const category = await CategoryModel.create({ name });

      return reply.code(201).send({
        status: 'success',
        data: category,
      });
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        return reply.code(409).send({
          status: 'error',
          message: 'A category with this name already exists',
        });
      }

      return reply.code(500).send({
        status: 'error',
        message: 'Internal server error',
      });
    }
  }
}
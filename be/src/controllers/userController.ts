import { UserModel } from '@/models/userModel.js';
import { CreateUserSchema } from '@/schemas/userSchema.js';
import type { FastifyReplyTypeBox, FastifyRequestTypeBox } from '@/types/fastify.js';
import { UniqueConstraintError } from 'sequelize';

export default class UserController {
  static async createUser(
    request: FastifyRequestTypeBox<typeof CreateUserSchema>,
    reply: FastifyReplyTypeBox<typeof CreateUserSchema>
  ) {
    try {
      const { firstName, lastName, email } = request.body;

      const user = await UserModel.create({
        firstName,
        lastName,
        email,
      });

      return reply.code(201).send({
        status: 'success',
        data: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          createdAt: user.createdAt.toISOString(),
          updatedAt: user.updatedAt.toISOString(),
        },
      });
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        return reply.code(409).send({
          status: 'error',
          message: 'Email already exists',
        });
      }

      return reply.code(500).send({
        status: 'error',
        message: 'Internal server error',
      });
    }
  }
}

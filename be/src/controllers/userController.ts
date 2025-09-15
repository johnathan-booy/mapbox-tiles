import { UserModel } from '@/models/userModel.js';
import type { FastifyReply, FastifyRequest } from 'fastify';
import { UniqueConstraintError, ValidationError } from 'sequelize';

interface CreateUserBody {
  firstName: string;
  lastName: string;
  email: string;
}

export default class UserController {
  static async createUser(request: FastifyRequest<{ Body: CreateUserBody }>, reply: FastifyReply) {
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
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        },
      });
    } catch (error: unknown) {
      if (error instanceof UniqueConstraintError) {
        return reply.code(409).send({
          status: 'error',
          message: 'Email already exists',
        });
      }

      if (error instanceof ValidationError) {
        return reply.code(400).send({
          status: 'error',
          message: error.errors.map((e) => e.message).join(', '),
        });
      }

      return reply.code(500).send({
        status: 'error',
        message: 'Internal server error',
      });
    }
  }
}

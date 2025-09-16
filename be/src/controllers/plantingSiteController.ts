import { UniqueConstraintError } from 'sequelize';

// Models
import { PlantingSiteModel } from '@/models/plantingSiteModel.js';

// Types
import type { CreatePlantingSiteSchema } from '@/schemas/plantingSiteSchema.js';
import type { FastifyReplyTypeBox, FastifyRequestTypeBox } from '@/types/fastify.js';

export default class PlantingSiteController {
  static async createPlantingSite(
    request: FastifyRequestTypeBox<typeof CreatePlantingSiteSchema>,
    reply: FastifyReplyTypeBox<typeof CreatePlantingSiteSchema>
  ) {
    try {
      const { siteId } = request.body;

      const plantingSite = await PlantingSiteModel.create({ siteId });

      return reply.code(201).send({
        status: 'success',
        data: plantingSite,
      });
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        return reply.code(409).send({
          status: 'error',
          message: 'A planting site with this siteId already exists',
        });
      }

      return reply.code(500).send({
        status: 'error',
        message: 'Internal server error',
      });
    }
  }
}

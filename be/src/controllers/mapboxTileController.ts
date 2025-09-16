import { UniqueConstraintError } from 'sequelize';

// Models
import { MapboxTileModel } from '@/models/mapboxTileModel.js';

// Types
import type { CreateMapboxTileSchema } from '@/schemas/mapboxTileSchema.js';
import type { FastifyReplyTypeBox, FastifyRequestTypeBox } from '@/types/fastify.js';

export default class MapboxTileController {
  static async createMapboxTile(
    request: FastifyRequestTypeBox<typeof CreateMapboxTileSchema>,
    reply: FastifyReplyTypeBox<typeof CreateMapboxTileSchema>
  ) {
    try {
      const { plantingSiteId, tileId } = request.body;

      const tile = await MapboxTileModel.create({ plantingSiteId, tileId });

      return reply.code(201).send({
        status: 'success',
        data: tile,
      });
    } catch (error) {
      if (error instanceof UniqueConstraintError) {
        return reply.code(409).send({
          status: 'error',
          message: 'A mapbox tile with this tileId already exists',
        });
      }

      if (error instanceof Error && error.name === 'SequelizeForeignKeyConstraintError') {
        return reply.code(400).send({
          status: 'error',
          message: 'The provided plantingSiteId does not exist',
        });
      }

      return reply.code(500).send({
        status: 'error',
        message: 'Internal server error',
      });
    }
  }
}

import { UniqueConstraintError } from 'sequelize';

// Models
import { MapboxTileModel } from '@/models/mapboxTileModel.js';
import { TileCategoryModel } from '@/models/tileCategoryModel.js';
import { CategoryModel } from '@/models/categoryModel.js';

// Types
import type { CreateMapboxTileSchema } from '@/schemas/mapboxTileSchema.js';
import type { FastifyReplyTypeBox, FastifyRequestTypeBox } from '@/types/fastify.js';

export default class MapboxTileController {
  static async createMapboxTile(
    request: FastifyRequestTypeBox<typeof CreateMapboxTileSchema>,
    reply: FastifyReplyTypeBox<typeof CreateMapboxTileSchema>
  ) {
    try {
      const { plantingSiteId, tileId, categoryId } = request.body;

      const tile = await MapboxTileModel.create({ plantingSiteId, tileId });

      await TileCategoryModel.create({ 
        mapboxTileId: tile.id, 
        categoryId 
      });

      const category = await CategoryModel.findByPk(categoryId);

      const responseData = {
        id: tile.id,
        plantingSiteId: tile.plantingSiteId,
        tileId: tile.tileId,
        categoryId: categoryId,
        categoryName: category!.name,
        createdAt: tile.createdAt,
        updatedAt: tile.updatedAt,
      };

      return reply.code(201).send({
        status: 'success',
        data: responseData,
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
          message: 'The provided plantingSiteId or categoryId does not exist',
        });
      }

      return reply.code(500).send({
        status: 'error',
        message: 'Internal server error',
      });
    }
  }
}

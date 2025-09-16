import { UniqueConstraintError } from 'sequelize';
import { sequelize } from '@/config/database.js';

// Models
import { CategoryModel } from '@/models/categoryModel.js';
import { MapboxTileModel } from '@/models/mapboxTileModel.js';
import { TileCategoryModel } from '@/models/tileCategoryModel.js';

// Types
import type { CreateMapboxTileSchema, GetMapboxTilesSchema } from '@/schemas/mapboxTileSchema.js';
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
        categoryId,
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

  static async getMapboxTiles(
    request: FastifyRequestTypeBox<typeof GetMapboxTilesSchema>,
    reply: FastifyReplyTypeBox<typeof GetMapboxTilesSchema>
  ) {
    try {
      const { categoryId, tileId, siteId } = request.query;

      // Build SQL query with JOINs
      const whereConditions = [];
      const queryParams = [];

      if (tileId) {
        whereConditions.push('mt.tileId = ?');
        queryParams.push(tileId);
      }
      if (siteId) {
        whereConditions.push('mt.plantingSiteId = ?');
        queryParams.push(siteId);
      }
      if (categoryId) {
        whereConditions.push('tc.categoryId = ?');
        queryParams.push(categoryId);
      }

      const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(' AND ')}` : '';

      const query = `
        SELECT 
          mt.id,
          mt.plantingSiteId,
          mt.tileId,
          tc.categoryId,
          c.name as categoryName,
          mt.createdAt,
          mt.updatedAt
        FROM mapboxTiles mt
        INNER JOIN tileCategories tc ON mt.id = tc.mapboxTileId
        INNER JOIN categories c ON tc.categoryId = c.id
        ${whereClause}
        ORDER BY mt.id DESC
      `;

      const [results] = await sequelize.query(query, {
        replacements: queryParams,
      });

      return reply.code(200).send({
        status: 'success',
        data: results,
      });
    } catch (error) {
      console.error('Error fetching mapbox tiles:', error);
      return reply.code(500).send({
        status: 'error',
        message: 'Internal server error',
      });
    }
  }
}

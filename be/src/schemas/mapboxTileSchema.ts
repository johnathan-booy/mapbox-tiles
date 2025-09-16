import { Type } from '@sinclair/typebox';
import { SuccessResponse, ErrorSchema, ListResponse } from './commonSchema.js';

const MapboxTileData = Type.Object({
  id: Type.Number(),
  plantingSiteId: Type.Number(),
  tileId: Type.String(),
  categoryId: Type.Number(),
  categoryName: Type.String(),
  createdAt: Type.String({ format: 'date-time' }),
  updatedAt: Type.String({ format: 'date-time' }),
});

export const CreateMapboxTileSchema = {
  body: Type.Object({
    plantingSiteId: Type.Number(),
    tileId: Type.String(),
    categoryId: Type.Number(),
  }),
  response: {
    201: SuccessResponse(MapboxTileData),
    400: ErrorSchema,
    409: ErrorSchema,
    500: ErrorSchema,
  },
};

export const GetMapboxTilesSchema = {
  querystring: Type.Object({
    categoryId: Type.Optional(Type.Number()),
    tileId: Type.Optional(Type.String()),
    siteId: Type.Optional(Type.Number()),
  }),
  response: {
    200: ListResponse(MapboxTileData),
    400: ErrorSchema,
    500: ErrorSchema,
  },
};

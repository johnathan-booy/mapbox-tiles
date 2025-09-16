import { Type } from '@sinclair/typebox';
import { SuccessResponse, ErrorSchema } from './commonSchema.js';

const MapboxTileData = Type.Object({
  id: Type.Number(),
  plantingSiteId: Type.Number(),
  tileId: Type.String(),
  createdAt: Type.String({ format: 'date-time' }),
  updatedAt: Type.String({ format: 'date-time' }),
});

export const CreateMapboxTileSchema = {
  body: Type.Object({
    plantingSiteId: Type.Number(),
    tileId: Type.String(),
  }),
  response: {
    201: SuccessResponse(MapboxTileData),
    400: ErrorSchema,
    409: ErrorSchema,
    500: ErrorSchema,
  },
};

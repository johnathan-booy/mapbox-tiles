import { Type } from '@sinclair/typebox';
import { SuccessResponse, ErrorSchema } from './commonSchema.js';

const PlantingSiteData = Type.Object({
  id: Type.Number(),
  siteId: Type.Number(),
  createdAt: Type.String({ format: 'date-time' }),
  updatedAt: Type.String({ format: 'date-time' }),
});

export const CreatePlantingSiteSchema = {
  body: Type.Object({
    siteId: Type.Number(),
  }),
  response: {
    201: SuccessResponse(PlantingSiteData),
    400: ErrorSchema,
    409: ErrorSchema,
    500: ErrorSchema,
  },
};

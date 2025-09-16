import { Type } from '@sinclair/typebox';
import { SuccessResponse, ErrorSchema } from './commonSchema.js';

const CategoryData = Type.Object({
  id: Type.Number(),
  name: Type.String(),
  createdAt: Type.String({ format: 'date-time' }),
  updatedAt: Type.String({ format: 'date-time' }),
});

export const CreateCategorySchema = {
  body: Type.Object({
    name: Type.String(),
  }),
  response: {
    201: SuccessResponse(CategoryData),
    400: ErrorSchema,
    409: ErrorSchema,
    500: ErrorSchema,
  },
};
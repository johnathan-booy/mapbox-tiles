import { Type } from '@sinclair/typebox';
import { SuccessResponse, ErrorSchema } from './commonSchema.js';

// User data schema
const UserData = Type.Object({
  id: Type.Number(),
  firstName: Type.String(),
  lastName: Type.String(),
  email: Type.String(),
  createdAt: Type.String({ format: 'date-time' }),
  updatedAt: Type.String({ format: 'date-time' }),
});

export const CreateUserSchema = {
  body: Type.Object({
    firstName: Type.String({ minLength: 1 }),
    lastName: Type.String({ minLength: 1 }),
    email: Type.String({ format: 'email' }),
  }),
  response: {
    201: SuccessResponse(UserData),
    400: ErrorSchema,
    409: ErrorSchema,
    500: ErrorSchema,
  },
};

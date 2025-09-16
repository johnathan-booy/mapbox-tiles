import { Type, type TSchema } from '@sinclair/typebox';

export const ErrorSchema = Type.Object({
  status: Type.Literal('error'),
  message: Type.String(),
});

// Success response wrapper with proper typing
export const SuccessResponse = <T extends TSchema>(data: T) =>
  Type.Object({
    status: Type.Literal('success'),
    data,
  });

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

// Simple list response wrapper
export const ListResponse = <T extends TSchema>(data: T) =>
  Type.Object({
    status: Type.Literal('success'),
    data: Type.Array(data),
  });

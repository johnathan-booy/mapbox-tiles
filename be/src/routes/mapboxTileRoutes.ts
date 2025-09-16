import MapboxTileController from '@/controllers/mapboxTileController.js';

// Schemas
import { CreateMapboxTileSchema } from '@/schemas/mapboxTileSchema.js';

// Types
import type { FastifyTypeBox } from '@/types/fastify.js';
import type { TypeBoxTypeProvider } from '@fastify/type-provider-typebox';

export default async function mapboxTileRoutes(fastify: FastifyTypeBox) {
  const server = fastify.withTypeProvider<TypeBoxTypeProvider>();

  server.post('/mapbox-tiles', { schema: CreateMapboxTileSchema }, MapboxTileController.createMapboxTile);
}

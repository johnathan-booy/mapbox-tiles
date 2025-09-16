import PlantingSiteController from '@/controllers/plantingSiteController.js';

// Schemas
import { CreatePlantingSiteSchema } from '@/schemas/plantingSiteSchema.js';

// Types
import type { FastifyTypeBox } from '@/types/fastify.js';
import type { TypeBoxTypeProvider } from '@fastify/type-provider-typebox';

export default async function plantingSiteRoutes(fastify: FastifyTypeBox) {
  const server = fastify.withTypeProvider<TypeBoxTypeProvider>();

  server.post('/planting-sites', { schema: CreatePlantingSiteSchema }, PlantingSiteController.createPlantingSite);
}

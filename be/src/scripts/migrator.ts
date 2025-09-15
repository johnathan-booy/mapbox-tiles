import { Umzug, SequelizeStorage } from 'umzug';
import { sequelize } from '../config/database.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const migrator = new Umzug({
  migrations: {
    glob: path.join(__dirname, '../db/migrations/*.ts'),
  },
  context: sequelize.getQueryInterface(),
  storage: new SequelizeStorage({ sequelize }),
  logger: console,
});

const cmd = process.argv[2];
if (cmd === 'up') await migrator.up();
else if (cmd === 'down') await migrator.down();
else if (cmd === 'pending') console.log(await migrator.pending());
else if (cmd === 'executed') console.log(await migrator.executed());
else console.log('Usage: tsx src/scripts/migrator.ts [up|down|pending|executed]');

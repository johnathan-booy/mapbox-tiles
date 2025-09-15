import { Sequelize } from 'sequelize';

const sequelize = new Sequelize({
  dialect: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  username: process.env.DB_USER || 'veritree',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'veritree_dev',
  logging: false,
});

export async function connectToDatabase(): Promise<void> {
  try {
    await sequelize.authenticate();
    console.log('Connected to MySQL database via Sequelize');
  } catch (error) {
    console.error('Error connecting to MySQL database:', error);
    throw error;
  }
}

export async function testConnection(): Promise<boolean> {
  try {
    await sequelize.authenticate();
    return true;
  } catch (error) {
    console.error('Database connection test failed:', error);
    return false;
  }
}

export { sequelize };

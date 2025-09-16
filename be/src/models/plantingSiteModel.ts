import { sequelize } from '@/config/database.js';
import { DataTypes, Model, type InferAttributes, type InferCreationAttributes } from 'sequelize';

class PlantingSiteModel extends Model<
  InferAttributes<PlantingSiteModel>,
  InferCreationAttributes<PlantingSiteModel, { omit: 'id' | 'createdAt' | 'updatedAt' }>
> {
  declare id: number;
  declare siteId: number;
  declare createdAt: string;
  declare updatedAt: string;
}

PlantingSiteModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    siteId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
    },
    createdAt: DataTypes.NOW,
    updatedAt: DataTypes.NOW,
  },
  {
    sequelize,
    tableName: 'plantingSites',
  }
);

export { PlantingSiteModel };

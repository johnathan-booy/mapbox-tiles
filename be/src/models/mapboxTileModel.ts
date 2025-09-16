import { sequelize } from '@/config/database.js';
import { DataTypes, Model, type InferAttributes, type InferCreationAttributes } from 'sequelize';

class MapboxTileModel extends Model<
  InferAttributes<MapboxTileModel>,
  InferCreationAttributes<MapboxTileModel, { omit: 'id' | 'createdAt' | 'updatedAt' }>
> {
  declare id: number;
  declare plantingSiteId: number;
  declare tileId: string;
  declare createdAt: string;
  declare updatedAt: string;
}

MapboxTileModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    plantingSiteId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'plantingSites',
        key: 'siteId',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    tileId: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    createdAt: DataTypes.NOW,
    updatedAt: DataTypes.NOW,
  },
  {
    sequelize,
    tableName: 'mapboxTiles',
  }
);

export { MapboxTileModel };

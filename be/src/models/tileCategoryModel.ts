import { sequelize } from '@/config/database.js';
import { DataTypes, Model, type InferAttributes, type InferCreationAttributes } from 'sequelize';

class TileCategoryModel extends Model<
  InferAttributes<TileCategoryModel>,
  InferCreationAttributes<TileCategoryModel, { omit: 'id' | 'createdAt' | 'updatedAt' }>
> {
  declare id: number;
  declare mapboxTileId: number;
  declare categoryId: number;
  declare createdAt: string;
  declare updatedAt: string;
}

TileCategoryModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    mapboxTileId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'mapboxTiles',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'categories',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    createdAt: DataTypes.NOW,
    updatedAt: DataTypes.NOW,
  },
  {
    sequelize,
    tableName: 'tileCategories',
    indexes: [
      {
        unique: true,
        fields: ['mapboxTileId', 'categoryId'],
        name: 'unique_tile_category',
      },
    ],
  }
);

export { TileCategoryModel };

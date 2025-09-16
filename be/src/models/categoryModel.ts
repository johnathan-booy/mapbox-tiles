import { sequelize } from '@/config/database.js';
import { DataTypes, Model, type InferAttributes, type InferCreationAttributes } from 'sequelize';

class CategoryModel extends Model<
  InferAttributes<CategoryModel>,
  InferCreationAttributes<CategoryModel, { omit: 'id' | 'createdAt' | 'updatedAt' }>
> {
  declare id: number;
  declare name: string;
  declare createdAt: string;
  declare updatedAt: string;
}

CategoryModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    createdAt: DataTypes.NOW,
    updatedAt: DataTypes.NOW,
  },
  {
    sequelize,
    tableName: 'categories',
  }
);

export { CategoryModel };

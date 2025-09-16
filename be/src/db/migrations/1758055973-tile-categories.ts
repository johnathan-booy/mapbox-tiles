import { DataTypes, QueryInterface } from 'sequelize';
import type { MigrationFn } from 'umzug';

export const up: MigrationFn<QueryInterface> = async ({ context: query }) => {
  await query.createTable('tileCategories', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    // Foreign key reference to the mapboxTiles table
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

    // Foreign key reference to the categories table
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

    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  });

  // Add unique constraint to prevent duplicate associations
  await query.addIndex('tileCategories', ['mapboxTileId', 'categoryId'], {
    unique: true,
    name: 'unique_tile_category',
  });
};

export const down: MigrationFn<QueryInterface> = async ({ context: query }) => {
  await query.dropTable('tileCategories');
};
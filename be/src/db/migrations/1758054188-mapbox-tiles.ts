import { DataTypes, QueryInterface } from 'sequelize';
import type { MigrationFn } from 'umzug';

export const up: MigrationFn<QueryInterface> = async ({ context: query }) => {
  await query.createTable('mapboxTiles', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    // Foreign key reference to the plantingSites table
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

    // External alphanumeric id
    tileId: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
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
};

export const down: MigrationFn<QueryInterface> = async ({ context: query }) => {
  await query.dropTable('mapboxTiles');
};

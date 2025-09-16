<template>
  <div class="tile-list">
    <h1>Mapbox Tiles</h1>
    
    <form @submit.prevent="createTile" class="tile-form">
      <h2>Add New Tile</h2>
      <div class="form-group">
        <label for="tileId">Tile ID:</label>
        <input 
          id="tileId" 
          v-model="newTile.tileId" 
          type="text" 
          required 
          placeholder="Enter tile ID"
        />
      </div>
      <div class="form-group">
        <label for="plantingSiteId">Planting Site ID:</label>
        <input 
          id="plantingSiteId" 
          v-model.number="newTile.plantingSiteId" 
          type="number" 
          required 
          placeholder="Enter site ID"
        />
      </div>
      <div class="form-group">
        <label for="categoryId">Category ID:</label>
        <input 
          id="categoryId" 
          v-model.number="newTile.categoryId" 
          type="number" 
          required 
          placeholder="Enter category ID"
        />
      </div>
      <button type="submit" :disabled="submitting">
        {{ submitting ? 'Creating...' : 'Create Tile' }}
      </button>
    </form>
    <div
      v-if="loading"
      class="loading"
    >
      Loading tiles...
    </div>
    <div
      v-else-if="error"
      class="error"
    >
      {{ error }}
    </div>
    <div
      v-else-if="tiles.length === 0"
      class="empty"
    >
      No tiles found
    </div>
    <ul
      v-else
      class="tiles"
    >
      <li
        v-for="tile in tiles"
        :key="tile.id"
        class="tile-item"
      >
        <div class="tile-info">
          <span class="tile-id">Tile ID: {{ tile.tileId }}</span>
          <span class="category">Category: {{ tile.categoryName }}</span>
          <span class="site">Site: {{ tile.plantingSiteId }}</span>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { api, type MapboxTile, type CreateMapboxTileRequest } from '../services/api';

const tiles = ref<MapboxTile[]>([]);
const loading = ref(true);
const error = ref('');
const submitting = ref(false);

const newTile = ref<CreateMapboxTileRequest>({
  tileId: '',
  plantingSiteId: 0,
  categoryId: 0,
});

const fetchTiles = async () => {
  try {
    loading.value = true;
    tiles.value = await api.getMapboxTiles();
  } catch (err) {
    error.value = 'Failed to fetch tiles';
    console.error('Error fetching tiles:', err);
  } finally {
    loading.value = false;
  }
};

const createTile = async () => {
  try {
    submitting.value = true;
    const createdTile = await api.createMapboxTile(newTile.value);
    tiles.value.push(createdTile);
    newTile.value = { tileId: '', plantingSiteId: 0, categoryId: 0 };
  } catch (err) {
    console.error('Error creating tile:', err);
    alert('Failed to create tile');
  } finally {
    submitting.value = false;
  }
};

onMounted(() => {
  fetchTiles();
});
</script>

<style scoped>
.tile-list {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}

.tile-form {
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 30px;
}

.tile-form h2 {
  margin: 0 0 15px 0;
  color: #2c3e50;
  font-size: 18px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 600;
  color: #495057;
}

.form-group input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ced4da;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
}

.form-group input:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
}

.tile-form button {
  background: #007bff;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
}

.tile-form button:hover:not(:disabled) {
  background: #0056b3;
}

.tile-form button:disabled {
  background: #6c757d;
  cursor: not-allowed;
}

.loading,
.error,
.empty {
  text-align: center;
  padding: 20px;
  font-size: 16px;
}

.error {
  color: #e74c3c;
}

.tiles {
  list-style: none;
  padding: 0;
}

.tile-item {
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  margin-bottom: 10px;
  padding: 15px;
  transition: box-shadow 0.2s;
}

.tile-item:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.tile-info {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.tile-id {
  font-weight: bold;
  color: #2c3e50;
}

.category,
.site {
  color: #6c757d;
  font-size: 14px;
}
</style>

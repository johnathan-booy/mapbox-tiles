<template>
  <div class="tile-list">
    <h1>Mapbox Tiles</h1>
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
import { api, type MapboxTile } from '../services/api';

const tiles = ref<MapboxTile[]>([]);
const loading = ref(true);
const error = ref('');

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

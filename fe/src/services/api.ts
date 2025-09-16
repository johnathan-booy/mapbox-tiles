const API_BASE_URL = 'http://localhost:3000';

export interface MapboxTile {
  id: number;
  plantingSiteId: number;
  tileId: string;
  categoryId: number;
  categoryName: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  status: string;
  data: T;
}

export const api = {
  async getMapboxTiles(): Promise<MapboxTile[]> {
    const response = await fetch(`${API_BASE_URL}/mapbox-tiles`);
    const result: ApiResponse<MapboxTile[]> = await response.json();
    return result.data;
  },
};

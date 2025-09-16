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

export interface CreateMapboxTileRequest {
  plantingSiteId: number;
  tileId: string;
  categoryId: number;
}

export const api = {
  async getMapboxTiles(): Promise<MapboxTile[]> {
    const response = await fetch(`${API_BASE_URL}/mapbox-tiles`);
    const result: ApiResponse<MapboxTile[]> = await response.json();
    return result.data;
  },

  async createMapboxTile(data: CreateMapboxTileRequest): Promise<MapboxTile> {
    const response = await fetch(`${API_BASE_URL}/mapbox-tiles`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    const result: ApiResponse<MapboxTile> = await response.json();
    return result.data;
  },
};

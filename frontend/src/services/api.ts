import { Property, CreatePropertyDTO, UpdatePropertyDTO, PropertyFilters, ApiResponse } from '@/types/property';

const API_BASE = '/api';

class PropertyAPI {
  async getAll(filters?: PropertyFilters): Promise<Property[]> {
    const params = new URLSearchParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== '') {
          params.append(key, String(value));
        }
      });
    }

    const url = `${API_BASE}/properties${params.toString() ? `?${params.toString()}` : ''}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('Failed to fetch properties');
    }

    const result: ApiResponse<Property[]> = await response.json();
    return result.data || [];
  }

  async getById(id: string): Promise<Property> {
    const response = await fetch(`${API_BASE}/properties/${id}`);
    
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Property not found');
      }
      throw new Error('Failed to fetch property');
    }

    const result: ApiResponse<Property> = await response.json();
    if (!result.data) {
      throw new Error('Property not found');
    }
    return result.data;
  }

  async create(data: CreatePropertyDTO): Promise<Property> {
    const response = await fetch(`${API_BASE}/properties`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      const error: ApiResponse<never> = await response.json();
      throw new Error(error.error || 'Failed to create property');
    }

    const result: ApiResponse<Property> = await response.json();
    if (!result.data) {
      throw new Error('Failed to create property');
    }
    return result.data;
  }

  async update(id: string, data: UpdatePropertyDTO): Promise<Property> {
    const response = await fetch(`${API_BASE}/properties/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      const error: ApiResponse<never> = await response.json();
      throw new Error(error.error || 'Failed to update property');
    }

    const result: ApiResponse<Property> = await response.json();
    if (!result.data) {
      throw new Error('Failed to update property');
    }
    return result.data;
  }

  async delete(id: string): Promise<void> {
    const response = await fetch(`${API_BASE}/properties/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      throw new Error('Failed to delete property');
    }
  }
}

export const propertyAPI = new PropertyAPI();

import { propertyModel } from '../models/property.model.js';
import { CreatePropertyDTO, UpdatePropertyDTO, Property } from '../types/property.types.js';

export class PropertyService {
  async getAllProperties(filters?: {
    type?: 'sale' | 'rent';
    city?: string;
    minPrice?: number;
    maxPrice?: number;
    minSurface?: number;
    maxSurface?: number;
  }): Promise<Property[]> {
    if (filters && Object.keys(filters).length > 0) {
      return await propertyModel.filter(filters);
    }
    return await propertyModel.findAll();
  }

  async getPropertyById(id: string): Promise<Property | null> {
    const property = await propertyModel.findById(id);
    return property || null;
  }

  async createProperty(data: CreatePropertyDTO): Promise<Property> {
    return await propertyModel.create(data);
  }

  async updateProperty(id: string, data: UpdatePropertyDTO): Promise<Property | null> {
    const property = await propertyModel.update(id, data);
    return property || null;
  }

  async deleteProperty(id: string): Promise<boolean> {
    return await propertyModel.delete(id);
  }
}

export const propertyService = new PropertyService();

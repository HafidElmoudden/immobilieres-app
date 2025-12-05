export interface Property {
  id: string;
  title: string;
  city: string;
  price: number;
  surface: number;
  type: 'sale' | 'rent';
  description: string;
  bedrooms: number;
  bathrooms: number;
  address: string;
  createdAt: string;
  updatedAt: string;
}

export type CreatePropertyDTO = Omit<Property, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdatePropertyDTO = Partial<CreatePropertyDTO>;

export interface PropertyFilters {
  type?: 'sale' | 'rent';
  city?: string;
  minPrice?: number;
  maxPrice?: number;
  minSurface?: number;
  maxSurface?: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  count?: number;
  error?: string;
  message?: string;
  details?: any;
}

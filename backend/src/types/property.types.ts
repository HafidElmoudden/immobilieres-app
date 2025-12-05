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
  createdAt: Date;
  updatedAt: Date;
}

export type CreatePropertyDTO = Omit<Property, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdatePropertyDTO = Partial<CreatePropertyDTO>;

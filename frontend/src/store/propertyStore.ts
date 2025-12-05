import { create } from 'zustand';
import { Property, PropertyFilters } from '@/types/property';
import { propertyAPI } from '@/services/api';

interface PropertyStore {
  properties: Property[];
  currentProperty: Property | null;
  filters: PropertyFilters;
  loading: boolean;
  error: string | null;
  
  fetchProperties: () => Promise<void>;
  fetchPropertyById: (id: string) => Promise<void>;
  createProperty: (data: Omit<Property, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Property>;
  updateProperty: (id: string, data: Partial<Omit<Property, 'id' | 'createdAt' | 'updatedAt'>>) => Promise<Property>;
  deleteProperty: (id: string) => Promise<void>;
  setFilters: (filters: PropertyFilters) => void;
  clearError: () => void;
}

export const usePropertyStore = create<PropertyStore>((set, get) => ({
  properties: [],
  currentProperty: null,
  filters: {},
  loading: false,
  error: null,

  fetchProperties: async () => {
    set({ loading: true, error: null });
    try {
      const properties = await propertyAPI.getAll(get().filters);
      set({ properties, loading: false });
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },

  fetchPropertyById: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const property = await propertyAPI.getById(id);
      set({ currentProperty: property, loading: false });
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
    }
  },

  createProperty: async (data) => {
    set({ loading: true, error: null });
    try {
      const property = await propertyAPI.create(data);
      set((state) => ({
        properties: [...state.properties, property],
        loading: false
      }));
      return property;
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
      throw error;
    }
  },

  updateProperty: async (id, data) => {
    set({ loading: true, error: null });
    try {
      const property = await propertyAPI.update(id, data);
      set((state) => ({
        properties: state.properties.map((p) => p.id === id ? property : p),
        currentProperty: state.currentProperty?.id === id ? property : state.currentProperty,
        loading: false
      }));
      return property;
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
      throw error;
    }
  },

  deleteProperty: async (id) => {
    set({ loading: true, error: null });
    try {
      await propertyAPI.delete(id);
      set((state) => ({
        properties: state.properties.filter((p) => p.id !== id),
        loading: false
      }));
    } catch (error) {
      set({ error: (error as Error).message, loading: false });
      throw error;
    }
  },

  setFilters: (filters) => {
    set({ filters });
    get().fetchProperties();
  },

  clearError: () => set({ error: null })
}));

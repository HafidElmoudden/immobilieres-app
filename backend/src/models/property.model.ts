import { Property, CreatePropertyDTO, UpdatePropertyDTO } from '../types/property.types.js';
import { randomUUID } from 'node:crypto';
import { promises as fs } from 'node:fs';
import { join } from 'node:path';

class PropertyModel {
  private readonly dbPath: string;
  private properties: Property[] = [];

  constructor() {
    this.dbPath = join(process.cwd(), 'data', 'properties.json');
    this.initializeDatabase();
  }

  private async initializeDatabase(): Promise<void> {
    try {
      // Create data directory if it doesn't exist
      await fs.mkdir(join(process.cwd(), 'data'), { recursive: true });
      
      // Try to read existing data
      const data = await fs.readFile(this.dbPath, 'utf8');
      this.properties = JSON.parse(data, (key, value) => {
        // Convert date strings back to Date objects
        if (key === 'createdAt' || key === 'updatedAt') {
          return new Date(value);
        }
        return value;
      });
    } catch (error) {
      // If file doesn't exist, initialize with sample data
      console.log('Initializing database with sample data...');
      this.properties = [
        {
          id: randomUUID(),
          title: 'Appartement moderne avec vue panoramique',
          city: 'Paris',
          price: 850000,
          surface: 95,
          type: 'sale',
          description: 'Magnifique appartement situé au cœur de Paris avec une vue imprenable sur la Tour Eiffel. Entièrement rénové avec des finitions haut de gamme.',
          bedrooms: 3,
          bathrooms: 2,
          address: '15 Avenue Montaigne, 75008',
          createdAt: new Date('2024-01-15'),
          updatedAt: new Date('2024-01-15')
        },
        {
          id: randomUUID(),
          title: 'Villa contemporaine avec piscine',
          city: 'Nice',
          price: 1250000,
          surface: 180,
          type: 'sale',
          description: 'Villa d\'exception dans un quartier résidentiel calme. Piscine chauffée, jardin paysager et vue mer époustouflante.',
          bedrooms: 4,
          bathrooms: 3,
          address: '42 Boulevard des Baumettes, 06000',
          createdAt: new Date('2024-02-10'),
          updatedAt: new Date('2024-02-10')
        },
        {
          id: randomUUID(),
          title: 'Studio lumineux centre-ville',
          city: 'Lyon',
          price: 1200,
          surface: 28,
          type: 'rent',
          description: 'Studio parfaitement agencé dans un immeuble de standing. Idéal pour étudiant ou jeune actif. Proche de tous commerces.',
          bedrooms: 1,
          bathrooms: 1,
          address: '8 Rue de la République, 69002',
          createdAt: new Date('2024-03-05'),
          updatedAt: new Date('2024-03-05')
        },
        {
          id: randomUUID(),
          title: 'Loft industriel rénové',
          city: 'Marseille',
          price: 2500,
          surface: 120,
          type: 'rent',
          description: 'Loft atypique avec hauteur sous plafond exceptionnelle. Espaces ouverts, poutres apparentes et verrière artistique.',
          bedrooms: 2,
          bathrooms: 2,
          address: '25 Cours Julien, 13006',
          createdAt: new Date('2024-03-12'),
          updatedAt: new Date('2024-03-12')
        },
        {
          id: randomUUID(),
          title: 'Maison bourgeoise avec jardin',
          city: 'Bordeaux',
          price: 975000,
          surface: 220,
          type: 'sale',
          description: 'Demeure de caractère alliant charme de l\'ancien et confort moderne. Jardin arboré de 500m² avec terrasse.',
          bedrooms: 5,
          bathrooms: 3,
          address: '12 Cours de Verdun, 33000',
          createdAt: new Date('2024-02-20'),
          updatedAt: new Date('2024-02-20')
        },
        {
          id: randomUUID(),
          title: 'Appartement neuf avec terrasse',
          city: 'Toulouse',
          price: 1800,
          surface: 75,
          type: 'rent',
          description: 'Dans résidence sécurisée récente. Grande terrasse plein sud, parking souterrain inclus. Prestations premium.',
          bedrooms: 2,
          bathrooms: 1,
          address: '30 Allées Jean Jaurès, 31000',
          createdAt: new Date('2024-03-18'),
          updatedAt: new Date('2024-03-18')
        }
      ];
      
      // Save initial data to file
      await this.saveToFile();
    }
  }

  private async saveToFile(): Promise<void> {
    try {
      const data = JSON.stringify(this.properties, null, 2);
      await fs.writeFile(this.dbPath, data, 'utf8');
    } catch (error) {
      console.error('Error saving to database file:', error);
      throw new Error('Failed to save data to database');
    }
  }

  async findAll(): Promise<Property[]> {
    await this.loadFromFile();
    return this.properties;
  }

  async findById(id: string): Promise<Property | undefined> {
    await this.loadFromFile();
    return this.properties.find(p => p.id === id);
  }

  private async loadFromFile(): Promise<void> {
    try {
      const data = await fs.readFile(this.dbPath, 'utf8');
      this.properties = JSON.parse(data, (key, value) => {
        // Convert date strings back to Date objects
        if (key === 'createdAt' || key === 'updatedAt') {
          return new Date(value);
        }
        return value;
      });
    } catch (error) {
      console.error('Error loading from database file:', error);
      // If file doesn't exist or is corrupted, initialize with empty array
      this.properties = [];
    }
  }

  async create(data: CreatePropertyDTO): Promise<Property> {
    await this.loadFromFile();
    
    const property: Property = {
      id: randomUUID(),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    this.properties.push(property);
    await this.saveToFile();
    
    return property;
  }

  async update(id: string, data: UpdatePropertyDTO): Promise<Property | undefined> {
    await this.loadFromFile();
    
    const index = this.properties.findIndex(p => p.id === id);
    if (index === -1) return undefined;

    this.properties[index] = {
      ...this.properties[index],
      ...data,
      updatedAt: new Date()
    };
    
    await this.saveToFile();
    return this.properties[index];
  }

  async delete(id: string): Promise<boolean> {
    await this.loadFromFile();
    
    const initialLength = this.properties.length;
    this.properties = this.properties.filter(p => p.id !== id);
    
    const wasDeleted = this.properties.length < initialLength;
    if (wasDeleted) {
      await this.saveToFile();
    }
    
    return wasDeleted;
  }

  async filter(filters: {
    type?: 'sale' | 'rent';
    city?: string;
    minPrice?: number;
    maxPrice?: number;
    minSurface?: number;
    maxSurface?: number;
  }): Promise<Property[]> {
    await this.loadFromFile();
    
    return this.properties.filter(property => {
      if (filters.type && property.type !== filters.type) return false;
      if (filters.city && !property.city.toLowerCase().includes(filters.city.toLowerCase())) return false;
      if (filters.minPrice && property.price < filters.minPrice) return false;
      if (filters.maxPrice && property.price > filters.maxPrice) return false;
      if (filters.minSurface && property.surface < filters.minSurface) return false;
      if (filters.maxSurface && property.surface > filters.maxSurface) return false;
      return true;
    });
  }
}

export const propertyModel = new PropertyModel();

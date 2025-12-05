import { z } from 'zod';

export const PropertyTypeEnum = z.enum(['sale', 'rent']);

export const CreatePropertySchema = z.object({
  title: z.string().min(3).max(100),
  city: z.string().min(2).max(50),
  price: z.number().positive(),
  surface: z.number().positive(),
  type: PropertyTypeEnum,
  description: z.string().min(10).max(1000),
  bedrooms: z.number().int().min(0),
  bathrooms: z.number().int().min(0),
  address: z.string().min(5).max(200)
});

export const UpdatePropertySchema = CreatePropertySchema.partial();

export const PropertyParamsSchema = z.object({
  id: z.string().uuid()
});

export const PropertyQuerySchema = z.object({
  type: PropertyTypeEnum.optional(),
  city: z.string().optional(),
  minPrice: z.coerce.number().positive().optional(),
  maxPrice: z.coerce.number().positive().optional(),
  minSurface: z.coerce.number().positive().optional(),
  maxSurface: z.coerce.number().positive().optional()
});

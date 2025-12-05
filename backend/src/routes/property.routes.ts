import { FastifyInstance } from 'fastify';
import { propertyService } from '../services/property.service.js';
import {
  CreatePropertySchema,
  UpdatePropertySchema,
  PropertyParamsSchema,
  PropertyQuerySchema
} from '../schemas/property.schema.js';
import { ZodError } from 'zod';

export async function propertyRoutes(fastify: FastifyInstance) {
  fastify.get('/properties', async (request, reply) => {
    try {
      const query = PropertyQuerySchema.parse(request.query);
      const properties = await propertyService.getAllProperties(query);
      return reply.code(200).send({
        success: true,
        data: properties,
        count: properties.length
      });
    } catch (error) {
      if (error instanceof ZodError) {
        return reply.code(400).send({
          success: false,
          error: 'Validation failed',
          details: error.errors
        });
      }
      throw error;
    }
  });

  fastify.get('/properties/:id', async (request, reply) => {
    try {
      const { id } = PropertyParamsSchema.parse(request.params);
      const property = await propertyService.getPropertyById(id);

      if (!property) {
        return reply.code(404).send({
          success: false,
          error: 'Property not found'
        });
      }

      return reply.code(200).send({
        success: true,
        data: property
      });
    } catch (error) {
      if (error instanceof ZodError) {
        return reply.code(400).send({
          success: false,
          error: 'Invalid property ID format',
          details: error.errors
        });
      }
      throw error;
    }
  });

  fastify.post('/properties', async (request, reply) => {
    try {
      const data = CreatePropertySchema.parse(request.body);
      const property = await propertyService.createProperty(data);

      return reply.code(201).send({
        success: true,
        data: property,
        message: 'Property created successfully'
      });
    } catch (error) {
      if (error instanceof ZodError) {
        return reply.code(400).send({
          success: false,
          error: 'Validation failed',
          details: error.errors
        });
      }
      throw error;
    }
  });

  fastify.put('/properties/:id', async (request, reply) => {
    try {
      const { id } = PropertyParamsSchema.parse(request.params);
      const data = UpdatePropertySchema.parse(request.body);

      const property = await propertyService.updateProperty(id, data);

      if (!property) {
        return reply.code(404).send({
          success: false,
          error: 'Property not found'
        });
      }

      return reply.code(200).send({
        success: true,
        data: property,
        message: 'Property updated successfully'
      });
    } catch (error) {
      if (error instanceof ZodError) {
        return reply.code(400).send({
          success: false,
          error: 'Validation failed',
          details: error.errors
        });
      }
      throw error;
    }
  });

  fastify.delete('/properties/:id', async (request, reply) => {
    try {
      const { id } = PropertyParamsSchema.parse(request.params);
      const deleted = await propertyService.deleteProperty(id);

      if (!deleted) {
        return reply.code(404).send({
          success: false,
          error: 'Property not found'
        });
      }

      return reply.code(200).send({
        success: true,
        message: 'Property deleted successfully'
      });
    } catch (error) {
      if (error instanceof ZodError) {
        return reply.code(400).send({
          success: false,
          error: 'Invalid property ID format',
          details: error.errors
        });
      }
      throw error;
    }
  });
}

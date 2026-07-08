import { z } from 'zod';

export const searchSchema = z.object({
  machine_type: z.string().min(1, 'Machine type is required'),
  specs: z.record(z.string()).optional(),
  delivery_location: z.string().optional(),
  budget_range: z.tuple([z.number(), z.number()]).optional(),
  required_certifications: z.array(z.string()).optional(),
  timeline_days: z.number().positive().optional(),
});

export const machineIdParamSchema = z.object({
  id: z.string().min(1, 'Machine ID is required'),
});

export const productIdParamSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
});

export type SearchInput = z.infer<typeof searchSchema>;

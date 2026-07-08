import { z } from 'zod';

export const placeOrderSchema = z.object({
  machineId: z.string().min(1, 'Machine ID is required'),
  quantity: z.number().int().positive('Quantity must be a positive integer'),
  delivery_address: z.string().optional(),
  notes: z.string().optional(),
});

export const machineIdParamSchema = z.object({
  machineId: z.string().min(1, 'Machine ID is required'),
});

export type PlaceOrderInput = z.infer<typeof placeOrderSchema>;

import { z } from 'zod';

export const createTenderSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  machine_type: z.string().min(1, 'Machine type is required'),
  specs: z.record(z.string()).optional(),
  budget_max: z.number().positive('Budget must be positive'),
  deadline: z.string().datetime('Invalid deadline format. Use ISO 8601'),
  required_certifications: z.array(z.string()).optional(),
});

export const submitBidSchema = z.object({
  vendor_id: z.string().min(1, 'Vendor ID is required'),
  amount: z.number().positive('Bid amount must be positive'),
  delivery_days: z.number().int().positive('Delivery days must be positive'),
  warranty_months: z.number().int().min(0).optional(),
  spec_sheet: z.record(z.string()).optional(),
  notes: z.string().optional(),
});

export const tenderIdParamSchema = z.object({
  id: z.string().min(1, 'Tender ID is required'),
});

export type CreateTenderInput = z.infer<typeof createTenderSchema>;
export type SubmitBidInput = z.infer<typeof submitBidSchema>;

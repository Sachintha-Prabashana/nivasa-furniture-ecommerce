import { z } from 'zod';

// ─── Product Form Schema ──────────────────────────────────────
export const productSchema = z.object({
  name: z
    .string()
    .min(1, 'Product name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(150, 'Name must be less than 150 characters'),
  itemCode: z
    .string()
    .min(1, 'Item Code / SKU is required')
    .regex(
      /^[a-zA-Z0-9-]+$/,
      'Item Code must contain alphanumeric characters and dashes only (e.g. SKU-1234)'
    )
    .max(50, 'Item Code must be less than 50 characters'),
  description: z
    .string()
    .max(1000, 'Description must be less than 1000 characters')
    .or(z.literal(''))
    .optional(),
  categoryId: z
    .string()
    .min(1, 'Please select a category'),
  price: z
    .number()
    .min(0, 'Price must be 0 or greater'),
  stockCount: z
    .number()
    .int('Stock count must be a whole number')
    .min(0, 'Stock count must be 0 or greater'),
  isActive: z
    .boolean(),
  isNewArrival: z
    .boolean(),
  isFav: z
    .boolean(),
  images: z
    .array(
      z.string().refine((val) => val.startsWith('http') || val.startsWith('/'), {
        message: 'Must be a valid URL or local path (e.g., /images/... or http...)',
      })
    )
    .max(5, 'Maximum of 5 images allowed'),
});

export type ProductFormData = z.infer<typeof productSchema>;

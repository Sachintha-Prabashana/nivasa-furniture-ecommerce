import { z } from 'zod';

// ─── Category Form Schema ────────────────────────────────────
export const categorySchema = z.object({
  name: z
    .string()
    .min(1, 'Category name is required')
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters'),
  slug: z
    .string()
    .min(1, 'Slug is required')
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      'Slug must be lowercase with hyphens only (e.g. living-room)'
    ),
  imageUrl: z
    .string()
    .url('Please enter a valid URL')
    .or(z.literal(''))
    .optional(),
  parentId: z
    .string()
    .nullable()
    .optional(),
  isActive: z
    .boolean(),
  sortOrder: z
    .number()
    .int('Sort order must be a whole number')
    .min(0, 'Sort order must be 0 or greater'),
});

export type CategoryFormData = z.infer<typeof categorySchema>;

// ─── Helper: Generate slug from name ─────────────────────────
export function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')   // Remove special characters
    .replace(/[\s_]+/g, '-')     // Replace spaces/underscores with hyphens
    .replace(/-+/g, '-')         // Collapse multiple hyphens
    .replace(/^-|-$/g, '');      // Trim leading/trailing hyphens
}

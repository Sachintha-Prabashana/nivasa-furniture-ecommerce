import { z } from 'zod';

export const bannerSchema = z.object({
  title: z
    .string()
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title must be less than 100 characters'),
  subtitle: z
    .string()
    .max(200, 'Subtitle must be less than 200 characters')
    .optional(),
  imageUrl: z
    .string()
    .url('Please enter a valid URL for the image')
    .min(1, 'Image is required'),
  mobileImageUrl: z
    .string()
    .url('Please enter a valid URL for the mobile image')
    .optional()
    .or(z.literal('')),
  linkUrl: z
    .string()
    .min(1, 'Link is required'),
  type: z.enum(['hero', 'promotional', 'category'] as const),
  isActive: z.boolean(),
  order: z.number().int().min(0, 'Order must be 0 or greater'),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

export type BannerFormData = z.infer<typeof bannerSchema>;

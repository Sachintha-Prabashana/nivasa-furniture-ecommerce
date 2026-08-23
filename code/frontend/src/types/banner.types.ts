export type BannerType = 'hero' | 'promotional' | 'category';

export interface Banner {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl: string;
  mobileImageUrl?: string;
  linkUrl: string;
  type: BannerType;
  isActive: boolean;
  order: number;
  startDate?: string;
  endDate?: string;
}

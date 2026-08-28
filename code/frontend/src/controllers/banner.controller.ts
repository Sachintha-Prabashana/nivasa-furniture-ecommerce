import * as bannerService from '../services/banner.service';
import type { Banner } from '../types/banner.types';
import {
  bannerSchema,
  type BannerFormData,
} from '../validation/banner.validation';

export async function getAllBanners(): Promise<Banner[]> {
  try {
    return await bannerService.getAllBannerDocs();
  } catch (error) {
    console.error('Failed to fetch banners:', error);
    throw new Error('Failed to load banners. Please try again.', { cause: error });
  }
}

export async function getBannerById(id: string): Promise<Banner> {
  try {
    const banner = await bannerService.getBannerDoc(id);
    if (!banner) {
      throw new Error('Banner not found.');
    }
    return banner;
  } catch (error) {
    if (error instanceof Error && error.message === 'Banner not found.') {
      throw error;
    }
    console.error('Failed to fetch banner:', error);
    throw new Error('Failed to load banner. Please try again.', { cause: error });
  }
}

export async function createBanner(formData: BannerFormData): Promise<string> {
  try {
    const validated = bannerSchema.parse(formData);

    const data: Omit<Banner, 'id'> = {
      title: validated.title.trim(),
      subtitle: validated.subtitle?.trim() ?? '',
      imageUrl: validated.imageUrl,
      mobileImageUrl: validated.mobileImageUrl,
      linkUrl: validated.linkUrl,
      type: validated.type,
      isActive: validated.isActive,
      order: validated.order,
      startDate: validated.startDate,
      endDate: validated.endDate,
    };

    return await bannerService.createBannerDoc(data);
  } catch (error) {
    console.error('Failed to create banner:', error);
    throw new Error('Failed to create banner. Please try again.', { cause: error });
  }
}

export async function updateBanner(
  id: string,
  formData: Partial<BannerFormData>
): Promise<void> {
  try {
    const validated = bannerSchema.partial().parse(formData);

    const data: Partial<Omit<Banner, 'id'>> = {};

    if (validated.title !== undefined) data.title = validated.title.trim();
    if (validated.subtitle !== undefined) data.subtitle = validated.subtitle.trim();
    if (validated.imageUrl !== undefined) data.imageUrl = validated.imageUrl;
    if (validated.mobileImageUrl !== undefined) data.mobileImageUrl = validated.mobileImageUrl;
    if (validated.linkUrl !== undefined) data.linkUrl = validated.linkUrl;
    if (validated.type !== undefined) data.type = validated.type;
    if (validated.isActive !== undefined) data.isActive = validated.isActive;
    if (validated.order !== undefined) data.order = validated.order;
    if (validated.startDate !== undefined) data.startDate = validated.startDate;
    if (validated.endDate !== undefined) data.endDate = validated.endDate;

    await bannerService.updateBannerDoc(id, data);
  } catch (error) {
    console.error('Failed to update banner:', error);
    throw new Error('Failed to update banner. Please try again.', { cause: error });
  }
}

export async function toggleBannerStatus(id: string, currentStatus: boolean): Promise<void> {
  try {
    await bannerService.updateBannerDoc(id, { isActive: !currentStatus });
  } catch (error) {
    console.error('Failed to toggle banner status:', error);
    throw new Error('Failed to update banner status. Please try again.', { cause: error });
  }
}

export async function deleteBanner(id: string): Promise<void> {
  try {
    await bannerService.deleteBannerDoc(id);
  } catch (error) {
    console.error('Failed to delete banner:', error);
    throw new Error('Failed to delete banner. Please try again.', { cause: error });
  }
}

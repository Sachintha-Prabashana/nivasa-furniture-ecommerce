import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as bannerController from '../controllers/banner.controller';
import type { BannerFormData } from '../validation/banner.validation';

export const bannerKeys = {
  all: ['banners'] as const,
  detail: (id: string) => ['banners', id] as const,
};

export function useBanners() {
  return useQuery({
    queryKey: bannerKeys.all,
    queryFn: () => bannerController.getAllBanners(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useBannerById(id: string) {
  return useQuery({
    queryKey: bannerKeys.detail(id),
    queryFn: () => bannerController.getBannerById(id),
    enabled: !!id,
  });
}

export function useCreateBanner() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: BannerFormData) => bannerController.createBanner(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: bannerKeys.all });
    },
  });
}

export function useUpdateBanner() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<BannerFormData> }) =>
      bannerController.updateBanner(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: bannerKeys.all });
      queryClient.invalidateQueries({ queryKey: bannerKeys.detail(variables.id) });
    },
  });
}

export function useToggleBannerStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, currentStatus }: { id: string; currentStatus: boolean }) =>
      bannerController.toggleBannerStatus(id, currentStatus),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: bannerKeys.all });
    },
  });
}

export function useDeleteBanner() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => bannerController.deleteBanner(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: bannerKeys.all });
    },
  });
}

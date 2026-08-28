import React from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '../../ui/sheet';
import { UploadCloud, X, Smartphone, Monitor, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Banner } from '../../../types/banner.types';
import { bannerSchema, type BannerFormData } from '../../../validation/banner.validation';
import { useCreateBanner, useUpdateBanner } from '../../../hooks/useBanners';

interface BannerFormDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: Banner;
}

const BannerFormContent: React.FC<{
  initialData?: Banner;
  onClose: () => void;
}> = ({ initialData, onClose }) => {
  const createMutation = useCreateBanner();
  const updateMutation = useUpdateBanner();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<BannerFormData>({
    resolver: zodResolver(bannerSchema),
    defaultValues: {
      title: initialData?.title || '',
      subtitle: initialData?.subtitle || '',
      linkUrl: initialData?.linkUrl || '',
      type: initialData?.type || 'hero',
      order: initialData?.order ?? 1,
      isActive: initialData?.isActive ?? true,
      imageUrl: initialData?.imageUrl || '',
      mobileImageUrl: initialData?.mobileImageUrl || '',
    },
  });

  const desktopImage = watch('imageUrl');
  const mobileImage = watch('mobileImageUrl');

  const handleSimulatedUpload = (type: 'desktop' | 'mobile') => {
    // For demo purposes, just add a random unsplash image
    const demoImages = [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1920&h=1080&fm=webp',
      'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=1600&h=500&fm=webp',
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=1080&h=1350&fm=webp',
    ];
    const randomImage = demoImages[Math.floor(Math.random() * demoImages.length)];
    if (type === 'desktop') {
      setValue('imageUrl', randomImage, { shouldValidate: true });
    } else {
      setValue('mobileImageUrl', randomImage, { shouldValidate: true });
    }
  };

  const onSubmit = (data: BannerFormData) => {
    if (initialData?.id) {
      updateMutation.mutate(
        { id: initialData.id, data },
        {
          onSuccess: () => {
            toast.success('Banner updated successfully');
            onClose();
          },
          onError: (err) => {
            toast.error(err.message || 'Failed to update banner');
          },
        }
      );
    } else {
      createMutation.mutate(data, {
        onSuccess: () => {
          toast.success('Banner created successfully');
          onClose();
        },
        onError: (err) => {
          toast.error(err.message || 'Failed to create banner');
        },
      });
    }
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
      
      {/* Basic Info */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">Banner Details</h3>
        
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-[#111827]">Title *</label>
          <input
            type="text"
            placeholder="e.g. Summer Sale 2026"
            className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all placeholder:text-[#9CA3AF] ${
              errors.title ? 'border-rose-400' : 'border-[#E5E7EB]'
            }`}
            {...register('title')}
          />
          {errors.title && (
            <p className="text-xs text-rose-500">{errors.title.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-[#111827]">Subtitle</label>
          <input
            type="text"
            placeholder="e.g. Up to 40% off on all items"
            className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all placeholder:text-[#9CA3AF] ${
              errors.subtitle ? 'border-rose-400' : 'border-[#E5E7EB]'
            }`}
            {...register('subtitle')}
          />
          {errors.subtitle && (
            <p className="text-xs text-rose-500">{errors.subtitle.message}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-[#111827]">Link URL *</label>
            <input
              type="text"
              placeholder="e.g. /category/living-room"
              className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all placeholder:text-[#9CA3AF] ${
                errors.linkUrl ? 'border-rose-400' : 'border-[#E5E7EB]'
              }`}
              {...register('linkUrl')}
            />
            {errors.linkUrl && (
              <p className="text-xs text-rose-500">{errors.linkUrl.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-[#111827]">Type *</label>
            <select 
              className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all cursor-pointer ${
                errors.type ? 'border-rose-400' : 'border-[#E5E7EB]'
              }`}
              {...register('type')}
            >
              <option value="hero">Hero Banner (Main)</option>
              <option value="promotional">Promotional Strip</option>
              <option value="category">Category Banner</option>
            </select>
            {errors.type && (
              <p className="text-xs text-rose-500">{errors.type.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Visibility & Order */}
      <div className="space-y-4 pt-4 border-t border-[#E5E7EB]">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">Visibility & Order</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-[#111827]">Display Order *</label>
            <input
              type="number"
              min="0"
              className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all ${
                errors.order ? 'border-rose-400' : 'border-[#E5E7EB]'
              }`}
              {...register('order', { valueAsNumber: true })}
            />
            {errors.order && (
              <p className="text-xs text-rose-500">{errors.order.message}</p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-2">
          <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl border border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors">
            <input 
              type="checkbox" 
              className="w-4 h-4 rounded text-[#C8A97E] focus:ring-[#C8A97E]/30 border-[#E5E7EB] cursor-pointer" 
              {...register('isActive')}
            />
            <div>
              <span className="block text-sm font-semibold text-[#111827]">Active Status</span>
              <span className="block text-xs text-[#6B7280]">Banner is visible to customers</span>
            </div>
          </label>
        </div>
      </div>

      {/* Images */}
      <div className="space-y-4 pt-4 border-t border-[#E5E7EB]">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">Creative Assets</h3>
        
        {/* Desktop Image */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-[#111827]">
            <Monitor className="w-4 h-4 text-[#C8A97E]" />
            Desktop Banner Image *
          </label>
          {!desktopImage ? (
            <div 
              onClick={() => handleSimulatedUpload('desktop')}
              className={`w-full p-8 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-3 bg-[#F9FAFB] hover:bg-gray-50 hover:border-[#C8A97E] transition-all cursor-pointer group ${
                errors.imageUrl ? 'border-rose-400' : 'border-[#E5E7EB]'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-[#6B7280] group-hover:text-[#C8A97E] transition-colors">
                <UploadCloud className="w-5 h-5" />
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-[#111827]">Upload Desktop Image</p>
                <p className="text-xs text-[#6B7280] mt-1">Recommended: 1920x1080px or 1600x500px</p>
                <p className="text-[10px] text-[#9CA3AF] mt-0.5">Format: WebP (Max 500KB)</p>
              </div>
            </div>
          ) : (
            <div className={`relative aspect-[3/1] rounded-xl overflow-hidden border group ${
              errors.imageUrl ? 'border-rose-400' : 'border-[#E5E7EB]'
            }`}>
              <img src={desktopImage} alt="Desktop Preview" className="w-full h-full object-cover" />
              <button 
                type="button"
                onClick={() => setValue('imageUrl', '', { shouldValidate: true })}
                className="absolute top-2 right-2 p-1.5 bg-white/90 rounded-lg text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-rose-50 shadow-sm"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
          {errors.imageUrl && (
            <p className="text-xs text-rose-500">{errors.imageUrl.message}</p>
          )}
        </div>

        {/* Mobile Image */}
        <div className="space-y-2 pt-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-[#111827]">
            <Smartphone className="w-4 h-4 text-[#C8A97E]" />
            Mobile Banner Image (Optional)
          </label>
          {!mobileImage ? (
            <div 
              onClick={() => handleSimulatedUpload('mobile')}
              className={`w-full p-8 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-3 bg-[#F9FAFB] hover:bg-gray-50 hover:border-[#C8A97E] transition-all cursor-pointer group ${
                errors.mobileImageUrl ? 'border-rose-400' : 'border-[#E5E7EB]'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-[#6B7280] group-hover:text-[#C8A97E] transition-colors">
                <UploadCloud className="w-5 h-5" />
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-[#111827]">Upload Mobile Image</p>
                <p className="text-xs text-[#6B7280] mt-1">Recommended: 1080x1350px or 1080x1080px</p>
                <p className="text-[10px] text-[#9CA3AF] mt-0.5">Format: WebP (Max 500KB)</p>
              </div>
            </div>
          ) : (
            <div className={`relative aspect-square w-1/2 rounded-xl overflow-hidden border group ${
              errors.mobileImageUrl ? 'border-rose-400' : 'border-[#E5E7EB]'
            }`}>
              <img src={mobileImage} alt="Mobile Preview" className="w-full h-full object-cover" />
              <button 
                type="button"
                onClick={() => setValue('mobileImageUrl', '', { shouldValidate: true })}
                className="absolute top-2 right-2 p-1.5 bg-white/90 rounded-lg text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-rose-50 shadow-sm"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
          {errors.mobileImageUrl && (
            <p className="text-xs text-rose-500">{errors.mobileImageUrl.message}</p>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-8 mt-8 flex items-center justify-end gap-3 border-t border-[#E5E7EB]">
        <button
          type="button"
          onClick={onClose}
          className="px-5 py-2.5 text-sm font-semibold text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6] rounded-xl transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#C8A97E] hover:bg-[#b5956a] disabled:opacity-50 disabled:cursor-not-allowed rounded-xl shadow-sm transition-all cursor-pointer active:scale-[0.98]"
        >
          {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
          {initialData ? 'Save Changes' : 'Create Banner'}
        </button>
      </div>
    </form>
  );
};

export const BannerFormDrawer: React.FC<BannerFormDrawerProps> = ({
  isOpen,
  onClose,
  initialData
}) => {
  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="right" className="w-full max-w-[540px] sm:max-w-[540px] p-0 flex flex-col bg-white">
        <SheetHeader className="px-6 py-5 border-b border-[#E5E7EB] shrink-0 text-left">
          <SheetTitle className="text-xl font-serif font-bold text-[#111827]">
            {initialData ? 'Edit Banner' : 'Add New Banner'}
          </SheetTitle>
          <SheetDescription className="sr-only">
            Fill in the details below to create or update a promotional banner.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-6">
          <BannerFormContent 
            key={initialData?.id || 'new'} 
            initialData={initialData} 
            onClose={onClose} 
          />
        </div>
      </SheetContent>
    </Sheet>
  );
};

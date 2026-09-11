import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '../../ui/sheet';
import { UploadCloud, X, Loader2 } from 'lucide-react';
import type { Category } from '../../../types/category.types';
import type { Product } from '../../../types/product.types';
import {
  productSchema,
  type ProductFormData,
} from '../../../validation/product.validation';
import {
  useCreateProduct,
  useUpdateProduct,
} from '../../../hooks/useProducts';
import { toast } from 'sonner';

interface ProductFormDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  initialData?: Product;
}

export const ProductFormDrawer: React.FC<ProductFormDrawerProps> = ({
  isOpen,
  onClose,
  categories,
  initialData,
}) => {
  const isEditMode = !!initialData;
  const createMutation = useCreateProduct();
  const updateMutation = useUpdateProduct();
  const isPending = createMutation.isPending || updateMutation.isPending;

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      itemCode: '',
      description: '',
      categoryId: '',
      price: 0,
      stockCount: 0,
      isActive: true,
      isNewArrival: false,
      isFav: false,
      images: [],
    },
  });

  const watchImages = watch('images') || [];

  // Reset form when drawer opens/closes or initialData changes
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        reset({
          name: initialData.name,
          itemCode: initialData.itemCode,
          description: initialData.description || '',
          categoryId: initialData.categoryId,
          price: initialData.price,
          stockCount: initialData.stockCount,
          isActive: initialData.isActive,
          isNewArrival: initialData.isNewArrival,
          isFav: initialData.isFav ?? false,
          images: initialData.images || [],
        });
      } else {
        reset({
          name: '',
          itemCode: '',
          description: '',
          categoryId: '',
          price: 0,
          stockCount: 0,
          isActive: true,
          isNewArrival: false,
          isFav: false,
          images: [],
        });
      }
    }
  }, [isOpen, initialData, reset]);

  const handleSimulatedUpload = () => {
    if (watchImages.length >= 5) {
      toast.warning('You can only add a maximum of 5 images.');
      return;
    }
    // Simulated upload of premium furniture Unsplash assets
    const demoImages = [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=800',
    ];
    const randomImage = demoImages[Math.floor(Math.random() * demoImages.length)];
    setValue('images', [...watchImages, randomImage], { shouldValidate: true });
  };

  const removeImage = (index: number) => {
    setValue(
      'images',
      watchImages.filter((_, i) => i !== index),
      { shouldValidate: true }
    );
  };

  const onSubmit = (data: ProductFormData) => {
    if (isEditMode && initialData) {
      updateMutation.mutate(
        { id: initialData.id, data },
        {
          onSuccess: () => {
            toast.success(`Product "${data.name}" updated successfully!`);
            onClose();
          },
          onError: (err) => {
            toast.error(err.message || 'Failed to update product.');
          },
        }
      );
    } else {
      createMutation.mutate(data, {
        onSuccess: () => {
          toast.success(`Product "${data.name}" created successfully!`);
          onClose();
        },
        onError: (err) => {
          toast.error(err.message || 'Failed to create product.');
        },
      });
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="right" className="w-full max-w-[540px] sm:max-w-[540px] p-0 flex flex-col bg-white">
        <SheetHeader className="px-6 py-5 border-b border-[#E5E7EB] shrink-0 text-left">
          <SheetTitle className="text-xl font-serif font-bold text-[#111827]">
            {isEditMode ? 'Edit Product' : 'Add New Product'}
          </SheetTitle>
          <SheetDescription className="sr-only">
            Fill in the details below to create or update a product.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-6">
          <form className="space-y-6" onSubmit={handleSubmit((data) => {
            console.log("Form submitted with data:", data);
            onSubmit(data);
          }, (errors) => {
            console.error("Form validation failed:", errors);
            toast.error("Please fix the validation errors in the form");
          })}>
            {/* Server Error */}
            {(createMutation.isError || updateMutation.isError) && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-600 font-medium">
                {createMutation.error?.message ||
                  updateMutation.error?.message ||
                  'Operation failed. Please try again.'}
              </div>
            )}

            {/* Basic Info */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">Basic Details</h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-[#111827]">Product Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Modern Teak Sofa"
                    className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all placeholder:text-[#9CA3AF] ${
                      errors.name ? 'border-rose-400' : 'border-[#E5E7EB]'
                    }`}
                    {...register('name')}
                  />
                  {errors.name && <p className="text-xs text-rose-500">{errors.name.message}</p>}
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-[#111827]">Item Code / SKU *</label>
                  <input
                    type="text"
                    placeholder="e.g. SKU-1234"
                    className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all placeholder:text-[#9CA3AF] ${
                      errors.itemCode ? 'border-rose-400' : 'border-[#E5E7EB]'
                    }`}
                    {...register('itemCode')}
                  />
                  {errors.itemCode && <p className="text-xs text-rose-500">{errors.itemCode.message}</p>}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#111827]">Description</label>
                <textarea
                  rows={4}
                  placeholder="Enter detailed product description..."
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all placeholder:text-[#9CA3AF] resize-none ${
                    errors.description ? 'border-rose-400' : 'border-[#E5E7EB]'
                  }`}
                  {...register('description')}
                />
                {errors.description && <p className="text-xs text-rose-500">{errors.description.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-[#111827]">Category *</label>
                  <select
                    className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all cursor-pointer ${
                      errors.categoryId ? 'border-rose-400' : 'border-[#E5E7EB]'
                    }`}
                    {...register('categoryId')}
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                  {errors.categoryId && <p className="text-xs text-rose-500">{errors.categoryId.message}</p>}
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-[#111827]">Price (LKR) *</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="0.00"
                    className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all placeholder:text-[#9CA3AF] ${
                      errors.price ? 'border-rose-400' : 'border-[#E5E7EB]'
                    }`}
                    {...register('price', { valueAsNumber: true })}
                  />
                  {errors.price && <p className="text-xs text-rose-500">{errors.price.message}</p>}
                </div>
              </div>
            </div>

            {/* Inventory & Status */}
            <div className="space-y-4 pt-4 border-t border-[#E5E7EB]">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">Inventory & Status</h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-[#111827]">Stock Count *</label>
                  <input
                    type="number"
                    min="0"
                    className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all ${
                      errors.stockCount ? 'border-rose-400' : 'border-[#E5E7EB]'
                    }`}
                    {...register('stockCount', { valueAsNumber: true })}
                  />
                  {errors.stockCount && <p className="text-xs text-rose-500">{errors.stockCount.message}</p>}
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
                    <span className="block text-xs text-[#6B7280]">Product is visible on the store</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl border border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded text-[#C8A97E] focus:ring-[#C8A97E]/30 border-[#E5E7EB] cursor-pointer"
                    {...register('isNewArrival')}
                  />
                  <div>
                    <span className="block text-sm font-semibold text-[#111827]">Mark as New Arrival</span>
                    <span className="block text-xs text-[#6B7280]">Display in the new arrivals section</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl border border-[#E5E7EB] hover:bg-rose-50 hover:border-rose-200 transition-colors">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded text-rose-400 focus:ring-rose-300/30 border-[#E5E7EB] cursor-pointer"
                    {...register('isFav')}
                  />
                  <div>
                    <span className="block text-sm font-semibold text-[#111827]">Mark as Favourite</span>
                    <span className="block text-xs text-[#6B7280]">Display in the "Our Favourite Collection" section</span>
                  </div>
                </label>
              </div>
            </div>

            {/* Images */}
            <div className="space-y-4 pt-4 border-t border-[#E5E7EB]">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">Product Images</h3>

              {/* Simulated Upload Area */}
              {watchImages.length < 5 && (
                <div
                  onClick={handleSimulatedUpload}
                  className="w-full p-8 border-2 border-dashed border-[#E5E7EB] rounded-2xl flex flex-col items-center justify-center gap-3 bg-[#F9FAFB] hover:bg-gray-50 hover:border-[#C8A97E] transition-all cursor-pointer group"
                >
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-[#6B7280] group-hover:text-[#C8A97E] transition-colors">
                    <UploadCloud className="w-6 h-6" />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold text-[#111827]">Click to upload image</p>
                    <p className="text-xs text-[#6B7280] mt-1">SVG, PNG, JPG or GIF (max. 800x400px)</p>
                    <p className="text-xs font-semibold text-[#C8A97E] mt-1">Max 5 images allowed ({watchImages.length}/5)</p>
                  </div>
                </div>
              )}

              {/* Image Previews */}
              {watchImages.length > 0 && (
                <div className="grid grid-cols-4 gap-3 mt-4">
                  {watchImages.map((img, idx) => (
                    <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-[#E5E7EB] group">
                      <img src={img} alt={`Preview ${idx}`} className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="absolute top-1.5 right-1.5 p-1 bg-white/90 rounded-md text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-rose-50 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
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
                className="px-5 py-2.5 text-sm font-bold text-white bg-[#C8A97E] hover:bg-[#b5956a] rounded-xl shadow-sm transition-all cursor-pointer active:scale-[0.98] flex items-center gap-2 disabled:opacity-50"
              >
                {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                {isEditMode ? 'Save Changes' : 'Create Product'}
              </button>
            </div>
          </form>
        </div>
      </SheetContent>
    </Sheet>
  );
};

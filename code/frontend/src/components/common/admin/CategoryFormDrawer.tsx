import React, { useEffect } from 'react';
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '../../ui/sheet';

import type { Category } from '../../../types/category.types';
import {
  categorySchema,
  type CategoryFormData,
  generateSlug,
} from '../../../validation/category.validation';
import {
  useCreateCategory,
  useUpdateCategory,
} from '../../../hooks/useCategories';

interface CategoryFormDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  editCategory?: Category | null;
}

export const CategoryFormDrawer: React.FC<CategoryFormDrawerProps> = ({
  isOpen,
  onClose,
  categories,
  editCategory,
}) => {
  const isEditMode = !!editCategory;
  const createMutation = useCreateCategory();
  const updateMutation = useUpdateCategory();
  const isPending = createMutation.isPending || updateMutation.isPending;

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: '',
      slug: '',
      imageUrl: '',
      parentId: null,
      isActive: true,
      sortOrder: 0,
    },
  });

  // Reset form when drawer opens/closes or editCategory changes
  useEffect(() => {
    if (isOpen) {
      if (editCategory) {
        reset({
          name: editCategory.name,
          slug: editCategory.slug,
          imageUrl: editCategory.imageUrl || '',
          parentId: editCategory.parentId || null,
          isActive: editCategory.isActive,
          sortOrder: editCategory.sortOrder,
        });
      } else {
        reset({
          name: '',
          slug: '',
          imageUrl: '',
          parentId: null,
          isActive: true,
          sortOrder: categories.length, // Next sort order
        });
      }
    }
  }, [isOpen, editCategory, reset, categories.length]);

  // Auto-generate slug from name (only when creating)
  const nameValue = watch('name');
  useEffect(() => {
    if (!isEditMode && nameValue) {
      setValue('slug', generateSlug(nameValue), { shouldValidate: true });
    }
  }, [nameValue, isEditMode, setValue]);

  const onSubmit = (data: CategoryFormData) => {
    if (isEditMode && editCategory) {
      updateMutation.mutate(
        { id: editCategory.id, data },
        {
          onSuccess: () => {
            toast.success(`Category "${data.name}" updated successfully!`);
            onClose();
          },
          onError: (err) => {
            toast.error(err.message || 'Failed to update category.');
          },
        }
      );
    } else {
      createMutation.mutate(data, {
        onSuccess: () => {
          toast.success(`Category "${data.name}" created successfully!`);
          onClose();
        },
        onError: (err) => {
          toast.error(err.message || 'Failed to create category.');
        },
      });
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="right" className="w-full max-w-[440px] sm:max-w-[440px] p-0 flex flex-col bg-white">
        <SheetHeader className="px-6 py-5 border-b border-[#E5E7EB] shrink-0 text-left">
          <SheetTitle className="text-xl font-serif font-bold text-[#111827]">
            {isEditMode ? 'Edit Category' : 'Add New Category'}
          </SheetTitle>
          <SheetDescription className="sr-only">
            {isEditMode
              ? 'Update the details of an existing category.'
              : 'Fill in the details below to create a new category.'}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-6">
          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            {/* Server Error */}
            {(createMutation.isError || updateMutation.isError) && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-600 font-medium">
                {createMutation.error?.message ||
                  updateMutation.error?.message ||
                  'Operation failed. Please try again.'}
              </div>
            )}

            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-[#111827]">
                Category Name
              </label>
              <input
                type="text"
                placeholder="e.g. Living Room"
                className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all placeholder:text-[#9CA3AF] ${
                  errors.name ? 'border-rose-400' : 'border-[#E5E7EB]'
                }`}
                {...register('name')}
              />
              {errors.name && (
                <p className="text-xs text-rose-500">{errors.name.message}</p>
              )}
            </div>

            {/* Slug */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-[#111827]">
                URL Slug
              </label>
              <input
                type="text"
                placeholder="e.g. living-room"
                className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all placeholder:text-[#9CA3AF] font-mono ${
                  errors.slug ? 'border-rose-400' : 'border-[#E5E7EB]'
                }`}
                {...register('slug')}
              />
              {errors.slug && (
                <p className="text-xs text-rose-500">{errors.slug.message}</p>
              )}
            </div>

            {/* Image URL */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-[#111827]">
                Image URL <span className="text-[#6B7280] font-normal">(Optional)</span>
              </label>
              <input
                type="url"
                placeholder="https://example.com/image.jpg"
                className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all placeholder:text-[#9CA3AF] ${
                  errors.imageUrl ? 'border-rose-400' : 'border-[#E5E7EB]'
                }`}
                {...register('imageUrl')}
              />
              {errors.imageUrl && (
                <p className="text-xs text-rose-500">{errors.imageUrl.message}</p>
              )}
            </div>

            {/* Parent Category */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-[#111827]">
                Parent Category <span className="text-[#6B7280] font-normal">(Optional)</span>
              </label>
              <select
                className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all cursor-pointer ${
                  errors.parentId ? 'border-rose-400' : 'border-[#E5E7EB]'
                }`}
                {...register('parentId')}
              >
                <option value="">None (Top Level Category)</option>
                {categories
                  .filter((c) => !c.parentId && c.id !== editCategory?.id)
                  .map((mainCat) => (
                    <option key={mainCat.id} value={mainCat.id}>
                      {mainCat.name}
                    </option>
                  ))}
              </select>
            </div>

            {/* Sort Order */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-[#111827]">
                Sort Order
              </label>
              <input
                type="number"
                min={0}
                className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all ${
                  errors.sortOrder ? 'border-rose-400' : 'border-[#E5E7EB]'
                }`}
                {...register('sortOrder', { valueAsNumber: true })}
              />
              {errors.sortOrder && (
                <p className="text-xs text-rose-500">{errors.sortOrder.message}</p>
              )}
            </div>

            {/* Status */}
            <div className="space-y-1.5 pt-2">
              <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl border border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded text-[#C8A97E] focus:ring-[#C8A97E]/30 border-[#E5E7EB] cursor-pointer"
                  {...register('isActive')}
                />
                <span className="text-sm font-medium text-[#111827]">
                  Active (Visible to customers)
                </span>
              </label>
            </div>

            {/* Action Buttons */}
            <div className="pt-8 mt-8 flex items-center justify-end gap-3 border-t border-[#E5E7EB]">
              <button
                type="button"
                onClick={onClose}
                disabled={isPending}
                className="px-5 py-2.5 text-sm font-semibold text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6] rounded-xl transition-colors cursor-pointer disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#C8A97E] hover:bg-[#b5956a] rounded-xl shadow-sm transition-all cursor-pointer active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{isEditMode ? 'Updating...' : 'Creating...'}</span>
                  </>
                ) : (
                  <span>{isEditMode ? 'Update Category' : 'Create Category'}</span>
                )}
              </button>
            </div>
          </form>
        </div>
      </SheetContent>
    </Sheet>
  );
};

import React, { useState } from 'react';
import { toast } from 'sonner';
import {
  Layers,
  FolderTree,
  Plus,
  Edit2,
  Trash2,
  Package,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { EmptyState } from '../../components/common/admin/EmptyState';
import { CategoryFormDrawer } from '../../components/common/admin/CategoryFormDrawer';
import type { Category } from '../../types/category.types';
import { ConfirmModal } from '../../components/common/admin/ConfirmModal';
import {
  useCategories,
  useDeleteCategory,
  useToggleCategoryStatus,
} from '../../hooks/useCategories';

export const AdminCategories: React.FC = () => {
  const { data: categories = [], isLoading, isError, error } = useCategories();
  const deleteMutation = useDeleteCategory();
  const toggleStatusMutation = useToggleCategoryStatus();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editCategory, setEditCategory] = useState<Category | null>(null);
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;
  const totalPages = Math.ceil(categories.length / itemsPerPage);
  const activePage = Math.min(currentPage, totalPages || 1);
  const paginatedCategories = categories.slice(
    (activePage - 1) * itemsPerPage,
    activePage * itemsPerPage
  );

  const handleDeleteCategory = () => {
    if (categoryToDelete) {
      deleteMutation.mutate(categoryToDelete.id, {
        onSuccess: () => {
          toast.success(`Category "${categoryToDelete.name}" deleted successfully!`);
          setCategoryToDelete(null);
        },
        onError: (err) => {
          toast.error(err.message || 'Failed to delete category.');
        },
      });
    }
  };

  const handleToggleStatus = (id: string, currentStatus: boolean) => {
    toggleStatusMutation.mutate(
      { id, currentStatus },
      {
        onSuccess: () => {
          toast.success('Category visibility status updated!');
        },
        onError: (err) => {
          toast.error(err.message || 'Failed to update category status.');
        },
      }
    );
  };

  const handleEditCategory = (category: Category) => {
    setEditCategory(category);
    setIsDrawerOpen(true);
  };

  const handleAddCategory = () => {
    setEditCategory(null);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
    setEditCategory(null);
  };

  const totalCategories = categories.length;
  const mainDepartments = categories.filter((c) => !c.parentId).length;
  const subCategories = categories.filter((c) => !!c.parentId).length;

  // ─── Loading State ───────────────────────────────────────
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-[#C8A97E] animate-spin" />
          <p className="text-sm text-[#6B7280] font-medium">Loading categories...</p>
        </div>
      </div>
    );
  }

  // ─── Error State ─────────────────────────────────────────
  if (isError) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3 text-center">
          <AlertCircle className="w-8 h-8 text-rose-500" />
          <p className="text-sm text-rose-600 font-medium">
            {error?.message || 'Failed to load categories'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-[#111827] tracking-wide">
            Categories
          </h1>
          <p className="text-xs text-[#6B7280] mt-1">
            Organize main furniture departments and nested collections.
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={handleAddCategory}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C8A97E] hover:bg-[#b5956a] text-white text-xs font-bold shadow-md transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>+ Add Category</span>
        </button>
      </div>

      {/* 4 Summary Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              TOTAL CATEGORIES
            </span>
            <Layers className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-xl font-bold text-[#111827] mt-2">{totalCategories}</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              MAIN DEPARTMENTS
            </span>
            <FolderTree className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-xl font-bold text-[#111827] mt-2">{mainDepartments}</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              SUBCATEGORIES
            </span>
            <Layers className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-xl font-bold text-[#111827] mt-2">{subCategories}</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              ACTIVE
            </span>
            <Package className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-xl font-bold text-[#111827] mt-2">
            {categories.filter((c) => c.isActive).length}
          </p>
        </div>
      </div>

      {/* Categories Table Card */}
      <div className="rounded-2xl bg-white border border-[#E5E7EB] overflow-hidden shadow-sm">
        <div className="p-5 border-b border-[#E5E7EB]">
          <h2 className="text-lg font-serif font-bold text-[#111827]">
            Category Taxonomy & Structure
          </h2>
        </div>

        <div className="overflow-x-auto">
          {categories.length === 0 ? (
            <EmptyState
              icon={FolderTree}
              title="No Categories Found"
              description="You haven't created any categories yet. Add your first category to start organizing your products."
              actionLabel="Add Category"
              onAction={handleAddCategory}
              className="border-0 bg-transparent py-16"
            />
          ) : (
            <table className="w-full text-left text-xs text-[#6B7280]">
              <thead className="bg-[#F9FAFB] text-[10px] font-bold uppercase tracking-wider text-[#6B7280] border-b border-[#E5E7EB]">
                <tr>
                  <th className="px-6 py-3.5">CATEGORY HIERARCHY</th>
                  <th className="px-6 py-3.5">SLUG</th>
                  <th className="px-6 py-3.5">ORDER</th>
                  <th className="px-6 py-3.5">STATUS</th>
                  <th className="px-6 py-3.5 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {paginatedCategories.map((cat) => {
                  const parentCat = cat.parentId
                    ? categories.find((c) => c.id === cat.parentId)
                    : null;
                  const parentName = parentCat?.name;

                  return (
                    <tr key={cat.id} className="hover:bg-[#F9FAFB] transition-colors">
                      {/* Name & Lineage */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs shrink-0 ${
                              parentName
                                ? 'bg-gray-100 text-[#6B7280] border border-gray-200'
                                : 'bg-amber-50 text-amber-600 border border-amber-100'
                            }`}
                          >
                            {parentName ? (
                              <FolderTree className="w-3.5 h-3.5" />
                            ) : (
                              <Layers className="w-3.5 h-3.5" />
                            )}
                          </div>
                          <div>
                            <span className="font-bold text-[#111827]">{cat.name}</span>
                            {parentName && (
                              <span className="ml-2 inline-block px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#F3F4F6] text-[#6B7280] border border-[#E5E7EB]">
                                Sub of {parentName}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Slug */}
                      <td className="px-6 py-4 font-mono text-[11px] text-[#6B7280]">
                        /{cat.slug}
                      </td>

                      {/* Order */}
                      <td className="px-6 py-4">
                        <span className="font-mono text-xs text-[#6B7280] bg-white px-2 py-1 rounded border border-[#E5E7EB]">
                          #{cat.sortOrder}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleToggleStatus(cat.id, cat.isActive)}
                          disabled={toggleStatusMutation.isPending}
                          className="cursor-pointer"
                        >
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                              cat.isActive
                                ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                                : 'bg-gray-100 text-gray-500 border-gray-200'
                            }`}
                          >
                            {cat.isActive ? 'Active' : 'Hidden'}
                          </span>
                        </button>
                      </td>

                      {/* Action */}
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEditCategory(cat)}
                            className="p-1.5 text-[#6B7280] hover:text-[#111827] hover:bg-[#E5E7EB] rounded-lg transition-colors cursor-pointer"
                            title="Edit Category"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setCategoryToDelete(cat)}
                            className="p-1.5 text-rose-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                            title="Delete Category"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-6 py-4 border-t border-[#E5E7EB] bg-white select-none">
            <div className="text-xs text-[#6B7280]">
              Showing <span className="font-bold text-[#111827]">{(activePage - 1) * itemsPerPage + 1}</span> to{' '}
              <span className="font-bold text-[#111827]">
                {Math.min(activePage * itemsPerPage, categories.length)}
              </span>{' '}
              of <span className="font-bold text-[#111827]">{categories.length}</span> categories
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={activePage === 1}
                className="px-3 py-1.5 rounded-lg border border-[#E5E7EB] text-xs font-bold text-[#4B5563] bg-white hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none transition-all cursor-pointer"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-8 h-8 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activePage === pageNum
                      ? 'bg-[#C8A97E] text-white shadow-sm'
                      : 'border border-[#E5E7EB] text-[#4B5563] bg-white hover:bg-gray-50'
                  }`}
                >
                  {pageNum}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={activePage === totalPages}
                className="px-3 py-1.5 rounded-lg border border-[#E5E7EB] text-xs font-bold text-[#4B5563] bg-white hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none transition-all cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add/Edit Category Drawer */}
      <CategoryFormDrawer
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        categories={categories}
        editCategory={editCategory}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!categoryToDelete}
        onClose={() => setCategoryToDelete(null)}
        onConfirm={handleDeleteCategory}
        title="Delete Category"
        message={`Are you sure you want to delete "${categoryToDelete?.name}"? This action cannot be undone.`}
        confirmText="Delete"
      />
    </div>
  );
};

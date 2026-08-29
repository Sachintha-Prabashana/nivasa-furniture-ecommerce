import React, { useEffect, useState } from 'react';
import {
  Package,
  Plus,
  Edit2,
  Trash2,
  AlertCircle,
  Tag,
  CheckCircle2,
  Box,
  Loader2,
} from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { EmptyState } from '../../components/common/admin/EmptyState';
import { ProductFormDrawer } from '../../components/common/admin/ProductFormDrawer';
import { useCategories } from '../../hooks/useCategories';
import { useProducts, useDeleteProduct, useUpdateProduct } from '../../hooks/useProducts';
import { useNotificationSettings } from '../../hooks/useSettings';
import { ConfirmModal } from '../../components/common/admin/ConfirmModal';
import type { Product } from '../../types/product.types';
import { toast } from 'sonner';

export const AdminProducts: React.FC = () => {
  const location = useLocation();
  const { data: products = [], isLoading, isError, error } = useProducts();
  const deleteMutation = useDeleteProduct();
  const updateMutation = useUpdateProduct();
  const { data: categories = [] } = useCategories();
  const { data: notificationSettings } = useNotificationSettings();
  const [isAddDrawerOpen, setIsAddDrawerOpen] = useState(
    Boolean(location.state?.openAddDrawer)
  );
  const [filterType, setFilterType] = useState<'all' | 'low-stock'>(
    location.state?.filter === 'low-stock' ? 'low-stock' : 'all'
  );
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>(undefined);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);

  useEffect(() => {
    if (location.state?.openAddDrawer) {
      // Optional: Clean up the state so refreshing doesn't reopen it
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const handleDeleteProduct = () => {
    if (productToDelete) {
      deleteMutation.mutate(productToDelete.id, {
        onSuccess: () => {
          toast.success(`Product "${productToDelete.name}" deleted successfully!`);
          setProductToDelete(null);
        },
        onError: (err) => {
          toast.error(err.message || 'Failed to delete product.');
        },
      });
    }
  };

  const handleToggleStatus = (id: string, currentStatus: boolean) => {
    updateMutation.mutate(
      { id, data: { isActive: !currentStatus } },
      {
        onSuccess: () => {
          toast.success('Product visibility status updated!');
        },
        onError: (err) => {
          toast.error(err.message || 'Failed to update product status.');
        },
      }
    );
  };

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // ─── Loading State ───────────────────────────────────────
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-[#C8A97E] animate-spin" />
          <p className="text-sm text-[#6B7280] font-medium">Loading products...</p>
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
            {error?.message || 'Failed to load products'}
          </p>
        </div>
      </div>
    );
  }

  const lowStockThreshold = notificationSettings?.lowStockThreshold ?? 5;

  const filteredProducts = products.filter(p => {
    if (filterType === 'low-stock') {
      return p.stockCount <= lowStockThreshold;
    }
    return true;
  });

  const totalProducts = products.length;
  const activeProducts = products.filter(p => p.isActive).length;
  const lowStock = products.filter(p => p.stockCount > 0 && p.stockCount <= lowStockThreshold).length;
  const outOfStock = products.filter(p => p.stockCount === 0).length;

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const activePage = Math.min(currentPage, totalPages || 1);
  const paginatedProducts = filteredProducts.slice(
    (activePage - 1) * itemsPerPage,
    activePage * itemsPerPage
  );

  const openDrawerForNew = () => {
    setSelectedProduct(undefined);
    setIsAddDrawerOpen(true);
  };

  const openDrawerForEdit = (product: Product) => {
    setSelectedProduct(product);
    setIsAddDrawerOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-[#111827] tracking-wide">
            Product Catalog
          </h1>
          <p className="text-xs text-[#6B7280] mt-1">
            Manage your furniture inventory, pricing, and stock levels.
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={openDrawerForNew}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C8A97E] hover:bg-[#b5956a] text-white text-xs font-bold shadow-md transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>+ Add Product</span>
        </button>
      </div>

      {/* 4 Summary Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              TOTAL PRODUCTS
            </span>
            <Package className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-xl font-bold text-[#111827] mt-2">{totalProducts}</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              ACTIVE LISTINGS
            </span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="text-xl font-bold text-[#111827] mt-2">{activeProducts}</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              LOW STOCK
            </span>
            <AlertCircle className="w-4 h-4 text-orange-500" />
          </div>
          <p className="text-xl font-bold text-[#111827] mt-2">{lowStock}</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              OUT OF STOCK
            </span>
            <Box className="w-4 h-4 text-rose-600" />
          </div>
          <p className="text-xl font-bold text-[#111827] mt-2">{outOfStock}</p>
        </div>
      </div>

      {/* Products Table Card */}
      <div className="rounded-2xl bg-white border border-[#E5E7EB] overflow-hidden shadow-sm">
        <div className="p-5 border-b border-[#E5E7EB] flex items-center justify-between">
          <h2 className="text-lg font-serif font-bold text-[#111827]">
            {filterType === 'low-stock' ? 'Low Stock Products' : 'All Products'}
          </h2>
          {filterType === 'low-stock' && (
            <button
              onClick={() => setFilterType('all')}
              className="text-xs font-bold text-[#C8A97E] hover:text-[#A68A61] transition-colors cursor-pointer"
            >
              Clear Filter
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          {filteredProducts.length === 0 ? (
            <EmptyState
              icon={Package}
              title={filterType === 'low-stock' ? "No Low Stock Products" : "No Products Found"}
              description={filterType === 'low-stock' ? "All products have sufficient stock levels." : "Your inventory is currently empty. Add your first product to get started."}
              actionLabel={filterType === 'low-stock' ? "Clear Filter" : "Add Product"}
              onAction={filterType === 'low-stock' ? () => setFilterType('all') : openDrawerForNew}
              className="border-0 bg-transparent py-16"
            />
          ) : (
            <table className="w-full text-left text-xs text-[#6B7280]">
              <thead className="bg-[#F9FAFB] text-[10px] font-bold uppercase tracking-wider text-[#6B7280] border-b border-[#E5E7EB]">
                <tr>
                  <th className="px-6 py-3.5">PRODUCT</th>
                  <th className="px-6 py-3.5">CATEGORY</th>
                  <th className="px-6 py-3.5">PRICE</th>
                  <th className="px-6 py-3.5">STOCK</th>
                  <th className="px-6 py-3.5">STATUS</th>
                  <th className="px-6 py-3.5 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {paginatedProducts.map((prod) => {
                  const cat = categories.find(c => c.id === prod.categoryId);
                  const isOutOfStock = prod.stockCount === 0;
                  const isLowStock = prod.stockCount > 0 && prod.stockCount <= lowStockThreshold;

                  return (
                    <tr key={prod.id} className="hover:bg-[#F9FAFB] transition-colors">
                      {/* Product Details */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#E5E7EB] bg-gray-50 shrink-0">
                            {prod.images.length > 0 ? (
                              <img src={prod.images[0]} alt={prod.name} className="w-full h-full object-cover" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-300">
                                <Package className="w-5 h-5" />
                              </div>
                            )}
                          </div>
                          <div>
                            <span className="font-bold text-[#111827] block">{prod.name}</span>
                            <span className="font-mono text-[10px] text-[#6B7280]">{prod.itemCode}</span>
                            {prod.isNewArrival && (
                              <span className="ml-2 inline-block px-1.5 py-0.5 rounded text-[9px] font-bold bg-amber-50 text-amber-600 border border-amber-200 uppercase">
                                New
                              </span>
                            )}
                            {prod.isFav && (
                              <span className="ml-1 inline-block px-1.5 py-0.5 rounded text-[9px] font-bold bg-rose-50 text-rose-500 border border-rose-200 uppercase">
                                ♥ Fav
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-4 font-medium text-[#111827]">
                        {cat ? (
                          <div className="flex items-center gap-1.5">
                            <Tag className="w-3 h-3 text-[#6B7280]" />
                            {cat.name}
                          </div>
                        ) : 'Uncategorized'}
                      </td>

                      {/* Price */}
                      <td className="px-6 py-4 font-semibold text-[#111827]">
                        Rs. {prod.price.toLocaleString()}
                      </td>

                      {/* Stock */}
                      <td className="px-6 py-4">
                        <span className={`inline-block px-2.5 py-1 rounded-md text-[11px] font-bold border ${
                          isOutOfStock 
                            ? 'bg-rose-50 text-rose-600 border-rose-200' 
                            : isLowStock 
                            ? 'bg-orange-50 text-orange-600 border-orange-200'
                            : 'bg-[#F3F4F6] text-[#111827] border-[#E5E7EB]'
                        }`}>
                          {prod.stockCount} in stock
                        </span>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleToggleStatus(prod.id, prod.isActive)}
                          disabled={updateMutation.isPending}
                          className="cursor-pointer disabled:opacity-50"
                        >
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                              prod.isActive
                                ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                                : 'bg-gray-100 text-gray-500 border-gray-200'
                            }`}
                          >
                            {prod.isActive ? 'Active' : 'Hidden'}
                          </span>
                        </button>
                      </td>

                      {/* Action */}
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openDrawerForEdit(prod)}
                            className="p-1.5 text-[#6B7280] hover:text-[#111827] hover:bg-[#E5E7EB] rounded-lg transition-colors cursor-pointer"
                            title="Edit Product"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => setProductToDelete(prod)}
                            className="p-1.5 text-rose-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                            title="Delete Product"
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
                {Math.min(activePage * itemsPerPage, products.length)}
              </span>{' '}
              of <span className="font-bold text-[#111827]">{products.length}</span> products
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

      {/* Product Drawer */}
      <ProductFormDrawer
        isOpen={isAddDrawerOpen}
        onClose={() => setIsAddDrawerOpen(false)}
        categories={categories}
        initialData={selectedProduct}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!productToDelete}
        onClose={() => setProductToDelete(null)}
        onConfirm={handleDeleteProduct}
        title="Delete Product"
        message={`Are you sure you want to delete "${productToDelete?.name}"? This action cannot be undone.`}
        confirmText="Delete"
      />
    </div>
  );
};

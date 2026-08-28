import React, { useState } from 'react';
import {
  Megaphone,
  Plus,
  Edit2,
  Trash2,
  Smartphone,
  Monitor,
} from 'lucide-react';
import { EmptyState } from '../../components/common/admin/EmptyState';
import { BannerFormDrawer } from '../../components/common/admin/BannerFormDrawer';
import { ConfirmModal } from '../../components/common/admin/ConfirmModal';
import { mockBanners } from '../../data/mockBanners';
import type { Banner } from '../../types/banner.types';

export const AdminBanners: React.FC = () => {
  const [banners, setBanners] = useState<Banner[]>(mockBanners);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedBanner, setSelectedBanner] = useState<Banner | undefined>(undefined);
  const [bannerToDelete, setBannerToDelete] = useState<Banner | null>(null);

  const totalBanners = banners.length;
  const activeBanners = banners.filter((b) => b.isActive).length;
  const heroBanners = banners.filter((b) => b.type === 'hero').length;

  const handleToggleStatus = (id: string) => {
    setBanners((prev) =>
      prev.map((b) => (b.id === id ? { ...b, isActive: !b.isActive } : b))
    );
  };

  const openDrawerForNew = () => {
    setSelectedBanner(undefined);
    setIsDrawerOpen(true);
  };

  const openDrawerForEdit = (banner: Banner) => {
    setSelectedBanner(banner);
    setIsDrawerOpen(true);
  };

  const handleDeleteBanner = () => {
    if (bannerToDelete) {
      setBanners((prev) => prev.filter((b) => b.id !== bannerToDelete.id));
      setBannerToDelete(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-[#111827] tracking-wide">
            Promotional Banners
          </h1>
          <p className="text-xs text-[#6B7280] mt-1">
            Manage homepage sliders, promotional strips, and category banners.
          </p>
        </div>

        {/* Action Button */}
        <button
          onClick={openDrawerForNew}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C8A97E] hover:bg-[#b5956a] text-white text-xs font-bold shadow-md transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>+ Add Banner</span>
        </button>
      </div>

      {/* Summary Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              Total Banners
            </span>
            <div className="w-6 h-6 rounded-md bg-[#F3F4F6] flex items-center justify-center">
              <Megaphone className="w-3.5 h-3.5 text-[#4B5563]" />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#111827] mt-3">{totalBanners}</p>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              Active Banners
            </span>
            <div className="w-6 h-6 rounded-md bg-emerald-50 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#111827] mt-3">{activeBanners}</p>
        </div>
        <div className="p-4 rounded-2xl bg-white border border-[#E5E7EB] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              Hero Banners
            </span>
            <div className="w-6 h-6 rounded-md bg-indigo-50 flex items-center justify-center">
              <Monitor className="w-3.5 h-3.5 text-indigo-500" />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#111827] mt-3">{heroBanners}</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden flex flex-col">
        {/* Toolbar */}
        <div className="p-4 border-b border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50/50">
          <div className="relative max-w-md w-full">
            <input
              type="text"
              placeholder="Search banners by title..."
              className="w-full pl-10 pr-4 py-2 bg-white rounded-xl border border-[#E5E7EB] text-sm focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all"
            />
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Banners Grid */}
        <div className="p-6">
          {banners.length === 0 ? (
            <EmptyState
              icon={Megaphone}
              title="No banners found"
              description="Get started by creating your first promotional banner."
              actionLabel="Add Banner"
              onAction={openDrawerForNew}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {banners.map((banner) => (
                <div key={banner.id} className="group relative bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden hover:shadow-md transition-all flex flex-col">
                  {/* Image Preview Area */}
                  <div className="relative aspect-[21/9] bg-gray-100 border-b border-[#E5E7EB]">
                    <img 
                      src={banner.imageUrl} 
                      alt={banner.title} 
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Status Badge overlays image */}
                    <div className="absolute top-3 left-3">
                      <button
                        onClick={() => handleToggleStatus(banner.id)}
                        title="Click to toggle status"
                        className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider backdrop-blur-md shadow-sm transition-transform hover:scale-105 ${
                          banner.isActive 
                            ? 'bg-emerald-500/90 text-white' 
                            : 'bg-white/90 text-gray-600'
                        }`}
                      >
                        {banner.isActive ? 'Active' : 'Hidden'}
                      </button>
                    </div>

                    {/* Action buttons overlay */}
                    <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => openDrawerForEdit(banner)}
                        className="p-2 bg-white/95 hover:bg-white text-gray-700 rounded-lg shadow-sm backdrop-blur-sm transition-all"
                        title="Edit Banner"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setBannerToDelete(banner)}
                        className="p-2 bg-white/95 hover:bg-white text-rose-600 rounded-lg shadow-sm backdrop-blur-sm transition-all"
                        title="Delete Banner"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Banner Details */}
                  <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="text-base font-bold text-[#111827] line-clamp-1">{banner.title}</h3>
                        <span className="shrink-0 text-[10px] font-semibold text-[#6B7280] uppercase bg-gray-100 px-2 py-0.5 rounded">
                          {banner.type}
                        </span>
                      </div>
                      {banner.subtitle && (
                        <p className="text-xs text-[#6B7280] line-clamp-1 mb-3">{banner.subtitle}</p>
                      )}
                      <div className="flex items-center gap-1.5 text-xs text-blue-600 truncate">
                        <span className="font-medium truncate">Link:</span>
                        <a href="#" className="truncate hover:underline">{banner.linkUrl}</a>
                      </div>
                    </div>

                    {/* Footer Info */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100 mt-auto">
                      <div className="flex items-center gap-2">
                        {banner.mobileImageUrl ? (
                          <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded">
                            <Smartphone className="w-3 h-3" /> Mobile Optimized
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 text-[10px] text-gray-500 font-semibold bg-gray-50 px-1.5 py-0.5 rounded">
                            <Monitor className="w-3 h-3" /> Desktop Only
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                         <span className="text-[10px] font-bold text-gray-500 uppercase">Order: {banner.order}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Form Drawer */}
      <BannerFormDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        initialData={selectedBanner}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={!!bannerToDelete}
        onClose={() => setBannerToDelete(null)}
        onConfirm={handleDeleteBanner}
        title="Delete Banner"
        message={`Are you sure you want to delete "${bannerToDelete?.title}"? This action cannot be undone.`}
        confirmText="Delete"
      />
    </div>
  );
};

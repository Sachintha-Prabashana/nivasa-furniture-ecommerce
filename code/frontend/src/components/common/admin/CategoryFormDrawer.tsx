import React from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '../../ui/sheet';

interface DemoCategory {
  id: number;
  name: string;
  slug: string;
  parentName?: string;
}

interface CategoryFormDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  categories: DemoCategory[];
}

export const CategoryFormDrawer: React.FC<CategoryFormDrawerProps> = ({
  isOpen,
  onClose,
  categories,
}) => {
  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="right" className="w-full max-w-[440px] sm:max-w-[440px] p-0 flex flex-col bg-white">
        <SheetHeader className="px-6 py-5 border-b border-[#E5E7EB] shrink-0 text-left">
          <SheetTitle className="text-xl font-serif font-bold text-[#111827]">
            Add New Category
          </SheetTitle>
          <SheetDescription className="sr-only">
            Fill in the details below to create a new category.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-6">
          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-[#111827]">
                Category Name
              </label>
              <input
                type="text"
                placeholder="e.g. Living Room"
                className="w-full px-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all placeholder:text-[#9CA3AF]"
                required
              />
            </div>

            {/* Slug */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-[#111827]">
                URL Slug
              </label>
              <input
                type="text"
                placeholder="e.g. living-room"
                className="w-full px-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all placeholder:text-[#9CA3AF]"
                required
              />
            </div>

            {/* Parent Category */}
            <div className="space-y-1.5">
              <label className="text-sm font-semibold text-[#111827]">
                Parent Category <span className="text-[#6B7280] font-normal">(Optional)</span>
              </label>
              <select className="w-full px-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all cursor-pointer">
                <option value="">None (Top Level Category)</option>
                {categories.filter(c => !c.parentName).map(mainCat => (
                  <option key={mainCat.id} value={mainCat.id}>{mainCat.name}</option>
                ))}
              </select>
            </div>

            {/* Status */}
            <div className="space-y-1.5 pt-2">
              <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl border border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors">
                <input type="checkbox" className="w-4 h-4 rounded text-[#C8A97E] focus:ring-[#C8A97E]/30 border-[#E5E7EB] cursor-pointer" defaultChecked />
                <span className="text-sm font-medium text-[#111827]">Active (Visible to customers)</span>
              </label>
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
                className="px-5 py-2.5 text-sm font-bold text-white bg-[#C8A97E] hover:bg-[#b5956a] rounded-xl shadow-sm transition-all cursor-pointer active:scale-[0.98]"
              >
                Create Category
              </button>
            </div>
          </form>
        </div>
      </SheetContent>
    </Sheet>
  );
};

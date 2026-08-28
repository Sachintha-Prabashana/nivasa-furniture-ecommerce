import React, { useState } from 'react';
import { Save, Store, Mail, Phone, MapPin } from 'lucide-react';

export const GeneralSettings: React.FC = () => {
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-serif font-bold text-[#111827]">General Settings</h2>
        <p className="text-sm text-[#6B7280] mt-1">Manage your store's basic information and contact details.</p>
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">
        <div className="p-6 space-y-6">
          
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-2">
              <Store className="w-4 h-4" /> Store Details
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#111827]">Store Name</label>
                <input
                  type="text"
                  defaultValue="Nivasa Furniture"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#111827]">Currency</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all">
                  <option value="LKR">Sri Lankan Rupee (LKR)</option>
                  <option value="USD">US Dollar (USD)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#E5E7EB]">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-2">
              <Mail className="w-4 h-4" /> Contact Information
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#111827]">Support Email</label>
                <input
                  type="email"
                  defaultValue="support@nivasa.lk"
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#111827]">Support Phone</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280]"><Phone className="w-4 h-4" /></span>
                  <input
                    type="tel"
                    defaultValue="+94 77 123 4567"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all"
                  />
                </div>
              </div>
              <div className="sm:col-span-2 space-y-1.5">
                <label className="text-sm font-semibold text-[#111827]">Store Address</label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-[#6B7280]"><MapPin className="w-4 h-4" /></span>
                  <textarea
                    rows={3}
                    defaultValue="123 Furniture Avenue, Colombo 03, Sri Lanka"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all resize-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-gray-50/50 border-t border-[#E5E7EB] flex items-center justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className={`flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white rounded-xl shadow-sm transition-all ${
              isSaved ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-[#C8A97E] hover:bg-[#b5956a]'
            } disabled:opacity-70 disabled:cursor-not-allowed`}
          >
            <Save className="w-4 h-4" />
            {isSaving ? 'Saving...' : isSaved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};

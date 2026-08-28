import React, { useState } from 'react';
import { Save, Mail, Smartphone, AlertTriangle } from 'lucide-react';

export const NotificationSettings: React.FC = () => {
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-serif font-bold text-[#111827]">Notification Settings</h2>
        <p className="text-sm text-[#6B7280] mt-1">Configure automated alerts for admins and customers.</p>
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">
        <div className="p-6 space-y-6">
          
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-2">
              <Mail className="w-4 h-4" /> Email Notifications
            </h3>
            
            <div className="space-y-3">
              <label className="flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB] hover:bg-gray-50 transition-colors cursor-pointer">
                <div>
                  <span className="block text-sm font-semibold text-[#111827]">Order Confirmation (Customer)</span>
                  <span className="block text-xs text-[#6B7280] mt-0.5">Send a receipt email automatically when a customer places an order.</span>
                </div>
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-[#C8A97E] focus:ring-[#C8A97E]/30 border-[#E5E7EB] cursor-pointer" />
              </label>
              
              <label className="flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB] hover:bg-gray-50 transition-colors cursor-pointer">
                <div>
                  <span className="block text-sm font-semibold text-[#111827]">New Order Alert (Admin)</span>
                  <span className="block text-xs text-[#6B7280] mt-0.5">Send an email to the support email address for new orders.</span>
                </div>
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-[#C8A97E] focus:ring-[#C8A97E]/30 border-[#E5E7EB] cursor-pointer" />
              </label>
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#E5E7EB]">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-2">
              <Smartphone className="w-4 h-4" /> SMS Alerts
            </h3>
            
            <div className="space-y-3">
              <label className="flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB] hover:bg-gray-50 transition-colors cursor-pointer">
                <div>
                  <span className="block text-sm font-semibold text-[#111827]">Order Dispatched SMS</span>
                  <span className="block text-xs text-[#6B7280] mt-0.5">Send a text message when the order status changes to Dispatched.</span>
                </div>
                <input type="checkbox" className="w-4 h-4 rounded text-[#C8A97E] focus:ring-[#C8A97E]/30 border-[#E5E7EB] cursor-pointer" />
              </label>
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#E5E7EB]">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Inventory Alerts
            </h3>
            
            <div className="space-y-3">
              <label className="flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB] hover:bg-gray-50 transition-colors cursor-pointer">
                <div>
                  <span className="block text-sm font-semibold text-[#111827]">Low Stock Notification</span>
                  <span className="block text-xs text-[#6B7280] mt-0.5">Send an email alert to admins when a product's inventory falls below a threshold.</span>
                </div>
                <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-[#C8A97E] focus:ring-[#C8A97E]/30 border-[#E5E7EB] cursor-pointer" />
              </label>

              <div className="p-4 rounded-xl border border-[#E5E7EB] bg-gray-50/50 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-sm font-semibold text-[#111827]">Low Stock Threshold</span>
                  <span className="block text-xs text-[#6B7280] mt-0.5">The quantity at which a product is considered low in stock.</span>
                </div>
                <div className="shrink-0 w-24">
                  <input 
                    type="number" 
                    defaultValue={5}
                    min={1}
                    className="w-full px-3 py-2 rounded-lg border border-[#E5E7EB] bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all text-center"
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

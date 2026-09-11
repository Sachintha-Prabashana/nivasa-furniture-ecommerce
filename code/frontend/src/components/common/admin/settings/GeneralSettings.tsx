import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Save, Store, Mail, Phone, MapPin, Loader2, AlertCircle } from 'lucide-react';
import {
  useGeneralSettings,
  useUpdateGeneralSettings,
} from '../../../../hooks/useSettings';
import {
  generalSettingsSchema,
  type GeneralSettingsFormData,
} from '../../../../validation/settings.validation';
import { toast } from 'sonner';

export const GeneralSettings: React.FC = () => {
  const { data: settings, isLoading, isError, error } = useGeneralSettings();
  const updateMutation = useUpdateGeneralSettings();
  const isSaving = updateMutation.isPending;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<GeneralSettingsFormData>({
    resolver: zodResolver(generalSettingsSchema),
    defaultValues: {
      storeName: '',
      currency: '',
      supportEmail: '',
      supportPhone: '',
      storeAddress: '',
    },
  });

  // Sync settings when loaded from DB
  useEffect(() => {
    if (settings) {
      reset({
        storeName: settings.storeName,
        currency: settings.currency,
        supportEmail: settings.supportEmail,
        supportPhone: settings.supportPhone,
        storeAddress: settings.storeAddress,
      });
    }
  }, [settings, reset]);

  const onSubmit = (data: GeneralSettingsFormData) => {
    updateMutation.mutate(data, {
      onSuccess: () => {
        toast.success('General settings updated successfully!');
      },
      onError: (err) => {
        toast.error(err.message || 'Failed to update settings.');
      },
    });
  };

  // ─── Loading State ───────────────────────────────────────
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-[#C8A97E] animate-spin" />
          <p className="text-sm text-[#6B7280] font-medium">Loading store settings...</p>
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
            {error?.message || 'Failed to load store settings'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-serif font-bold text-[#111827]">General Settings</h2>
        <p className="text-sm text-[#6B7280] mt-1">Manage your store's basic information and contact details.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">
        <div className="p-6 space-y-6">
          
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-2">
              <Store className="w-4 h-4" /> Store Details
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#111827]">Store Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Nivasa Furniture"
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all ${
                    errors.storeName ? 'border-rose-400' : 'border-[#E5E7EB]'
                  }`}
                  {...register('storeName')}
                />
                {errors.storeName && <p className="text-xs text-rose-500">{errors.storeName.message}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#111827]">Currency *</label>
                <select
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all cursor-pointer ${
                    errors.currency ? 'border-rose-400' : 'border-[#E5E7EB]'
                  }`}
                  {...register('currency')}
                >
                  <option value="LKR">Sri Lankan Rupee (LKR)</option>
                  <option value="USD">US Dollar (USD)</option>
                </select>
                {errors.currency && <p className="text-xs text-rose-500">{errors.currency.message}</p>}
              </div>

            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#E5E7EB]">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-2">
              <Mail className="w-4 h-4" /> Contact Information
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#111827]">Support Email *</label>
                <input
                  type="email"
                  placeholder="e.g. support@nivasa.lk"
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all ${
                    errors.supportEmail ? 'border-rose-400' : 'border-[#E5E7EB]'
                  }`}
                  {...register('supportEmail')}
                />
                {errors.supportEmail && <p className="text-xs text-rose-500">{errors.supportEmail.message}</p>}
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#111827]">Support Phone *</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280]"><Phone className="w-4 h-4" /></span>
                  <input
                    type="tel"
                    placeholder="e.g. +94 77 123 4567"
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all ${
                      errors.supportPhone ? 'border-rose-400' : 'border-[#E5E7EB]'
                    }`}
                    {...register('supportPhone')}
                  />
                </div>
                {errors.supportPhone && <p className="text-xs text-rose-500 mt-1">{errors.supportPhone.message}</p>}
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <label className="text-sm font-semibold text-[#111827]">Store Address *</label>
                <div className="relative">
                  <span className="absolute left-4 top-3 text-[#6B7280]"><MapPin className="w-4 h-4" /></span>
                  <textarea
                    rows={3}
                    placeholder="Enter store physical address..."
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all resize-none ${
                      errors.storeAddress ? 'border-rose-400' : 'border-[#E5E7EB]'
                    }`}
                    {...register('storeAddress')}
                  />
                </div>
                {errors.storeAddress && <p className="text-xs text-rose-500">{errors.storeAddress.message}</p>}
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-gray-50/50 border-t border-[#E5E7EB] flex items-center justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white rounded-xl shadow-sm transition-all bg-[#C8A97E] hover:bg-[#b5956a] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save Changes</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

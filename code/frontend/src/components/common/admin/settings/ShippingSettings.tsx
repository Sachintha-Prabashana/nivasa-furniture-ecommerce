import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Save, Truck, Map, Loader2, AlertCircle } from 'lucide-react';
import { useShippingSettings, useUpdateShippingSettings } from '../../../../hooks/useSettings';
import { shippingSettingsSchema, type ShippingSettingsFormData } from '../../../../validation/settings.validation';
import { toast } from 'sonner';

export const ShippingSettings: React.FC = () => {
  const { data: settings, isLoading, isError, error } = useShippingSettings();
  const updateMutation = useUpdateShippingSettings();
  const isSaving = updateMutation.isPending;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ShippingSettingsFormData>({
    resolver: zodResolver(shippingSettingsSchema),
    defaultValues: {
      localFlatRate: 0,
      localEstTime: '',
      outstationFlatRate: 0,
      outstationEstTime: '',
    },
  });

  useEffect(() => {
    if (settings) {
      reset({
        localFlatRate: settings.localFlatRate,
        localEstTime: settings.localEstTime,
        outstationFlatRate: settings.outstationFlatRate,
        outstationEstTime: settings.outstationEstTime,
      });
    }
  }, [settings, reset]);

  const onSubmit = (data: ShippingSettingsFormData) => {
    updateMutation.mutate(data, {
      onSuccess: () => {
        toast.success('Shipping settings updated successfully!');
      },
      onError: (err) => {
        toast.error(err.message || 'Failed to update shipping settings.');
      },
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-[#C8A97E] animate-spin" />
          <p className="text-sm text-[#6B7280] font-medium">Loading shipping settings...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3 text-center">
          <AlertCircle className="w-8 h-8 text-rose-500" />
          <p className="text-sm text-rose-600 font-medium">
            {error?.message || 'Failed to load shipping settings'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-serif font-bold text-[#111827]">Shipping Settings</h2>
        <p className="text-sm text-[#6B7280] mt-1">Configure your delivery zones, rates, and estimated times.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">
        <div className="p-6 space-y-6">
          
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-2">
              <Map className="w-4 h-4" /> Local Delivery (Colombo)
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#111827]">Flat Rate (LKR)</label>
                <input
                  type="number"
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all ${
                    errors.localFlatRate ? 'border-rose-400' : 'border-[#E5E7EB]'
                  }`}
                  {...register('localFlatRate', { valueAsNumber: true })}
                />
                {errors.localFlatRate && <p className="text-xs text-rose-500">{errors.localFlatRate.message}</p>}
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#111827]">Estimated Time</label>
                <input
                  type="text"
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all ${
                    errors.localEstTime ? 'border-rose-400' : 'border-[#E5E7EB]'
                  }`}
                  {...register('localEstTime')}
                />
                {errors.localEstTime && <p className="text-xs text-rose-500">{errors.localEstTime.message}</p>}
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#E5E7EB]">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-2">
              <Truck className="w-4 h-4" /> Outstation Delivery
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#111827]">Flat Rate (LKR)</label>
                <input
                  type="number"
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all ${
                    errors.outstationFlatRate ? 'border-rose-400' : 'border-[#E5E7EB]'
                  }`}
                  {...register('outstationFlatRate', { valueAsNumber: true })}
                />
                {errors.outstationFlatRate && <p className="text-xs text-rose-500">{errors.outstationFlatRate.message}</p>}
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-semibold text-[#111827]">Estimated Time</label>
                <input
                  type="text"
                  className={`w-full px-4 py-2.5 rounded-xl border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all ${
                    errors.outstationEstTime ? 'border-rose-400' : 'border-[#E5E7EB]'
                  }`}
                  {...register('outstationEstTime')}
                />
                {errors.outstationEstTime && <p className="text-xs text-rose-500">{errors.outstationEstTime.message}</p>}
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


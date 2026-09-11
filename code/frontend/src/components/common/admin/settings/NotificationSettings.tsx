import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Save, Mail, Smartphone, AlertTriangle, Loader2, AlertCircle } from 'lucide-react';
import { useNotificationSettings, useUpdateNotificationSettings } from '../../../../hooks/useSettings';
import { notificationSettingsSchema, type NotificationSettingsFormData } from '../../../../validation/settings.validation';
import { toast } from 'sonner';

export const NotificationSettings: React.FC = () => {
  const { data: settings, isLoading, isError, error } = useNotificationSettings();
  const updateMutation = useUpdateNotificationSettings();
  const isSaving = updateMutation.isPending;

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NotificationSettingsFormData>({
    resolver: zodResolver(notificationSettingsSchema),
    defaultValues: {
      customerOrderEmail: true,
      adminOrderEmail: true,
      orderDispatchedSms: false,
      lowStockEmail: true,
      lowStockThreshold: 5,
    },
  });

  useEffect(() => {
    if (settings) {
      reset({
        customerOrderEmail: settings.customerOrderEmail,
        adminOrderEmail: settings.adminOrderEmail,
        orderDispatchedSms: settings.orderDispatchedSms,
        lowStockEmail: settings.lowStockEmail,
        lowStockThreshold: settings.lowStockThreshold,
      });
    }
  }, [settings, reset]);

  const onSubmit = (data: NotificationSettingsFormData) => {
    updateMutation.mutate(data, {
      onSuccess: () => {
        toast.success('Notification settings updated successfully!');
      },
      onError: (err) => {
        toast.error(err.message || 'Failed to update notification settings.');
      },
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-[#C8A97E] animate-spin" />
          <p className="text-sm text-[#6B7280] font-medium">Loading notification settings...</p>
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
            {error?.message || 'Failed to load notification settings'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-serif font-bold text-[#111827]">Notification Settings</h2>
        <p className="text-sm text-[#6B7280] mt-1">Configure automated alerts for admins and customers.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">
        <div className="p-6 space-y-6">
          
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-2">
              <Mail className="w-4 h-4" /> Email Notifications
            </h3>
            
            <div className="space-y-3">
              <Controller
                name="customerOrderEmail"
                control={control}
                render={({ field }) => (
                  <label className="flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB] hover:bg-gray-50 transition-colors cursor-pointer">
                    <div>
                      <span className="block text-sm font-semibold text-[#111827]">Order Confirmation (Customer)</span>
                      <span className="block text-xs text-[#6B7280] mt-0.5">Send a receipt email automatically when a customer places an order.</span>
                    </div>
                    <input 
                      type="checkbox" 
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      className="w-4 h-4 rounded text-[#C8A97E] focus:ring-[#C8A97E]/30 border-[#E5E7EB] cursor-pointer" 
                    />
                  </label>
                )}
              />
              
              <Controller
                name="adminOrderEmail"
                control={control}
                render={({ field }) => (
                  <label className="flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB] hover:bg-gray-50 transition-colors cursor-pointer">
                    <div>
                      <span className="block text-sm font-semibold text-[#111827]">New Order Alert (Admin)</span>
                      <span className="block text-xs text-[#6B7280] mt-0.5">Send an email to the support email address for new orders.</span>
                    </div>
                    <input 
                      type="checkbox" 
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      className="w-4 h-4 rounded text-[#C8A97E] focus:ring-[#C8A97E]/30 border-[#E5E7EB] cursor-pointer" 
                    />
                  </label>
                )}
              />
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#E5E7EB]">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-2">
              <Smartphone className="w-4 h-4" /> SMS Alerts
            </h3>
            
            <div className="space-y-3">
              <Controller
                name="orderDispatchedSms"
                control={control}
                render={({ field }) => (
                  <label className="flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB] hover:bg-gray-50 transition-colors cursor-pointer">
                    <div>
                      <span className="block text-sm font-semibold text-[#111827]">Order Dispatched SMS</span>
                      <span className="block text-xs text-[#6B7280] mt-0.5">Send a text message when the order status changes to Dispatched.</span>
                    </div>
                    <input 
                      type="checkbox" 
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      className="w-4 h-4 rounded text-[#C8A97E] focus:ring-[#C8A97E]/30 border-[#E5E7EB] cursor-pointer" 
                    />
                  </label>
                )}
              />
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#E5E7EB]">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> Inventory Alerts
            </h3>
            
            <div className="space-y-3">
              <Controller
                name="lowStockEmail"
                control={control}
                render={({ field }) => (
                  <label className="flex items-center justify-between p-4 rounded-xl border border-[#E5E7EB] hover:bg-gray-50 transition-colors cursor-pointer">
                    <div>
                      <span className="block text-sm font-semibold text-[#111827]">Low Stock Notification</span>
                      <span className="block text-xs text-[#6B7280] mt-0.5">Send an email alert to admins when a product's inventory falls below a threshold.</span>
                    </div>
                    <input 
                      type="checkbox" 
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      className="w-4 h-4 rounded text-[#C8A97E] focus:ring-[#C8A97E]/30 border-[#E5E7EB] cursor-pointer" 
                    />
                  </label>
                )}
              />

              <div className="p-4 rounded-xl border border-[#E5E7EB] bg-gray-50/50 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-sm font-semibold text-[#111827]">Low Stock Threshold</span>
                  <span className="block text-xs text-[#6B7280] mt-0.5">The quantity at which a product is considered low in stock.</span>
                </div>
                <div className="shrink-0 w-24">
                  <input 
                    type="number" 
                    min={1}
                    className={`w-full px-3 py-2 rounded-lg border bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]/30 focus:border-[#C8A97E] transition-all text-center ${
                      errors.lowStockThreshold ? 'border-rose-400' : 'border-[#E5E7EB]'
                    }`}
                    {...register('lowStockThreshold', { valueAsNumber: true })}
                  />
                  {errors.lowStockThreshold && <p className="text-xs text-rose-500 mt-1">{errors.lowStockThreshold.message}</p>}
                </div>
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


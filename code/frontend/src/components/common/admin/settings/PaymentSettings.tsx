import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Save, CreditCard, Banknote, Loader2, AlertCircle } from 'lucide-react';
import { usePaymentSettings, useUpdatePaymentSettings } from '../../../../hooks/useSettings';
import { paymentSettingsSchema, type PaymentSettingsFormData } from '../../../../validation/settings.validation';
import { toast } from 'sonner';

export const PaymentSettings: React.FC = () => {
  const { data: settings, isLoading, isError, error } = usePaymentSettings();
  const updateMutation = useUpdatePaymentSettings();
  const isSaving = updateMutation.isPending;

  const {
    control,
    handleSubmit,
    reset,
  } = useForm<PaymentSettingsFormData>({
    resolver: zodResolver(paymentSettingsSchema),
    defaultValues: {
      codEnabled: true,
      onlineEnabled: false,
    },
  });

  useEffect(() => {
    if (settings) {
      reset({
        codEnabled: settings.codEnabled,
        onlineEnabled: settings.onlineEnabled,
      });
    }
  }, [settings, reset]);

  const onSubmit = (data: PaymentSettingsFormData) => {
    updateMutation.mutate(data, {
      onSuccess: () => {
        toast.success('Payment settings updated successfully!');
      },
      onError: (err) => {
        toast.error(err.message || 'Failed to update payment settings.');
      },
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-[#C8A97E] animate-spin" />
          <p className="text-sm text-[#6B7280] font-medium">Loading payment settings...</p>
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
            {error?.message || 'Failed to load payment settings'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-serif font-bold text-[#111827]">Payment Settings</h2>
        <p className="text-sm text-[#6B7280] mt-1">Manage accepted payment methods during checkout.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm overflow-hidden">
        <div className="p-6 space-y-6">
          
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-2">
              <Banknote className="w-4 h-4" /> Offline Payments
            </h3>
            
            <div className="flex flex-col gap-3">
              <Controller
                name="codEnabled"
                control={control}
                render={({ field }) => (
                  <label className="flex items-start gap-3 p-4 rounded-xl border border-[#E5E7EB] bg-white hover:bg-gray-50 transition-colors cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      className="mt-1 w-4 h-4 rounded text-[#C8A97E] focus:ring-[#C8A97E]/30 border-[#E5E7EB] cursor-pointer" 
                    />
                    <div>
                      <span className="block text-sm font-semibold text-[#111827]">Cash on Delivery (COD)</span>
                      <span className="block text-xs text-[#6B7280] mt-0.5">Allow customers to pay in cash when the furniture is delivered.</span>
                    </div>
                  </label>
                )}
              />
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#E5E7EB]">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-2">
                <CreditCard className="w-4 h-4" /> Online Payment Gateways
              </h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-600">
                Coming Soon
              </span>
            </div>
            
            <div className="p-4 rounded-xl border border-[#E5E7EB] bg-gray-50/50 opacity-60 pointer-events-none">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-[#111827]">Credit/Debit Cards (Stripe / PayHere)</span>
                <Controller
                  name="onlineEnabled"
                  control={control}
                  render={({ field }) => (
                    <input 
                      type="checkbox" 
                      disabled 
                      checked={field.value}
                      onChange={(e) => field.onChange(e.target.checked)}
                      className="w-4 h-4 rounded border-[#E5E7EB]" 
                    />
                  )}
                />
              </div>
              <p className="text-xs text-[#6B7280]">Integration with online payment processors is currently disabled. This will be available in a future update.</p>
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


import { Link, useLocation } from 'react-router-dom';
import { PATHS } from '@/routes/routePaths';
import { CheckCircle } from 'lucide-react';

export default function CheckoutSuccessPage() {
  const location = useLocation();
  const state = location.state as { orderId?: string; email?: string } | null;

  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-base-100 px-4 py-12">
      <div className="max-w-lg w-full text-center space-y-8 bg-white p-10 rounded-3xl shadow-sm border border-neutral-100">
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-serif font-bold text-[#4a4036]">
            Thank You!
          </h1>
          <p className="text-neutral-600 text-lg">
            Your order has been placed successfully.
          </p>
        </div>

        {state?.orderId && (
          <div className="bg-[#fbfaf9] rounded-2xl p-6 flex flex-col gap-2 border border-[#e8e4dc]">
            <p className="text-sm text-neutral-500 uppercase tracking-wider font-semibold">Order Reference</p>
            <p className="text-2xl font-bold text-[#aa815b]">{state.orderId}</p>
            {state?.email && (
              <p className="text-sm text-neutral-600 mt-2">
                A confirmation email has been sent to <span className="font-medium text-neutral-900">{state.email}</span>
              </p>
            )}
          </div>
        )}

        <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to={PATHS.HOME} 
            className="btn bg-[#4a4036] text-white hover:bg-[#2d2620] rounded-full px-10 py-3 h-auto min-h-0 text-sm font-medium border-none shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

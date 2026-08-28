import { Link } from 'react-router-dom';
import { PATHS } from '@/routes/routePaths';
import { CheckCircle } from 'lucide-react';

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-base-100 px-4">
      <div className="max-w-md w-full text-center space-y-8">
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-serif font-bold text-neutral-900">
            Thank You!
          </h1>
          <p className="text-neutral-600 text-lg">
            Your order has been placed successfully. We will send you an email confirmation shortly.
          </p>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to={PATHS.HOME} 
            className="btn btn-outline border-[#4a4036] text-[#4a4036] hover:bg-[#4a4036] hover:text-white rounded-full px-8"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

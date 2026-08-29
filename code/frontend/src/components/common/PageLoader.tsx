import { Loader2 } from 'lucide-react';

export function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[75vh] w-full bg-base-100">
      <div className="relative flex items-center justify-center">
        {/* Outer subtle ring */}
        <div className="absolute w-16 h-16 border-4 border-[#aa815b]/20 rounded-full"></div>
        {/* Inner spinning ring */}
        <div className="absolute w-16 h-16 border-4 border-transparent border-t-[#4a4036] border-l-[#4a4036] rounded-full animate-spin"></div>
        {/* Center pulsating dot */}
        <div className="w-3 h-3 bg-[#aa815b] rounded-full animate-pulse"></div>
      </div>
    </div>
  );
}

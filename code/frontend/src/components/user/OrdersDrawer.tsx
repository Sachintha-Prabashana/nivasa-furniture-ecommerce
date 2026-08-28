import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '../ui/sheet';
import { useUserOrders } from '../../hooks/useOrders';
import { OrderDetailsDrawer } from './OrderDetailsDrawer';
import { Package, Clock, CheckCircle2, XCircle, ChevronRight } from 'lucide-react';
import { type Order, OrderStatus } from '../../types/order.types';
import { useAuthStore } from '../../stores/auth.store';

interface OrdersDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const statusConfig = {
  [OrderStatus.PENDING]: { icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  [OrderStatus.CONFIRMED]: { icon: CheckCircle2, color: 'text-blue-600', bg: 'bg-blue-50' },
  [OrderStatus.DELIVERED]: { icon: Package, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  [OrderStatus.CANCELLED]: { icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
};

export function OrdersDrawer({ isOpen, onClose }: OrdersDrawerProps) {
  const user = useAuthStore((state) => state.user);
  const { data: orders = [], isLoading } = useUserOrders(user?.id || '');
  
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const formatDate = (isoString: string) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(isoString));
  };

  return (
    <>
      <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
        <SheetContent className="w-full sm:max-w-md overflow-y-auto bg-[#fdfcfb]">
          <SheetHeader className="mb-6 pb-4 border-b border-[#e8e4dc]">
            <SheetTitle className="text-2xl font-serif text-[#4a4036] flex items-center gap-2 mt-4">
              <Package className="w-6 h-6" />
              My Orders
            </SheetTitle>
          </SheetHeader>

          <div className="space-y-4">
            {isLoading ? (
              <div className="flex justify-center p-8">
                <span className="loading loading-spinner loading-md text-[#aa815b]"></span>
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center p-8 text-neutral-500">
                <p>You haven't placed any orders yet.</p>
              </div>
            ) : (
              orders.map((order) => {
                const StatusIcon = statusConfig[order.status]?.icon || Package;
                const statusStyle = statusConfig[order.status];

                return (
                  <button
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    className="w-full text-left bg-white p-4 rounded-xl border border-[#e8e4dc] shadow-sm hover:shadow-md transition-shadow flex items-center justify-between group"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-mono text-sm font-bold text-neutral-800">
                          #{order.id.slice(-6).toUpperCase()}
                        </span>
                        <span className="text-xs text-neutral-400">•</span>
                        <span className="text-xs text-neutral-500">
                          {formatDate(order.createdAt)}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-2 mt-2">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusStyle?.bg} ${statusStyle?.color}`}>
                          <StatusIcon className="w-3 h-3" />
                          {order.status}
                        </span>
                        <span className="font-bold text-sm text-[#4a4036]">
                          LKR {order.grandTotal.toLocaleString()}
                        </span>
                      </div>
                    </div>
                    
                    <ChevronRight className="w-5 h-5 text-neutral-400 group-hover:text-[#aa815b] transition-colors" />
                  </button>
                );
              })
            )}
          </div>
        </SheetContent>
      </Sheet>

      {/* Nested Order Details Drawer */}
      <OrderDetailsDrawer
        order={selectedOrder}
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />
    </>
  );
}

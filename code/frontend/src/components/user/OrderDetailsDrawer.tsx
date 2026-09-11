import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '../ui/sheet';
import { type Order, OrderStatus } from '../../types/order.types';
import { Package, Clock, CheckCircle2, XCircle, MapPin, CreditCard } from 'lucide-react';

interface OrderDetailsDrawerProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
}

const statusConfig = {
  [OrderStatus.PENDING]: { icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  [OrderStatus.CONFIRMED]: { icon: CheckCircle2, color: 'text-blue-600', bg: 'bg-blue-50' },
  [OrderStatus.DELIVERED]: { icon: Package, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  [OrderStatus.CANCELLED]: { icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
};

export function OrderDetailsDrawer({ order, isOpen, onClose }: OrderDetailsDrawerProps) {
  if (!order) return null;

  const StatusIcon = statusConfig[order.status]?.icon || Package;
  const statusStyle = statusConfig[order.status];

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-full sm:max-w-md md:max-w-lg overflow-y-auto bg-[#fdfcfb]">
        <SheetHeader className="mb-6 border-b border-[#e8e4dc] pb-6">
          <SheetTitle className="text-2xl font-serif text-[#4a4036] flex items-center justify-between mt-4">
            Order {order.id}
          </SheetTitle>
          <SheetDescription className="text-neutral-500">
            Placed on {formatDate(order.createdAt)}
          </SheetDescription>
          
          <div className="mt-4 flex items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${statusStyle?.bg} ${statusStyle?.color}`}>
              <StatusIcon className="w-4 h-4" />
              {order.status}
            </span>
          </div>
        </SheetHeader>

        <div className="space-y-8">
          {/* Items List */}
          <section>
            <h3 className="text-sm font-bold text-neutral-800 uppercase tracking-wider mb-4">Items</h3>
            <div className="space-y-4">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex gap-4 items-center p-3 rounded-xl bg-white border border-[#e8e4dc] shadow-sm">
                  <div className="w-16 h-16 bg-neutral-100 rounded-lg overflow-hidden shrink-0">
                    <img 
                      src={item.image || 'https://via.placeholder.com/150?text=Product'} 
                      alt={item.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-neutral-800 text-sm line-clamp-1">{item.name}</h4>
                    <p className="text-xs text-neutral-500 mt-1">Qty: {item.quantity}</p>
                  </div>
                  <div className="font-mono font-bold text-sm">
                    LKR {(item.priceAtPurchase * item.quantity).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Payment & Shipping Summary */}
          <section className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white border border-[#e8e4dc] shadow-sm">
              <div className="flex items-center gap-2 text-neutral-500 mb-2">
                <CreditCard className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-wider">Payment</h3>
              </div>
              <p className="text-sm font-medium text-neutral-800">{order.paymentMethod}</p>
            </div>
            
            <div className="p-4 rounded-xl bg-white border border-[#e8e4dc] shadow-sm">
              <div className="flex items-center gap-2 text-neutral-500 mb-2">
                <MapPin className="w-4 h-4" />
                <h3 className="text-xs font-bold uppercase tracking-wider">Shipping</h3>
              </div>
              <p className="text-sm font-medium text-neutral-800">Standard Delivery</p>
            </div>
          </section>

          {/* Total Summary */}
          <section className="bg-neutral-50 p-4 rounded-xl border border-neutral-200">
            <div className="flex justify-between items-center text-sm mb-2 text-neutral-600">
              <span>Subtotal</span>
              <span>LKR {order.subTotal.toLocaleString()}</span>
            </div>
            {order.grandTotal > order.subTotal && (
              <div className="flex justify-between items-center text-sm mb-2 text-neutral-600">
                <span>Shipping & Fees</span>
                <span>LKR {(order.grandTotal - order.subTotal).toLocaleString()}</span>
              </div>
            )}
            <div className="border-t border-neutral-200 my-2 pt-2 flex justify-between items-center">
              <span className="font-bold text-neutral-800">Grand Total</span>
              <span className="font-mono font-bold text-lg text-[#111827]">
                LKR {order.grandTotal.toLocaleString()}
              </span>
            </div>
          </section>
        </div>
      </SheetContent>
    </Sheet>
  );
}

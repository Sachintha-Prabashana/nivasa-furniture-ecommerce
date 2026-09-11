import React from 'react';
import { 
  X, 
  Package, 
  MapPin, 
  Phone, 
  User, 
  Calendar,
  CreditCard,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { type Order, OrderStatus, type Customer } from '../../../types/order.types';
import { useUpdateOrderStatus } from '../../../hooks/useOrders';
import { toast } from 'sonner';

interface OrderDetailsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
  customerDetails?: Customer;
}

const statusStyles = {
  [OrderStatus.PENDING]: { pillBg: 'bg-amber-50', textColor: 'text-amber-600', borderColor: 'border-amber-200' },
  [OrderStatus.CONFIRMED]: { pillBg: 'bg-blue-50', textColor: 'text-blue-600', borderColor: 'border-blue-200' },
  [OrderStatus.DELIVERED]: { pillBg: 'bg-emerald-50', textColor: 'text-emerald-600', borderColor: 'border-emerald-200' },
  [OrderStatus.CANCELLED]: { pillBg: 'bg-rose-50', textColor: 'text-rose-600', borderColor: 'border-rose-200' },
};

export const OrderDetailsDrawer: React.FC<OrderDetailsDrawerProps> = ({ isOpen, onClose, order, customerDetails }) => {
  const updateMutation = useUpdateOrderStatus();

  const handleUpdateStatus = (status: OrderStatus) => {
    if (!order) return;
    
    // Check if we are using the new docId property (OrderDocument)
    const docId = (order as any).docId;
    if (!docId) {
      toast.error('Cannot update order: missing document ID');
      return;
    }

    updateMutation.mutate(
      { docId, status },
      {
        onSuccess: () => {
          toast.success(`Order status updated to ${status}`);
          onClose(); // Close drawer on success
        },
        onError: (err) => {
          toast.error(err.message || 'Failed to update order status');
        }
      }
    );
  };

  // Format date helper
  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(date);
  };

  return (
    <>
      {/* Overlay Background */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Slide-over Drawer */}
      <div className={`fixed inset-y-0 right-0 z-50 w-full max-w-md bg-[#F9FAFB] shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        {order && (
          <>
            {/* Drawer Header */}
            <div className="px-6 py-4 bg-white border-b border-gray-200 flex items-center justify-between shrink-0">
              <div>
                <h2 className="text-lg font-serif font-bold text-[#111827] flex items-center gap-2">
                  {order.id}
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${statusStyles[order.status].pillBg} ${statusStyles[order.status].textColor} ${statusStyles[order.status].borderColor}`}>
                    {order.status}
                  </span>
                </h2>
                <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(order.createdAt)}
                </div>
              </div>
              <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Customer Info Card */}
              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">Customer Details</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <User className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                    <div className="text-sm font-semibold text-gray-900">{customerDetails?.name || 'Unknown'}</div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                    <div className="text-sm text-gray-600">{customerDetails?.phone || 'N/A'}</div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
                    <div className="text-sm text-gray-600 leading-relaxed">{customerDetails?.address || 'N/A'}</div>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">Order Items</h3>
                <div className="space-y-4">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex gap-4 items-center pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                      <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 shrink-0">
                        <Package className="w-6 h-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-gray-900 truncate">{item.name}</div>
                        <div className="text-xs text-gray-500 mt-0.5">Qty: {item.quantity} × LKR {item.priceAtPurchase.toLocaleString()}</div>
                      </div>
                      <div className="text-sm font-bold text-[#111827] font-mono">
                        {(item.quantity * item.priceAtPurchase).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Financial Summary */}
              <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-4">Payment Summary</h3>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-mono">LKR {order.subTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping & Fees</span>
                  <span className="font-mono">LKR {(order.grandTotal - order.subTotal).toLocaleString()}</span>
                </div>
                <div className="pt-3 border-t border-gray-100 flex justify-between items-center">
                  <span className="font-bold text-gray-900">Grand Total</span>
                  <span className="text-lg font-bold text-[#111827] font-mono">LKR {order.grandTotal.toLocaleString()}</span>
                </div>
                <div className="pt-3 border-t border-gray-100 flex items-center gap-2 text-sm text-gray-600 mt-2">
                  <CreditCard className="w-4 h-4 text-gray-400" />
                  Method: <span className="font-semibold text-gray-900">{order.paymentMethod}</span>
                </div>
              </div>

            </div>

            {/* Drawer Footer Actions */}
            <div className="px-6 py-4 bg-white border-t border-gray-200 flex flex-col gap-3 shrink-0">
              {order.status === OrderStatus.PENDING && (
                <button 
                  onClick={() => handleUpdateStatus(OrderStatus.CONFIRMED)}
                  disabled={updateMutation.isPending}
                  className="w-full py-2.5 bg-[#111827] hover:bg-black text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Confirm Order
                </button>
              )}
              {order.status === OrderStatus.CONFIRMED && (
                <button 
                  onClick={() => handleUpdateStatus(OrderStatus.DELIVERED)}
                  disabled={updateMutation.isPending}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Mark as Delivered
                </button>
              )}
              {(order.status === OrderStatus.PENDING || order.status === OrderStatus.CONFIRMED) && (
                <button 
                  onClick={() => handleUpdateStatus(OrderStatus.CANCELLED)}
                  disabled={updateMutation.isPending}
                  className="w-full py-2.5 bg-white border border-rose-200 text-rose-600 hover:bg-rose-50 text-sm font-bold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <AlertCircle className="w-4 h-4" />
                  Cancel Order
                </button>
              )}
              {order.status === OrderStatus.DELIVERED && (
                 <div className="text-center text-sm font-semibold text-emerald-600 bg-emerald-50 py-2.5 rounded-xl border border-emerald-100">
                    Order is fully processed
                 </div>
              )}
              {order.status === OrderStatus.CANCELLED && (
                 <div className="text-center text-sm font-semibold text-rose-600 bg-rose-50 py-2.5 rounded-xl border border-rose-100">
                    Order was cancelled
                 </div>
              )}
            </div>
          </>
        )}
      </div>
    </>
  );
};

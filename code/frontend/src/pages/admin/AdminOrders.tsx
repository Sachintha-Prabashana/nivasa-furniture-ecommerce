import React, { useState, useMemo } from 'react';
import { 
  Search, 
  MoreVertical, 
} from 'lucide-react';
import { OrderStatus, type Order } from '../../types/order.types';
import { useAllOrders } from '../../hooks/useOrders';
import { OrderDetailsDrawer } from '../../components/common/admin/OrderDetailsDrawer';
import { EmptyState } from '../../components/common/admin/EmptyState';
import { Loader2, AlertCircle, PackageSearch } from 'lucide-react';

const statusStyles = {
  [OrderStatus.PENDING]: { pillBg: 'bg-amber-50', textColor: 'text-amber-600', borderColor: 'border-amber-200' },
  [OrderStatus.CONFIRMED]: { pillBg: 'bg-blue-50', textColor: 'text-blue-600', borderColor: 'border-blue-200' },
  [OrderStatus.DELIVERED]: { pillBg: 'bg-emerald-50', textColor: 'text-emerald-600', borderColor: 'border-emerald-200' },
  [OrderStatus.CANCELLED]: { pillBg: 'bg-rose-50', textColor: 'text-rose-600', borderColor: 'border-rose-200' },
};

export const AdminOrders: React.FC = () => {
  const { data: orders = [], isLoading, isError, error } = useAllOrders();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'ALL'>('ALL');
  
  // Drawer State
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const openDrawer = (order: Order) => {
    setSelectedOrder(order);
    setIsDrawerOpen(true);
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    setTimeout(() => setSelectedOrder(null), 300); // delay clear for animation
  };

  // Compute joined and filtered data
  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const customer = order.customerDetails;
      const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (customer && customer.name.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesStatus = statusFilter === 'ALL' || order.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter, orders]);

  // Format date helper
  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(date);
  };

  return (
    <div className="space-y-6 relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-[#111827] tracking-wide">Orders</h1>
          <p className="text-xs text-[#6B7280] mt-1">Manage and track all customer orders.</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-[#E5E7EB] shadow-sm">
        <div className="relative w-full md:w-80">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search by Order ID or Customer Name"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:border-[#C8A97E] focus:ring-1 focus:ring-[#C8A97E] sm:text-sm transition-colors"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          <button 
            onClick={() => setStatusFilter('ALL')}
            className={`px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-colors ${statusFilter === 'ALL' ? 'bg-[#111827] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            All Orders
          </button>
          {Object.values(OrderStatus).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-colors ${statusFilter === status ? 'bg-[#111827] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {status.charAt(0) + status.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {isLoading && (
        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 text-[#C8A97E] animate-spin" />
            <p className="text-sm text-[#6B7280] font-medium">Loading orders...</p>
          </div>
        </div>
      )}

      {isError && (
        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-3 text-center">
            <AlertCircle className="w-8 h-8 text-rose-500" />
            <p className="text-sm text-rose-600 font-medium">
              {error?.message || 'Failed to load orders'}
            </p>
          </div>
        </div>
      )}

      {/* Orders Table */}
      {!isLoading && !isError && (
      <div className="rounded-2xl bg-white border border-[#E5E7EB] overflow-hidden shadow-sm">
        {filteredOrders.length === 0 ? (
          <EmptyState
            icon={PackageSearch}
            title="No orders found"
            description="There are no orders matching your current search or filter criteria."
            className="border-0 bg-transparent py-20"
          />
        ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#6B7280]">
            <thead className="bg-[#F9FAFB] text-[10px] font-bold uppercase tracking-wider text-[#6B7280] border-b border-[#E5E7EB]">
              <tr>
                <th className="px-6 py-4">Order ID & Date</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Total (LKR)</th>
                <th className="px-6 py-4">Payment</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {filteredOrders.map((order) => {
                  const customer = order.customerDetails;
                  const style = statusStyles[order.status];
                  return (
                    <tr key={order.id} className="hover:bg-[#F9FAFB] transition-colors cursor-pointer group" onClick={() => openDrawer(order)}>
                      <td className="px-6 py-4">
                        <div className="font-mono font-bold text-[#111827]">{order.id}</div>
                        <div className="text-[10px] text-gray-500 mt-0.5">{formatDate(order.createdAt)}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-[#111827]">{customer?.name || 'Unknown'}</div>
                        <div className="text-[10px] text-gray-500 mt-0.5">{customer?.phone || 'N/A'}</div>
                      </td>
                      <td className="px-6 py-4 font-bold text-[#111827] font-mono">
                        {order.grandTotal.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-gray-600">{order.paymentMethod}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-semibold border ${style.pillBg} ${style.textColor} ${style.borderColor}`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-1.5 text-[#6B7280] group-hover:text-[#111827] group-hover:bg-[#E5E7EB] rounded-lg transition-colors">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              }
            </tbody>
          </table>
        </div>
        )}
      </div>
      )}

      <OrderDetailsDrawer 
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
        order={selectedOrder}
        customerDetails={selectedOrder?.customerDetails}
      />
    </div>
  );
};

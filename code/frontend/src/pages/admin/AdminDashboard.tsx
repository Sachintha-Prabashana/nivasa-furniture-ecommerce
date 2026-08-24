import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  DollarSign,
  Package,
  Boxes,
  AlertTriangle,
  Plus,
  ArrowUpRight,
  MoreVertical,
  ArrowRight,
} from 'lucide-react';
import { PATHS } from '../../routes/routePaths';
import { EmptyState } from '../../components/common/admin/EmptyState';

interface RecentOrder {
  id: string;
  customerName: string;
  customerInitials: string;
  avatarBg: string;
  amount: number;
  status: 'Processing' | 'Delivered' | 'Shipped' | 'Cancelled';
}

const recentOrdersData: RecentOrder[] = [
  {
    id: '#ORD-7092',
    customerName: 'Samudra Aranayake',
    customerInitials: 'SA',
    avatarBg: 'bg-blue-600',
    amount: 325000,
    status: 'Processing',
  },
  {
    id: '#ORD-7091',
    customerName: 'Malik Weerasinghe',
    customerInitials: 'MW',
    avatarBg: 'bg-amber-600',
    amount: 1250000,
    status: 'Delivered',
  },
  {
    id: '#ORD-7090',
    customerName: 'Keshani Fernando',
    customerInitials: 'KF',
    avatarBg: 'bg-indigo-600',
    amount: 85000,
    status: 'Processing',
  },
  {
    id: '#ORD-7089',
    customerName: 'Dilshan Perera',
    customerInitials: 'DP',
    avatarBg: 'bg-sky-700',
    amount: 420000,
    status: 'Shipped',
  },
  {
    id: '#ORD-7088',
    customerName: 'Natasha Jayasuriya',
    customerInitials: 'NJ',
    avatarBg: 'bg-rose-600',
    amount: 150000,
    status: 'Delivered',
  },
  {
    id: '#ORD-7087',
    customerName: 'Ruwan Chandrasekara',
    customerInitials: 'RC',
    avatarBg: 'bg-slate-600',
    amount: 750000,
    status: 'Cancelled',
  },
];

const statusStyles: Record<
  RecentOrder['status'],
  { pillBg: string; textColor: string; borderColor: string }
> = {
  Processing: {
    pillBg: 'bg-amber-50',
    textColor: 'text-amber-600',
    borderColor: 'border-amber-200',
  },
  Delivered: {
    pillBg: 'bg-emerald-50',
    textColor: 'text-emerald-600',
    borderColor: 'border-emerald-200',
  },
  Shipped: {
    pillBg: 'bg-blue-50',
    textColor: 'text-blue-600',
    borderColor: 'border-blue-200',
  },
  Cancelled: {
    pillBg: 'bg-rose-50',
    textColor: 'text-rose-600',
    borderColor: 'border-rose-200',
  },
};

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-[#111827] tracking-wide">
            Overview
          </h1>
          <p className="text-xs text-[#6B7280] mt-1">
            Welcome back, Admin. Here&apos;s what&apos;s happening today.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => navigate(PATHS.ADMIN_BANNERS)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-[#F9FAFB] border border-[#E5E7EB] text-xs font-semibold text-[#111827] transition-all cursor-pointer shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ Add Banner</span>
          </button>

          <button
            onClick={() => navigate(PATHS.ADMIN_PRODUCTS, { state: { openAddDrawer: true } })}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C8A97E] hover:bg-[#b5956a] text-white text-xs font-bold shadow-md transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>+ Add Product</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Revenue */}
        <div className="p-5 rounded-2xl bg-white border border-[#E5E7EB] space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
              <DollarSign className="w-4 h-4" />
            </div>
            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-200">
              <ArrowUpRight className="w-3 h-3" />
              +12.5%
            </span>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              TOTAL REVENUE
            </p>
            <p className="text-xl font-serif font-bold text-[#111827] mt-0.5">
              LKR 1,450,000
            </p>
          </div>
        </div>

        {/* Card 2: Pending Orders */}
        <div className="p-5 rounded-2xl bg-white border border-[#E5E7EB] space-y-3 shadow-sm">
          <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
            <Package className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              PENDING ORDERS
            </p>
            <p className="text-xl font-bold text-[#111827] mt-0.5">
              14 <span className="text-xs font-normal text-[#6B7280]">awaiting processing</span>
            </p>
          </div>
        </div>

        {/* Card 3: Total Products */}
        <div className="p-5 rounded-2xl bg-white border border-[#E5E7EB] space-y-3 shadow-sm">
          <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
            <Boxes className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              TOTAL PRODUCTS
            </p>
            <p className="text-xl font-bold text-[#111827] mt-0.5">86</p>
          </div>
        </div>

        {/* Card 4: Low Stock Alerts */}
        <div className="p-5 rounded-2xl bg-white border border-[#E5E7EB] space-y-3 shadow-sm">
          <div className="w-8 h-8 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600">
            <AlertTriangle className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              LOW STOCK ALERTS
            </p>
            <p className="text-xl font-bold text-rose-600 mt-0.5">
              4 <span className="text-xs font-normal text-[#6B7280]">items &lt; 5 units</span>
            </p>
          </div>
        </div>
      </div>

      {/* Recent Orders Table Card */}
      <div className="rounded-2xl bg-white border border-[#E5E7EB] overflow-hidden shadow-sm">
        {/* Card Header */}
        <div className="p-5 border-b border-[#E5E7EB] flex items-center justify-between">
          <h2 className="text-lg font-serif font-bold text-[#111827]">
            Recent Orders
          </h2>
          <button
            onClick={() => navigate(PATHS.ADMIN_ORDERS)}
            className="flex items-center gap-1 text-xs font-bold text-[#C8A97E] hover:text-[#A68A61] transition-colors cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          {recentOrdersData.length === 0 ? (
            <EmptyState
              icon={Package}
              title="No Recent Orders"
              description="There are no recent orders to display at the moment."
              actionLabel="View All Orders"
              onAction={() => navigate(PATHS.ADMIN_ORDERS)}
              className="border-0 bg-transparent py-16"
            />
          ) : (
            <table className="w-full text-left text-xs text-[#6B7280]">
              <thead className="bg-[#F9FAFB] text-[10px] font-bold uppercase tracking-wider text-[#6B7280] border-b border-[#E5E7EB]">
                <tr>
                  <th className="px-6 py-3.5">ORDER ID</th>
                  <th className="px-6 py-3.5">CUSTOMER</th>
                  <th className="px-6 py-3.5">AMOUNT (LKR)</th>
                  <th className="px-6 py-3.5">STATUS</th>
                  <th className="px-6 py-3.5 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {recentOrdersData.map((order) => {
                  const style = statusStyles[order.status];
                  return (
                    <tr
                      key={order.id}
                      className="hover:bg-[#F9FAFB] transition-colors"
                    >
                      {/* Order ID */}
                      <td className="px-6 py-4 font-mono font-bold text-[#111827]">
                        {order.id}
                      </td>

                      {/* Customer */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-7 h-7 rounded-full ${order.avatarBg} text-white flex items-center justify-center font-bold text-[10px] shrink-0`}
                          >
                            {order.customerInitials}
                          </div>
                          <span className="font-semibold text-[#111827]">
                            {order.customerName}
                          </span>
                        </div>
                      </td>

                      {/* Amount */}
                      <td className="px-6 py-4 font-bold text-[#111827] font-mono">
                        {order.amount.toLocaleString()}
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-[11px] font-semibold border ${style.pillBg} ${style.textColor} ${style.borderColor}`}
                        >
                          {order.status}
                        </span>
                      </td>

                      {/* Action */}
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => navigate(PATHS.ADMIN_ORDERS)}
                          className="p-1 text-[#6B7280] hover:text-[#111827] hover:bg-[#E5E7EB] rounded-lg transition-colors cursor-pointer"
                          title="Order Actions"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

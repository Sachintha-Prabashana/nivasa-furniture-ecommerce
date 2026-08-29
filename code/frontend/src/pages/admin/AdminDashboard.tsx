import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  DollarSign,
  Package,
  Boxes,
  AlertTriangle,
  Plus,
  MoreVertical,
  ArrowRight,
  TrendingUp,
  Tag,
} from 'lucide-react';
import { PATHS } from '../../routes/routePaths';
import { EmptyState } from '../../components/common/admin/EmptyState';
import { useAllOrders } from '../../hooks/useOrders';
import { useProducts } from '../../hooks/useProducts';
import { useCategories } from '../../hooks/useCategories';
import { useNotificationSettings } from '../../hooks/useSettings';
import { OrderStatus, type Order } from '../../types/order.types';
import { OrderDetailsDrawer } from '../../components/common/admin/OrderDetailsDrawer';

const statusStyles: Record<
  OrderStatus,
  { pillBg: string; textColor: string; borderColor: string }
> = {
  [OrderStatus.PENDING]: {
    pillBg: 'bg-amber-50',
    textColor: 'text-amber-600',
    borderColor: 'border-amber-200',
  },
  [OrderStatus.CONFIRMED]: {
    pillBg: 'bg-blue-50',
    textColor: 'text-blue-600',
    borderColor: 'border-blue-200',
  },
  [OrderStatus.DELIVERED]: {
    pillBg: 'bg-emerald-50',
    textColor: 'text-emerald-600',
    borderColor: 'border-emerald-200',
  },
  [OrderStatus.CANCELLED]: {
    pillBg: 'bg-rose-50',
    textColor: 'text-rose-600',
    borderColor: 'border-rose-200',
  },
};

const getInitials = (name?: string): string => {
  if (!name) return 'U';
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return parts[0].slice(0, 2).toUpperCase();
};

const getAvatarBg = (id: string) => {
  const colors = [
    'bg-blue-600',
    'bg-amber-600',
    'bg-indigo-600',
    'bg-sky-700',
    'bg-rose-600',
    'bg-slate-600',
    'bg-emerald-600',
  ];
  const charCode = id.charCodeAt(id.length - 1) || 0;
  return colors[charCode % colors.length];
};

export const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { data: orders = [], isLoading: ordersLoading } = useAllOrders();
  const { data: products = [], isLoading: productsLoading } = useProducts();
  const { data: categories = [], isLoading: categoriesLoading } = useCategories();
  const { data: notificationSettings, isLoading: notificationSettingsLoading } = useNotificationSettings();
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const stats = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const isCurrentMonth = (dateString: string) => {
      const date = new Date(dateString);
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    };

    const currentMonthOrders = orders.filter((o) => isCurrentMonth(o.createdAt));

    // Total Revenue (exclude cancelled)
    const totalRevenue = currentMonthOrders
      .filter((o) => o.status !== OrderStatus.CANCELLED)
      .reduce((sum, o) => sum + o.grandTotal, 0);

    // Pending Orders
    const pendingOrders = currentMonthOrders.filter((o) => o.status === OrderStatus.PENDING).length;

    const lowStockLimit = notificationSettings?.lowStockThreshold ?? 5;

    // Low Stock (<= limit)
    const lowStockProducts = products.filter((p) => p.stockCount <= lowStockLimit);

    // Top 5 Products & Top 5 Categories
    const productSales: Record<string, { count: number; name: string; categoryId: string }> = {};
    const categorySales: Record<string, { count: number; name: string }> = {};

    currentMonthOrders
      .filter((o) => o.status !== OrderStatus.CANCELLED)
      .forEach((order) => {
        order.items.forEach((item) => {
          // Product Sales
          if (!productSales[item.productId]) {
            productSales[item.productId] = { count: 0, name: item.name, categoryId: '' };
            // Find category from products list
            const product = products.find((p) => p.id === item.productId);
            if (product) {
              productSales[item.productId].categoryId = product.categoryId;
            }
          }
          productSales[item.productId].count += item.quantity;
        });
      });

    // Populate category sales using populated productSales
    Object.values(productSales).forEach((pStats) => {
      if (pStats.categoryId) {
        const cat = categories.find((c) => c.id === pStats.categoryId);
        const catName = cat ? cat.name : 'Unknown';
        if (!categorySales[pStats.categoryId]) {
          categorySales[pStats.categoryId] = { count: 0, name: catName };
        }
        categorySales[pStats.categoryId].count += pStats.count;
      }
    });

    const topProducts = Object.values(productSales)
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    const topCategories = Object.values(categorySales)
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    // Recent 10 Orders
    const recentOrders = [...currentMonthOrders]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 10);

    return {
      totalRevenue,
      pendingOrders,
      lowStockCount: lowStockProducts.length,
      totalProducts: products.length,
      topProducts,
      topCategories,
      recentOrders,
    };
  }, [orders, products, categories, notificationSettings]);

  if (ordersLoading || productsLoading || categoriesLoading || notificationSettingsLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-[#C8A97E]"></span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-[#111827] tracking-wide">
            Overview
          </h1>
          <p className="text-xs text-[#6B7280] mt-1">
            Welcome back, Admin. Here&apos;s your snapshot for this month.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 shrink-0">
          {/* <button
            onClick={() => navigate(PATHS.ADMIN_BANNERS)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-[#F9FAFB] border border-[#E5E7EB] text-xs font-semibold text-[#111827] transition-all cursor-pointer shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ Add Banner</span>
          </button> */}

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
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-gray-50 text-gray-500 border border-gray-200">
              THIS MONTH
            </span>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              TOTAL REVENUE
            </p>
            <p className="text-xl font-serif font-bold text-[#111827] mt-0.5">
              LKR {stats.totalRevenue.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Card 2: Pending Orders */}
        <div className="p-5 rounded-2xl bg-white border border-[#E5E7EB] space-y-3 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
              <Package className="w-4 h-4" />
            </div>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-gray-50 text-gray-500 border border-gray-200">
              THIS MONTH
            </span>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              PENDING ORDERS
            </p>
            <p className="text-xl font-bold text-[#111827] mt-0.5">
              {stats.pendingOrders} <span className="text-xs font-normal text-[#6B7280]">awaiting processing</span>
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
            <p className="text-xl font-bold text-[#111827] mt-0.5">{stats.totalProducts}</p>
          </div>
        </div>

        {/* Card 4: Low Stock Alerts */}
        <div 
          onClick={() => navigate(PATHS.ADMIN_PRODUCTS, { state: { filter: 'low-stock' } })}
          className="p-5 rounded-2xl bg-white border border-[#E5E7EB] space-y-3 shadow-sm cursor-pointer hover:border-rose-300 transition-colors group"
        >
          <div className="flex items-center justify-between">
            <div className="w-8 h-8 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-rose-500 transition-colors" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
              LOW STOCK ALERTS
            </p>
            <p className="text-xl font-bold text-rose-600 mt-0.5">
              {stats.lowStockCount} <span className="text-xs font-normal text-[#6B7280]">items &le; {notificationSettings?.lowStockThreshold ?? 5} units</span>
            </p>
          </div>
        </div>
      </div>

      {/* Top Sellers Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Top 5 Products */}
        <div className="rounded-2xl bg-white border border-[#E5E7EB] overflow-hidden shadow-sm flex flex-col">
          <div className="p-5 border-b border-[#E5E7EB] flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#C8A97E]" />
            <h2 className="text-lg font-serif font-bold text-[#111827]">
              Top 5 Products (This Month)
            </h2>
          </div>
          <div className="flex-1 p-5 overflow-y-auto max-h-80">
            {stats.topProducts.length === 0 ? (
              <p className="text-sm text-[#6B7280] text-center my-8">No products sold this month yet.</p>
            ) : (
              <ul className="space-y-4">
                {stats.topProducts.map((p, idx) => (
                  <li key={idx} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                        {idx + 1}
                      </span>
                      <span className="text-sm font-medium text-[#111827] line-clamp-1">{p.name}</span>
                    </div>
                    <span className="text-xs font-bold bg-[#F9FAFB] px-2 py-1 rounded text-[#6B7280] shrink-0">
                      {p.count} sold
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Top 5 Categories */}
        <div className="rounded-2xl bg-white border border-[#E5E7EB] overflow-hidden shadow-sm flex flex-col">
          <div className="p-5 border-b border-[#E5E7EB] flex items-center gap-2">
            <Tag className="w-5 h-5 text-[#C8A97E]" />
            <h2 className="text-lg font-serif font-bold text-[#111827]">
              Top 5 Categories (This Month)
            </h2>
          </div>
          <div className="flex-1 p-5 overflow-y-auto max-h-80">
            {stats.topCategories.length === 0 ? (
              <p className="text-sm text-[#6B7280] text-center my-8">No categories sold this month yet.</p>
            ) : (
              <ul className="space-y-4">
                {stats.topCategories.map((c, idx) => (
                  <li key={idx} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                        {idx + 1}
                      </span>
                      <span className="text-sm font-medium text-[#111827]">{c.name}</span>
                    </div>
                    <span className="text-xs font-bold bg-[#F9FAFB] px-2 py-1 rounded text-[#6B7280]">
                      {c.count} items
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Recent Orders Table Card */}
      <div className="rounded-2xl bg-white border border-[#E5E7EB] overflow-hidden shadow-sm">
        {/* Card Header */}
        <div className="p-5 border-b border-[#E5E7EB] flex items-center justify-between">
          <h2 className="text-lg font-serif font-bold text-[#111827]">
            Recent Orders (This Month)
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
          {stats.recentOrders.length === 0 ? (
            <EmptyState
              icon={Package}
              title="No Recent Orders"
              description="There are no recent orders this month to display at the moment."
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
                {stats.recentOrders.map((order) => {
                  const style = statusStyles[order.status];
                  return (
                    <tr
                      key={order.id}
                      className="hover:bg-[#F9FAFB] transition-colors"
                    >
                      {/* Order ID */}
                      <td className="px-6 py-4 font-mono font-bold text-[#111827]">
                        #{order.id.slice(-6).toUpperCase()}
                      </td>

                      {/* Customer */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-7 h-7 rounded-full ${getAvatarBg(order.id)} text-white flex items-center justify-center font-bold text-[10px] shrink-0`}
                          >
                            {getInitials(order.customerDetails?.name)}
                          </div>
                          <span className="font-semibold text-[#111827]">
                            {order.customerDetails?.name || 'Guest User'}
                          </span>
                        </div>
                      </td>

                      {/* Amount */}
                      <td className="px-6 py-4 font-bold text-[#111827] font-mono">
                        {order.grandTotal.toLocaleString()}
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
                          onClick={() => setSelectedOrder(order)}
                          className="p-1 text-[#6B7280] hover:text-[#111827] hover:bg-[#E5E7EB] rounded-lg transition-colors cursor-pointer"
                          title="View Details"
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

      <OrderDetailsDrawer 
        order={selectedOrder}
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />
    </div>
  );
};

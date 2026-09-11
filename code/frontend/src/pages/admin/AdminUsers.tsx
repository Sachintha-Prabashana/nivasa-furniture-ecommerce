import { useState } from 'react';
import { useAllUsers } from '../../hooks/useUsers';
import { useAllOrders } from '../../hooks/useOrders';
import { UserRole } from '../../types/user.types';
import { Mail, Phone, Calendar, ShoppingBag, Shield } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import type { AdminOutletContext } from '../../layouts/AdminLayout';
import { OrderStatus } from '../../types/order.types';

export function AdminUsers() {
  const { searchQuery } = useOutletContext<AdminOutletContext>();
  const { data: users = [], isLoading: isUsersLoading } = useAllUsers();
  const { data: orders = [], isLoading: isOrdersLoading } = useAllOrders();

  const [roleFilter, setRoleFilter] = useState<'ALL' | UserRole>('ALL');

  if (isUsersLoading || isOrdersLoading) {
    return (
      <div className="flex justify-center p-12">
        <span className="loading loading-spinner loading-lg text-[#C8A97E]"></span>
      </div>
    );
  }

  // Filter users based on search and role
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'ALL' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const formatDate = (dateString?: string | any) => {
    if (!dateString) return 'N/A';
    try {
      const date = dateString?.toDate ? dateString.toDate() : new Date(dateString);
      return new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(date);
    } catch {
      return 'N/A';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Filters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[#111827]">Users</h1>
          <p className="text-sm text-[#6B7280] mt-1">Manage customers and admin accounts.</p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value as any)}
            className="select select-bordered select-sm focus:outline-none focus:border-[#C8A97E] text-sm"
          >
            <option value="ALL">All Roles</option>
            <option value={UserRole.CUSTOMER}>Customers</option>
            <option value={UserRole.ADMIN}>Admins</option>
          </select>
        </div>
      </div>

      {/* Users List */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredUsers.map((user) => {
          // Calculate user's order stats
          const userOrders = orders.filter((o) => o.customerId === user.id || o.customerId === user.uid);
          const totalSpent = userOrders
            .filter((o) => o.status !== OrderStatus.CANCELLED)
            .reduce((sum, order) => sum + order.grandTotal, 0);

          return (
            <div
              key={user.id}
              className="bg-white border border-[#E5E7EB] rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
            >
              {/* Role Badge */}
              <div className="absolute top-4 right-4">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    user.role === UserRole.ADMIN
                      ? 'bg-purple-100 text-purple-700'
                      : 'bg-blue-100 text-blue-700'
                  }`}
                >
                  {user.role === UserRole.ADMIN && <Shield className="w-3 h-3" />}
                  {user.role}
                </span>
              </div>

              {/* User Info */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#C8A97E] text-white flex items-center justify-center font-serif text-xl font-bold shadow-sm">
                  {user.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <h3 className="font-bold text-[#111827] text-lg">{user.name}</h3>
                  <div className="flex items-center gap-1.5 text-xs text-[#6B7280] mt-0.5">
                    <Calendar className="w-3.5 h-3.5" />
                    Joined {formatDate(user.createdAt)}
                  </div>
                </div>
              </div>

              {/* Contact Details */}
              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-[#4B5563]">
                  <Mail className="w-4 h-4 text-[#9CA3AF]" />
                  <a href={`mailto:${user.email}`} className="hover:text-[#C8A97E] transition-colors">
                    {user.email}
                  </a>
                </div>
                {user.phone && (
                  <div className="flex items-center gap-2 text-sm text-[#4B5563]">
                    <Phone className="w-4 h-4 text-[#9CA3AF]" />
                    <a href={`tel:${user.phone}`} className="hover:text-[#C8A97E] transition-colors">
                      {user.phone}
                    </a>
                  </div>
                )}
              </div>

              {/* Order Stats */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#F3F4F6]">
                <div>
                  <p className="text-[10px] uppercase tracking-wider font-bold text-[#9CA3AF] mb-1">Total Orders</p>
                  <p className="text-lg font-bold text-[#111827] flex items-center gap-1.5">
                    <ShoppingBag className="w-4 h-4 text-[#C8A97E]" />
                    {userOrders.length}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider font-bold text-[#9CA3AF] mb-1">Total Spent</p>
                  <p className="text-lg font-bold text-[#111827]">
                    LKR {totalSpent.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        {filteredUsers.length === 0 && (
          <div className="col-span-full py-12 text-center border-2 border-dashed border-[#E5E7EB] rounded-2xl">
            <p className="text-[#6B7280] font-medium">No users found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}

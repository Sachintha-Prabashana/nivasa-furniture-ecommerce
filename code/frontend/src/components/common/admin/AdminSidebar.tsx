import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutGrid,
  Package,
  ShoppingCart,
  Layers,
  Megaphone,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PATHS } from '../../../routes/routePaths';
import { initialAdminUser } from '../../../data/mockUser';
import { env } from '../../../config/env';

const getInitials = (name?: string): string => {
  if (!name) return 'A';
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return parts[0].slice(0, 2).toUpperCase();
};

export interface AdminSidebarProps {
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  isMobileOpen = false,
  onCloseMobile,
  isCollapsed = false,
  onToggleCollapse,
}) => {
  const navigate = useNavigate();
  const user = initialAdminUser;
  const initials = getInitials(user?.name);

  const navLinks = [
    {
      label: 'Dashboard',
      path: PATHS.ADMIN,
      icon: <LayoutGrid className="w-4 h-4 shrink-0" />,
      exact: true,
    },
    {
      label: 'Products',
      path: PATHS.ADMIN_PRODUCTS,
      icon: <Package className="w-4 h-4 shrink-0" />,
    },
    {
      label: 'Orders',
      path: PATHS.ADMIN_ORDERS,
      icon: <ShoppingCart className="w-4 h-4 shrink-0" />,
    },
    {
      label: 'Categories',
      path: PATHS.ADMIN_CATEGORIES,
      icon: <Layers className="w-4 h-4 shrink-0" />,
    },
    {
      label: 'Banners',
      path: PATHS.ADMIN_BANNERS,
      icon: <Megaphone className="w-4 h-4 shrink-0" />,
    },
    {
      label: 'Settings',
      path: PATHS.ADMIN_SETTINGS,
      icon: <Settings className="w-4 h-4 shrink-0" />,
    },
  ];

  const renderSidebarContent = (collapsed: boolean) => (
    <div className="flex flex-col h-full bg-white text-[#6B7280] border-r border-[#E5E7EB] select-none relative">
      {/* Brand Header */}
      <div className={`relative flex items-center h-[88px] border-b border-[#E5E7EB] mb-2 ${collapsed ? 'justify-center' : 'px-6 justify-between'}`}>
        {!collapsed ? (
          <div className="flex items-center gap-3">
            {/* Logo Mark */}
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#C8A97E] to-[#A68A61] flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(200,169,126,0.3)]">
              <span className="text-white font-serif font-bold text-xl leading-none">
                {env.VITE_APP_NAME.charAt(0).toUpperCase()}
              </span>
            </div>
            {/* Brand Text */}
            <div className="flex flex-col">
              <h1 className="text-lg font-serif font-bold text-[#111827] tracking-[0.15em] uppercase leading-tight">
                {env.VITE_APP_NAME}
              </h1>
              <span className="text-[9px] font-sans tracking-[0.3em] text-[#C8A97E] uppercase font-semibold mt-0.5">
                Admin Portal
              </span>
            </div>
          </div>
        ) : (
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#C8A97E] to-[#A68A61] flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(200,169,126,0.3)] mt-2">
            <span className="text-white font-serif font-bold text-xl leading-none">
              {env.VITE_APP_NAME.charAt(0).toUpperCase()}
            </span>
          </div>
        )}

        {/* Desktop Toggle Button */}
        {onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className={`absolute z-40 flex items-center justify-center w-6 h-6 rounded-full bg-white border border-[#E5E7EB] text-[#6B7280] hover:text-[#111827] hover:border-[#C8A97E]/50 transition-colors shadow-sm cursor-pointer ${
              collapsed ? '-right-3 top-10' : 'right-4 top-8'
            }`}
            title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav className={`flex-1 overflow-y-auto space-y-1.5 mt-2 ${collapsed ? 'px-2' : 'px-3.5'}`}>
        {navLinks.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.exact}
            onClick={onCloseMobile}
            title={collapsed ? item.label : undefined}
            className={({ isActive }) =>
              `flex items-center gap-3 py-2.5 rounded-xl font-medium text-xs transition-all ${
                collapsed ? 'justify-center px-0' : 'px-3.5'
              } ${
                isActive
                  ? 'bg-[#C8A97E] text-white font-bold shadow-sm'
                  : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6]'
              }`
            }
          >
            {item.icon}
            {!collapsed && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Footer Area: User Profile & Actions */}
      <div className={`border-t border-[#E5E7EB] bg-white ${collapsed ? 'p-2' : 'p-4'}`}>
        {/* Unified User Card */}
        <div className={`flex items-center rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB] hover:border-[#C8A97E]/40 transition-all duration-300 group ${
          collapsed ? 'flex-col gap-3 p-2 py-3' : 'gap-3 p-2.5'
        }`}>
          {/* Avatar */}
          {user?.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.name || 'Admin'}
              className="w-10 h-10 rounded-full object-cover border border-[#E5E7EB] shrink-0"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-[#C8A97E] text-white font-serif font-bold text-sm flex items-center justify-center shrink-0 select-none shadow-sm">
              {initials}
            </div>
          )}
          
          {/* Info */}
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-[#111827] truncate">
                {user?.name || 'Nivasa Admin'}
              </p>
              <p className="text-[11px] text-[#6B7280] truncate font-medium mt-0.5">
                {user?.role || 'Admin'}
              </p>
            </div>
          )}

          {/* Logout Action */}
          <button
            onClick={() => navigate(PATHS.LOGIN)}
            className={`p-2 text-[#6B7280] hover:text-[#C8A97E] hover:bg-white hover:shadow-sm rounded-xl transition-all duration-200 cursor-pointer shrink-0 ${
              collapsed ? 'w-full flex justify-center' : ''
            }`}
            title="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className={`hidden lg:block h-screen sticky top-0 shrink-0 z-30 transition-all duration-300 ease-in-out ${isCollapsed ? 'w-[88px]' : 'w-60'}`}>
        {renderSidebarContent(isCollapsed)}
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm transition-opacity"
            onClick={onCloseMobile}
          />
          {/* Content */}
          <div className="relative w-64 max-w-[80vw] h-full z-10 animate-in slide-in-from-left duration-200 shadow-2xl">
            {renderSidebarContent(false)}
          </div>
        </div>
      )}
    </>
  );
};

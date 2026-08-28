import { Routes, Route, Navigate } from 'react-router-dom';
import { PATHS } from './routePaths';

// Layouts
import UserLayout from '@/layouts/UserLayout';
import AdminLayout from '@/layouts/AdminLayout';

// Route Guards
import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { UserRole } from '@/types/user.types';

// Public Pages
import Home from '@/pages/HomePage';
import Categories from '@/pages/CategoryListPage';
import Category from '@/pages/CategoryDetailPage';
import Product from '@/pages/ProductDetailPage';
import Checkout from '@/pages/CheckoutPage';
import Dashboard from '@/pages/user/UserDashboardPage';

// Admin Pages
import { AdminDashboard } from '@/pages/admin/AdminDashboard';
import { AdminCategories } from '@/pages/admin/AdminCategories';
import { AdminProducts } from '@/pages/admin/AdminProducts';
import { AdminBanners } from '@/pages/admin/AdminBanners';
import { AdminOrders } from '@/pages/admin/AdminOrders';
import { AdminSettings } from '@/pages/admin/AdminSettings';

// Placeholders for remaining sub-pages
const AdminPlaceholderPage = ({ title }: { title: string }) => (
  <div className="space-y-6">
    <div className="p-8 rounded-2xl bg-white border border-[#E5E7EB] text-center space-y-3 shadow-sm">
      <h1 className="text-2xl font-serif font-bold text-[#111827]">{title}</h1>
      <p className="text-xs text-[#6B7280]">
        This section is ready for Step 2+ implementation. Layout and navigation shell are working cleanly.
      </p>
    </div>
  </div>
);

const Cart = () => <div>Cart Page Placeholder</div>;
const CheckoutSuccess = () => <div>Checkout Success Placeholder</div>;

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Admin Login (Standalone) */}
      <Route path={PATHS.ADMIN_LOGIN} element={<AdminPlaceholderPage title="Admin Login" />} />

      {/* Admin Portal Layout & Sub-Routes — Protected (ADMIN only) */}
      <Route
        path={PATHS.ADMIN}
        element={
          <ProtectedRoute requiredRole={UserRole.ADMIN}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="products/new" element={<AdminPlaceholderPage title="Add New Product" />} />
        <Route path="products/edit/:id" element={<AdminPlaceholderPage title="Edit Product" />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="banners" element={<AdminBanners />} />
        <Route path="settings" element={<AdminSettings />} />
        
        {/* Admin Fallback/404: Redirect to main Admin Dashboard */}
        <Route path="*" element={<Navigate to={PATHS.ADMIN} replace />} />
      </Route>

      {/* Customer Storefront Portal */}
      <Route element={<UserLayout />}>
        <Route path={PATHS.HOME} element={<Home />} />
        <Route path={PATHS.CATEGORIES} element={<Categories />} />
        <Route path={PATHS.CATEGORY} element={<Category />} />
        <Route path={PATHS.PRODUCT} element={<Product />} />
        <Route path={PATHS.CART} element={<Cart />} />
        <Route path={PATHS.CHECKOUT} element={<Checkout />} />
        <Route path={PATHS.CHECKOUT_SUCCESS} element={<CheckoutSuccess />} />
        <Route
          path={PATHS.USER_DASHBOARD}
          element={
            <ProtectedRoute requiredRole={UserRole.CUSTOMER}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        
        {/* Customer Portal Fallback: 404 Page */}
        <Route path="*" element={<div className="p-20 text-center text-xl font-bold">404 - Page Not Found</div>} />
      </Route>
    </Routes>
  );
};

import { Routes, Route, Navigate } from 'react-router-dom';
import { PATHS } from './routePaths';
import Home from '@/pages/HomePage';
import UserLayout from '@/layouts/UserLayout';
import Categories from '@/pages/CategoryListPage';
import Category from '@/pages/CategoryDetailPage';
import Product from '@/pages/ProductDetailPage';
import Checkout from '@/pages/CheckoutPage';

// Layout
import AdminLayout from '../layouts/AdminLayout';

// Admin Demo Pages
import { AdminDashboard } from '../pages/admin/AdminDashboard';
import { AdminCategories } from '../pages/admin/AdminCategories';
import { AdminProducts } from '../pages/admin/AdminProducts';
import { AdminBanners } from '../pages/admin/AdminBanners';
import { AdminOrders } from '../pages/admin/AdminOrders';

import { AdminSettings } from '../pages/admin/AdminSettings';

// Temporary placeholder for sub-pages to demonstrate navigation smoothly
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
// Placeholder components
const Cart = () => <div>Cart Page Placeholder</div>;
const CheckoutSuccess = () => <div>Checkout Success Placeholder</div>;
const Login = () => <div>Login Page Placeholder</div>;
const Register = () => <div>Register Page Placeholder</div>;
const Admin = () => <div>Admin Page Placeholder</div>;

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Admin Portal Layout & Sub-Routes */}
      <Route path={PATHS.ADMIN} element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="products/new" element={<AdminPlaceholderPage title="Add New Product" />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="banners" element={<AdminBanners />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      {/* Default Fallback to Admin Dashboard */}
      <Route path="/" element={<Navigate to={PATHS.ADMIN} replace />} />
      <Route path="*" element={<Navigate to={PATHS.ADMIN} replace />} />
      <Route element={<UserLayout />}>
        <Route path={PATHS.HOME} element={<Home />} />
        <Route path={PATHS.CATEGORY} element={<Category />} />
        <Route path={PATHS.CATEGORIES} element={<Categories />} />
        <Route path={PATHS.PRODUCT} element={<Product />} />
        <Route path={PATHS.CART} element={<Cart />} />
        <Route path={PATHS.CHECKOUT} element={<Checkout />} />
        <Route path={PATHS.CHECKOUT_SUCCESS} element={<CheckoutSuccess />} />
        <Route path={PATHS.LOGIN} element={<Login />} />
        <Route path={PATHS.REGISTER} element={<Register />} />
        <Route path={PATHS.ADMIN} element={<Admin />} />
        <Route path='*' element={<div>404 Not Found</div>} />
      </Route>
    </Routes>
  );
};

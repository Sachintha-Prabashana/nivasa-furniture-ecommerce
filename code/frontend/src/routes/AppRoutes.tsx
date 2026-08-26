import { Routes, Route } from 'react-router-dom';
import { PATHS } from './routePaths';
import Home from '@/pages/Home';
import UserLayout from '@/layouts/UserLayout';
import Categories from '@/pages/Categories';

// Placeholder components
const Category = () => <div>Category Page Placeholder</div>;
const Product = () => <div>Product Page Placeholder</div>;
const Cart = () => <div>Cart Page Placeholder</div>;
const Checkout = () => <div>Checkout Page Placeholder</div>;
const CheckoutSuccess = () => <div>Checkout Success Placeholder</div>;
const Login = () => <div>Login Page Placeholder</div>;
const Register = () => <div>Register Page Placeholder</div>;
const Admin = () => <div>Admin Page Placeholder</div>;

export const AppRoutes = () => {
  return (
    <Routes>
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

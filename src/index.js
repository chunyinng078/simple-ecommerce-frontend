import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import AdminLogin from './pages/cms/Login';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from './pages/store/Login';
import Signup from './pages/store/Signup';
import Products from './pages/store/Products';
import Cart from './pages/store/Cart';
import { createCache, extractStyle, StyleProvider } from '@ant-design/cssinjs';
import Checkout from './pages/store/Checkout';
import Success from './pages/store/Success';
import ProductDetails from './pages/store/ProductDetails';
import { AuthProvider } from './context/AuthProvider';
import TrackOrder from './pages/store/Orders';
import CmsDashbaord from './pages/cms/CmsDashboard';
import Table from './pages/cms/Table';
import ProductForm from './pages/cms/ProductForm';
import Account from './pages/store/Account';
import Password from './pages/store/Password';

import Home from './pages/store/Home';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Products />} />
          {/* <Route path="/" element={<App />} /> */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:productId" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/success" element={<Success />} />
          <Route path="/account" element={<Account />} />
          <Route path="/account/password" element={<Password />} />
          <Route path="/home" element={<Home />} />
          <Route path="/orders" element={<TrackOrder />} />
        </Routes>
        <Routes path="/admin">
          <Route path="/admin/" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<CmsDashbaord />} />
          <Route path="/admin/products" element={<ProductForm />} />
          <Route path="/admin/products/:productId" element={<ProductForm />} />
          <Route path="/admin/list/:type" element={<Table />} />
        </Routes>

        
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();

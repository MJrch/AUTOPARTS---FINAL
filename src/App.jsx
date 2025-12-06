import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Layout from '@/components/Layout';
import AdminLayout from '@/components/AdminLayout';
import PrivateRoute from '@/components/PrivateRoute';
import AdminRoute from '@/components/AdminRoute';
import { Toaster } from '@/components/ui/toaster';

// Landing
import Landing from '@/pages/Landing';

// Auth pages
import Register from '@/pages/Register';
import Login from '@/pages/Login';

// Client pages
import Profile from '@/pages/Profile';
import Catalog from '@/pages/Catalog';
import ProductDetails from '@/pages/ProductDetails';
import Cart from '@/pages/Cart';
import Checkout from '@/pages/Checkout';
import Vehicles from '@/pages/Vehicles';
import VehicleNew from '@/pages/VehicleNew';
import VehicleEdit from '@/pages/VehicleEdit';
import Orders from '@/pages/Orders';
import OrderDetails from '@/pages/OrderDetails';

// Admin pages
import AdminDashboard from '@/pages/admin/Dashboard';
import AdminUsers from '@/pages/admin/Users';
import AdminProducts from '@/pages/admin/Products';
import AdminOrders from '@/pages/admin/Orders';
import AdminReports from '@/pages/admin/Reports';

function App() {
  return (
    <>
      <Helmet>
        <title>AutoParts - Tu Tienda de Repuestos Automotrices</title>
        <meta name="description" content="Encuentra los mejores repuestos para tu vehículo. Tienda online de autopartes con entrega rápida y garantía." />
      </Helmet>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Layout />}>
             <Route index element={<Landing />} />
          </Route>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          {/* Client routes */}
          <Route element={<Layout />}>
            <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
            <Route path="/catalog" element={<PrivateRoute><Catalog /></PrivateRoute>} />
            <Route path="/product/:id" element={<PrivateRoute><ProductDetails /></PrivateRoute>} />
            <Route path="/cart" element={<PrivateRoute><Cart /></PrivateRoute>} />
            <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
            <Route path="/vehicles" element={<PrivateRoute><Vehicles /></PrivateRoute>} />
            <Route path="/vehicles/new" element={<PrivateRoute><VehicleNew /></PrivateRoute>} />
            <Route path="/vehicles/edit/:id" element={<PrivateRoute><VehicleEdit /></PrivateRoute>} />
            <Route path="/orders" element={<PrivateRoute><Orders /></PrivateRoute>} />
            <Route path="/orders/:id" element={<PrivateRoute><OrderDetails /></PrivateRoute>} />
          </Route>

          {/* Admin routes */}
          <Route element={<AdminLayout />}>
            <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
            <Route path="/admin/users" element={<AdminRoute><AdminUsers /></AdminRoute>} />
            <Route path="/admin/products" element={<AdminRoute><AdminProducts /></AdminRoute>} />
            <Route path="/admin/orders" element={<AdminRoute><AdminOrders /></AdminRoute>} />
            <Route path="/admin/reports" element={<AdminRoute><AdminReports /></AdminRoute>} />
          </Route>
        </Routes>
        <Toaster />
      </Router>
    </>
  );
}

export default App;
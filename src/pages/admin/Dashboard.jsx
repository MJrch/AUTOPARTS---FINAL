import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Users, Package, ShoppingBag, DollarSign } from 'lucide-react';
import { getAllUsers } from '@/services/userService';
import { getProducts } from '@/services/productService';
import { getAllOrders } from '@/services/orderService';

function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    orders: 0,
    revenue: 0
  });

  useEffect(() => {
    const users = getAllUsers();
    const products = getProducts();
    const orders = getAllOrders();
    const revenue = orders.reduce((sum, order) => sum + order.total, 0);

    setStats({
      users: users.length,
      products: products.length,
      orders: orders.length,
      revenue
    });
  }, []);

  const statCards = [
    {
      title: 'Usuarios',
      value: stats.users,
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      title: 'Productos',
      value: stats.products,
      icon: Package,
      color: 'bg-green-500'
    },
    {
      title: 'Pedidos',
      value: stats.orders,
      icon: ShoppingBag,
      color: 'bg-purple-500'
    },
    {
      title: 'Ingresos',
      value: `$${stats.revenue.toFixed(2)}`,
      icon: DollarSign,
      color: 'bg-yellow-500'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Dashboard - Admin AutoParts</title>
        <meta name="description" content="Panel de administración de AutoParts" />
      </Helmet>
      
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.title} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-gray-600 font-medium">{stat.title}</h3>
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Bienvenido al Panel de Administración</h2>
          <p className="text-gray-700">
            Desde aquí puedes gestionar usuarios, productos, pedidos y ver reportes detallados del sistema.
          </p>
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;
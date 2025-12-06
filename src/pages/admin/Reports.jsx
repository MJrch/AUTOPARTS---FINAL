import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { TrendingUp, Package, Users, Car } from 'lucide-react';
import { getAllOrders } from '@/services/orderService';
import { getProducts } from '@/services/productService';
import { getAllUsers } from '@/services/userService';
import { getAllVehicles } from '@/services/vehicleService';

function AdminReports() {
  const [salesByMonth, setSalesByMonth] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [usersByRole, setUsersByRole] = useState([]);
  const [vehiclesByBrand, setVehiclesByBrand] = useState([]);

  useEffect(() => {
    const orders = getAllOrders();
    const products = getProducts();
    const users = getAllUsers();
    const vehicles = getAllVehicles();

    // Sales by month
    const monthlyData = {};
    orders.forEach(order => {
      const month = new Date(order.date).toLocaleDateString('es-ES', { year: 'numeric', month: 'long' });
      monthlyData[month] = (monthlyData[month] || 0) + order.total;
    });
    setSalesByMonth(Object.entries(monthlyData).map(([month, total]) => ({ month, total })));

    // Top products (by sales)
    const productSales = {};
    orders.forEach(order => {
      order.items.forEach(item => {
        productSales[item.productName] = (productSales[item.productName] || 0) + item.quantity;
      });
    });
    setTopProducts(
      Object.entries(productSales)
        .map(([name, quantity]) => ({ name, quantity }))
        .sort((a, b) => b.quantity - a.quantity)
        .slice(0, 10)
    );

    // Users by role
    const roleCount = {};
    users.forEach(user => {
      roleCount[user.role] = (roleCount[user.role] || 0) + 1;
    });
    setUsersByRole(Object.entries(roleCount).map(([role, count]) => ({ role, count })));

    // Vehicles by brand
    const brandCount = {};
    vehicles.forEach(vehicle => {
      brandCount[vehicle.marca] = (brandCount[vehicle.marca] || 0) + 1;
    });
    setVehiclesByBrand(
      Object.entries(brandCount)
        .map(([brand, count]) => ({ brand, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10)
    );
  }, []);

  const roleLabels = {
    admin: 'Administrador',
    cliente: 'Cliente Particular',
    taller: 'Taller Mecánico',
    concesionario: 'Concesionario'
  };

  return (
    <>
      <Helmet>
        <title>Reportes - Admin AutoParts</title>
        <meta name="description" content="Reportes y estadísticas del sistema" />
      </Helmet>
      
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Reportes y Estadísticas</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Ventas por Mes</h2>
            </div>
            <div className="space-y-3">
              {salesByMonth.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700 font-medium">{item.month}</span>
                  <span className="text-gray-900 font-bold">${item.total.toFixed(2)}</span>
                </div>
              ))}
              {salesByMonth.length === 0 && (
                <p className="text-gray-500 text-center py-4">No hay datos disponibles</p>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Package className="h-6 w-6 text-blue-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Productos Más Vendidos</h2>
            </div>
            <div className="space-y-3">
              {topProducts.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700 font-medium">{item.name}</span>
                  <span className="text-gray-900 font-bold">{item.quantity} unidades</span>
                </div>
              ))}
              {topProducts.length === 0 && (
                <p className="text-gray-500 text-center py-4">No hay datos disponibles</p>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Users className="h-6 w-6 text-purple-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Usuarios por Tipo</h2>
            </div>
            <div className="space-y-3">
              {usersByRole.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700 font-medium">{roleLabels[item.role]}</span>
                  <span className="text-gray-900 font-bold">{item.count}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-yellow-100 p-3 rounded-lg">
                <Car className="h-6 w-6 text-yellow-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">Vehículos por Marca</h2>
            </div>
            <div className="space-y-3">
              {vehiclesByBrand.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <span className="text-gray-700 font-medium">{item.brand}</span>
                  <span className="text-gray-900 font-bold">{item.count}</span>
                </div>
              ))}
              {vehiclesByBrand.length === 0 && (
                <p className="text-gray-500 text-center py-4">No hay datos disponibles</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminReports;
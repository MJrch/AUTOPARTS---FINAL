import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ShoppingBag, ChevronRight } from 'lucide-react';
import { getUserOrders } from '@/services/orderService';
import { Button } from '@/components/ui/button';

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    setOrders(getUserOrders());
  }, []);

  return (
    <>
      <Helmet>
        <title>Mis Pedidos - AutoParts</title>
        <meta name="description" content="Revisa el historial de tus pedidos" />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Mis Pedidos</h1>

        {orders.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <ShoppingBag className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-600 mb-4">No tienes pedidos aún</p>
            <Link to="/catalog">
              <Button>Explorar Productos</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      Pedido #{order.id}
                    </h3>
                    <p className="text-gray-600">
                      {new Date(order.date).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                      {order.status}
                    </span>
                    <p className="text-2xl font-bold text-gray-900 mt-2">
                      ${order.total.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <p className="text-gray-700 mb-2">
                    {order.items.length} producto(s)
                  </p>
                  <Link to={`/orders/${order.id}`}>
                    <Button variant="outline" className="w-full">
                      Ver Detalles
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Orders;
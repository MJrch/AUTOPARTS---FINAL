import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowLeft, Printer } from 'lucide-react';
import { getOrderById } from '@/services/orderService';
import { Button } from '@/components/ui/button';

function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const o = getOrderById(id);
    if (!o) {
      navigate('/orders');
    } else {
      setOrder(o);
    }
  }, [id, navigate]);

  const handlePrint = () => {
    window.print();
  };

  if (!order) return null;

  return (
    <>
      <Helmet>
        <title>{`Pedido #${order.id} - AutoParts`}</title>
        <meta name="description" content={`Detalles del pedido #${order.id}`} />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <div className="no-print mb-6 flex gap-4">
          <Button variant="ghost" onClick={() => navigate('/orders')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver
          </Button>
          <Button variant="outline" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" />
            Imprimir
          </Button>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
          <div className="border-b pb-6 mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Pedido #{order.id}
            </h1>
            <p className="text-gray-600">
              Fecha: {new Date(order.date).toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
            <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium mt-2">
              {order.status}
            </span>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Información del Cliente</h2>
            <div className="space-y-2 text-gray-700">
              <p><span className="font-medium">Nombre:</span> {order.userName}</p>
              <p><span className="font-medium">Email:</span> {order.userEmail}</p>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Productos</h2>
            <div className="space-y-3">
              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">{item.productName}</p>
                    <p className="text-sm text-gray-600">
                      ${item.productPrice.toFixed(2)} x {item.quantity}
                    </p>
                  </div>
                  <p className="font-bold text-gray-900">
                    ${item.subtotal.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t pt-6">
            <div className="flex justify-between items-center text-2xl font-bold">
              <span>Total</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}

export default OrderDetails;
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Check, CreditCard, Truck, ShieldCheck, ArrowRight } from 'lucide-react';
import { getCartWithDetails, getCartTotal } from '@/services/cartService';
import { createOrder } from '@/services/orderService';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { motion } from 'framer-motion';

function Checkout() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  useEffect(() => {
    const items = getCartWithDetails();
    if (items.length === 0) {
      navigate('/cart');
      return;
    }
    setCartItems(items);
    setTotal(getCartTotal());
  }, [navigate]);

  const handleConfirmOrder = async () => {
    setLoading(true);
    
    // Simulate processing time
    setTimeout(async () => {
      try {
        const order = await createOrder({});
        setConfirmedOrder(order);
        setShowSuccessModal(true);
      } catch (error) {
        toast({
          title: 'Error',
          description: error.message,
          variant: 'destructive'
        });
        setLoading(false);
      }
    }, 1500);
  };

  const handleCloseModal = () => {
    setShowSuccessModal(false);
    if (confirmedOrder) {
      navigate(`/orders/${confirmedOrder.id}`);
    }
  };

  return (
    <>
      <Helmet>
        <title>Checkout - AutoParts</title>
        <meta name="description" content="Confirma tu pedido" />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 flex items-center gap-3">
          <span className="bg-red-600 text-white w-10 h-10 rounded-full flex items-center justify-center text-lg">3</span>
          Confirmar Pedido
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Order Items */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">Resumen de Productos</h2>
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div key={item.productId} className="flex justify-between items-center py-2">
                    <div className="flex items-center gap-4">
                       <div className="h-16 w-16 bg-gray-100 rounded-lg overflow-hidden">
                         <img 
                           src={`https://source.unsplash.com/random/100x100/?autoparts,${item.product?.id}`} 
                           className="w-full h-full object-cover" 
                           alt={item.product?.name} 
                           onError={(e) => {e.target.src = 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'}}
                         />
                       </div>
                       <div>
                        <p className="font-bold text-gray-900">{item.product?.name}</p>
                        <p className="text-sm text-gray-500">Cantidad: {item.quantity} x ${item.product?.price.toFixed(2)}</p>
                      </div>
                    </div>
                    <p className="font-bold text-gray-900 text-lg">
                      ${((item.product?.price || 0) * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Payment Method Mockup */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
               <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">Método de Pago</h2>
               <div className="flex gap-4 mb-4">
                 <div className="border-2 border-red-500 bg-red-50 p-4 rounded-lg flex-1 cursor-pointer relative">
                   <div className="absolute top-2 right-2 text-red-600"><Check className="h-5 w-5" /></div>
                   <CreditCard className="h-6 w-6 text-gray-800 mb-2" />
                   <p className="font-bold">Tarjeta de Crédito</p>
                   <p className="text-sm text-gray-500">**** **** **** 4242</p>
                 </div>
                 <div className="border border-gray-200 p-4 rounded-lg flex-1 cursor-pointer opacity-60">
                   <Truck className="h-6 w-6 text-gray-800 mb-2" />
                   <p className="font-bold">Pago contra entrega</p>
                   <p className="text-sm text-gray-500">Efectivo al recibir</p>
                 </div>
               </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24 border-t-4 border-red-600">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Resumen de Pago</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Envío</span>
                  <span className="text-green-600 font-bold">Gratis</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Impuestos (Estimated)</span>
                  <span>${(total * 0.18).toFixed(2)}</span>
                </div>
                <div className="border-t pt-4 flex justify-between items-end">
                  <span className="text-lg font-medium">Total a Pagar</span>
                  <span className="text-3xl font-extrabold text-gray-900">${(total * 1.18).toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-4">
                <Button
                  onClick={handleConfirmOrder}
                  disabled={loading}
                  className="w-full py-6 text-lg bg-red-600 hover:bg-red-700 shadow-lg shadow-red-200 transition-all hover:scale-[1.02]"
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="spinner border-white/30 border-t-white w-5 h-5" />
                      Procesando...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      Confirmar Pedido <ArrowRight className="h-5 w-5" />
                    </div>
                  )}
                </Button>
                
                <div className="flex items-center justify-center gap-2 text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">
                  <ShieldCheck className="h-4 w-4 text-green-600" />
                  <span>Pago 100% Seguro y Encriptado</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Success Modal */}
        <Dialog open={showSuccessModal} onOpenChange={handleCloseModal}>
          <DialogContent className="sm:max-w-md text-center">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 mb-4">
              <Check className="h-10 w-10 text-green-600" />
            </div>
            <DialogHeader>
              <DialogTitle className="text-2xl text-center text-gray-900">¡Pedido Confirmado!</DialogTitle>
              <DialogDescription className="text-center pt-2 text-base">
                Tu pedido ha sido procesado exitosamente. Hemos enviado un correo de confirmación.
              </DialogDescription>
            </DialogHeader>
            
            <div className="bg-gray-50 p-4 rounded-lg mt-4 mb-6 text-left">
               <p className="text-sm text-gray-500 mb-1">ID de Pedido</p>
               <p className="font-mono font-bold text-lg text-gray-900">#{confirmedOrder?.id}</p>
               <div className="border-t border-gray-200 my-2"></div>
               <p className="text-sm text-gray-500 mb-1">Total Pagado</p>
               <p className="font-bold text-lg text-gray-900">${confirmedOrder?.total.toFixed(2)}</p>
            </div>

            <Button onClick={handleCloseModal} className="w-full bg-green-600 hover:bg-green-700">
              Ver Detalles del Pedido
            </Button>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
}

export default Checkout;
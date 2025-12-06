import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { getCartWithDetails, updateCartItem, removeFromCart, getCartTotal } from '@/services/cartService';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  const loadCart = () => {
    setCartItems(getCartWithDetails());
    setTotal(getCartTotal());
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    
    try {
      updateCartItem(productId, newQuantity);
      loadCart();
      toast({
        title: 'Cantidad actualizada',
        description: 'El carrito se actualizó correctamente'
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive'
      });
    }
  };

  const handleRemove = (productId) => {
    try {
      removeFromCart(productId);
      loadCart();
      toast({
        title: 'Producto eliminado',
        description: 'El producto se eliminó del carrito'
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive'
      });
    }
  };

  return (
    <>
      <Helmet>
        <title>Carrito de Compras - AutoParts</title>
        <meta name="description" content="Revisa tu carrito de compras" />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Carrito de Compras</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <ShoppingBag className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-600 mb-4">Tu carrito está vacío</p>
            <Button onClick={() => navigate('/catalog')}>
              Ir al Catálogo
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <div key={item.productId} className="bg-white rounded-lg shadow-md p-4 flex gap-4">
                  <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0">
                    <img className="w-full h-full object-cover rounded-lg" alt={item.product?.name} src="https://images.unsplash.com/photo-1671376354106-d8d21e55dddd" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-900">{item.product?.name}</h3>
                    <p className="text-sm text-gray-600">{item.product?.brand}</p>
                    <p className="text-lg font-bold text-gray-900 mt-2">
                      ${item.product?.price.toFixed(2)}
                    </p>
                  </div>

                  <div className="flex flex-col items-end justify-between">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemove(item.productId)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="text-lg font-bold w-12 text-center">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Resumen del Pedido</h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Envío</span>
                    <span>Gratis</span>
                  </div>
                  <div className="border-t pt-3 flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <Button onClick={() => navigate('/checkout')} className="w-full py-6 text-lg">
                  Proceder al Checkout
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default Cart;
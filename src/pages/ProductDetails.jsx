import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowLeft, ShoppingCart, Minus, Plus } from 'lucide-react';
import { getProductById } from '@/services/productService';
import { addToCart } from '@/services/cartService';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const p = getProductById(id);
    if (!p) {
      navigate('/catalog');
    } else {
      setProduct(p);
    }
  }, [id, navigate]);

  const handleAddToCart = () => {
    try {
      addToCart(product.id, quantity);
      toast({
        title: 'Producto agregado',
        description: `${quantity} unidad(es) agregadas al carrito`
      });
      navigate('/cart');
    } catch (error) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive'
      });
    }
  };

  if (!product) return null;

  return (
    <>
      <Helmet>
        <title>{`${product.name} - AutoParts`}</title>
        <meta name="description" content={product.description} />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate('/catalog')} className="mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver al Catálogo
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="aspect-square bg-gray-200 rounded-lg flex items-center justify-center">
              <img className="w-full h-full object-cover rounded-lg" alt={product.name} src="https://images.unsplash.com/photo-1689142335476-f3b5165179ea" />
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <span className="text-sm font-semibold text-blue-600 uppercase">{product.category}</span>
              <h1 className="text-4xl font-bold text-gray-900 mt-2">{product.name}</h1>
              <p className="text-xl text-gray-600 mt-2">{product.brand}</p>
            </div>

            <div className="border-t border-b py-4">
              <p className="text-4xl font-bold text-gray-900">${product.price.toFixed(2)}</p>
              <p className="text-gray-600 mt-2">Stock disponible: {product.stock} unidades</p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Descripción</h2>
              <p className="text-gray-700">{product.description}</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cantidad</label>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="text-2xl font-bold w-16 text-center">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <Button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="w-full py-6 text-lg"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Agregar al Carrito
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductDetails;
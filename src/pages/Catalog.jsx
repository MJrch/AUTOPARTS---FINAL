import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Search, ShoppingCart, Filter, Tag, Star } from 'lucide-react';
import { getProducts, getCategories, searchProducts, filterProducts } from '@/services/productService';
import { addToCart } from '@/services/cartService';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { motion, AnimatePresence } from 'framer-motion';

function Catalog() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for better UX
    setTimeout(() => {
      setProducts(getProducts());
      setCategories(getCategories());
      setLoading(false);
    }, 800);
  }, []);

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query.trim()) {
      setProducts(searchProducts(query));
      setSelectedCategory('');
    } else {
      setProducts(getProducts());
    }
  };

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category);
    setSearchQuery('');
    if (category) {
      setProducts(filterProducts(category));
    } else {
      setProducts(getProducts());
    }
  };

  const handleAddToCart = (productId) => {
    try {
      addToCart(productId, 1);
      toast({
        title: '¡Producto agregado!',
        description: 'Revisa tu carrito para finalizar la compra.',
        variant: 'success'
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
        <title>Catálogo de Productos - AutoParts</title>
        <meta name="description" content="Explora nuestro catálogo completo de repuestos automotrices de calidad" />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Catálogo de Productos</h1>
            <p className="text-gray-600 mt-1">Encuentra las mejores piezas para tu vehículo</p>
          </div>
          
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por nombre, marca o categoría..."
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-red-500 focus:border-transparent shadow-sm transition-all"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8 overflow-x-auto pb-2">
          <div className="flex gap-3">
            <Button
              variant={selectedCategory === '' ? 'default' : 'outline'}
              onClick={() => handleCategoryFilter('')}
              className={selectedCategory === '' ? 'bg-red-600 hover:bg-red-700' : 'border-gray-300 text-gray-600'}
            >
              <Filter className="h-4 w-4 mr-2" />
              Todos
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => handleCategoryFilter(category)}
                className={selectedCategory === category ? 'bg-red-600 hover:bg-red-700' : 'border-gray-300 text-gray-600'}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden h-[400px] animate-pulse">
                <div className="bg-gray-200 h-48 w-full"></div>
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                  <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="pt-4 flex justify-between items-center">
                    <div className="h-8 bg-gray-200 rounded w-1/3"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {products.map((product) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={product.id} 
                  className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 card-hover flex flex-col h-full"
                >
                  <div className="relative group">
                    <div className="aspect-[4/3] bg-gray-100 flex items-center justify-center overflow-hidden">
                      <img 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                        alt={product.name} 
                        src={`https://source.unsplash.com/random/400x300/?autoparts,${product.category},${product.id}`} 
                        onError={(e) => {e.target.src = 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80'}}
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <Link to={`/product/${product.id}`}>
                          <Button variant="secondary" className="rounded-full font-bold">Ver Detalles</Button>
                        </Link>
                      </div>
                    </div>
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-gray-900 shadow-sm flex items-center gap-1">
                      <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                      4.8
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-bold px-2 py-1 bg-red-50 text-red-600 rounded uppercase tracking-wide">
                        {product.category}
                      </span>
                      {product.stock < 10 && product.stock > 0 && (
                        <span className="text-xs font-bold text-orange-600 animate-pulse">
                          ¡Poco stock!
                        </span>
                      )}
                    </div>
                    
                    <Link to={`/product/${product.id}`} className="group">
                      <h3 className="font-bold text-lg text-gray-900 mt-1 mb-1 group-hover:text-red-600 transition-colors line-clamp-2">
                        {product.name}
                      </h3>
                    </Link>
                    
                    <p className="text-sm text-gray-500 mb-4 flex items-center gap-1">
                      <Tag className="h-3 w-3" /> {product.brand}
                    </p>
                    
                    <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-extrabold text-gray-900">${product.price.toFixed(2)}</span>
                      </div>
                      
                      <Button
                        onClick={() => handleAddToCart(product.id)}
                        disabled={product.stock === 0}
                        size="icon"
                        className="rounded-full h-10 w-10 bg-red-600 hover:bg-red-700 shadow-lg shadow-red-200"
                      >
                        <ShoppingCart className="h-5 w-5 text-white" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

        {products.length === 0 && !loading && (
          <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No se encontraron productos</h3>
            <p className="text-gray-600 mb-6">Intenta ajustar tu búsqueda o filtros</p>
            <Button onClick={() => {
              setSearchQuery('');
              setSelectedCategory('');
              setProducts(getProducts());
            }} variant="outline">
              Ver todos los productos
            </Button>
          </div>
        )}
      </div>
    </>
  );
}

export default Catalog;
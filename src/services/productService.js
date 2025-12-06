const PRODUCTS_KEY = 'autoparts_products';

export const getProducts = () => {
  return JSON.parse(localStorage.getItem(PRODUCTS_KEY) || '[]');
};

export const getProductById = (id) => {
  const products = getProducts();
  return products.find(p => p.id === parseInt(id));
};

export const filterProducts = (category) => {
  const products = getProducts();
  if (!category) return products;
  return products.filter(p => p.category === category);
};

export const searchProducts = (query) => {
  const products = getProducts();
  if (!query) return products;
  
  const lowerQuery = query.toLowerCase();
  return products.filter(p => 
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery) ||
    p.category.toLowerCase().includes(lowerQuery) ||
    p.brand.toLowerCase().includes(lowerQuery)
  );
};

export const addProduct = (productData) => {
  const products = getProducts();
  
  const newProduct = {
    id: Date.now(),
    ...productData,
    createdAt: new Date().toISOString()
  };
  
  products.push(newProduct);
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  
  return newProduct;
};

export const updateProduct = (id, productData) => {
  const products = getProducts();
  const index = products.findIndex(p => p.id === parseInt(id));
  
  if (index === -1) throw new Error('Producto no encontrado');
  
  products[index] = {
    ...products[index],
    ...productData,
    updatedAt: new Date().toISOString()
  };
  
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  return products[index];
};

export const deleteProduct = (id) => {
  const products = getProducts();
  const filtered = products.filter(p => p.id !== parseInt(id));
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(filtered));
};

export const getCategories = () => {
  const products = getProducts();
  const categories = [...new Set(products.map(p => p.category))];
  return categories;
};
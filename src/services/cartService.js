import { getCurrentUser } from '@/services/authService';
import { getProductById } from '@/services/productService';

const CART_KEY = 'autoparts_cart';

export const getCart = () => {
  const user = getCurrentUser();
  if (!user) return [];
  
  const allCarts = JSON.parse(localStorage.getItem(CART_KEY) || '{}');
  return allCarts[user.id] || [];
};

export const addToCart = (productId, quantity = 1) => {
  const user = getCurrentUser();
  if (!user) throw new Error('Debes iniciar sesión');
  
  const product = getProductById(productId);
  if (!product) throw new Error('Producto no encontrado');
  
  const allCarts = JSON.parse(localStorage.getItem(CART_KEY) || '{}');
  const userCart = allCarts[user.id] || [];
  
  const existingItem = userCart.find(item => item.productId === productId);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    userCart.push({
      productId,
      quantity,
      addedAt: new Date().toISOString()
    });
  }
  
  allCarts[user.id] = userCart;
  localStorage.setItem(CART_KEY, JSON.stringify(allCarts));
  
  return userCart;
};

export const updateCartItem = (productId, quantity) => {
  const user = getCurrentUser();
  if (!user) throw new Error('Debes iniciar sesión');
  
  const allCarts = JSON.parse(localStorage.getItem(CART_KEY) || '{}');
  const userCart = allCarts[user.id] || [];
  
  const item = userCart.find(item => item.productId === productId);
  if (item) {
    item.quantity = quantity;
  }
  
  allCarts[user.id] = userCart;
  localStorage.setItem(CART_KEY, JSON.stringify(allCarts));
  
  return userCart;
};

export const removeFromCart = (productId) => {
  const user = getCurrentUser();
  if (!user) throw new Error('Debes iniciar sesión');
  
  const allCarts = JSON.parse(localStorage.getItem(CART_KEY) || '{}');
  const userCart = allCarts[user.id] || [];
  
  allCarts[user.id] = userCart.filter(item => item.productId !== productId);
  localStorage.setItem(CART_KEY, JSON.stringify(allCarts));
  
  return allCarts[user.id];
};

export const clearCart = () => {
  const user = getCurrentUser();
  if (!user) throw new Error('Debes iniciar sesión');
  
  const allCarts = JSON.parse(localStorage.getItem(CART_KEY) || '{}');
  allCarts[user.id] = [];
  localStorage.setItem(CART_KEY, JSON.stringify(allCarts));
};

export const getCartWithDetails = () => {
  const cart = getCart();
  return cart.map(item => {
    const product = getProductById(item.productId);
    return {
      ...item,
      product
    };
  });
};

export const getCartTotal = () => {
  const cartItems = getCartWithDetails();
  return cartItems.reduce((total, item) => {
    return total + (item.product?.price || 0) * item.quantity;
  }, 0);
};
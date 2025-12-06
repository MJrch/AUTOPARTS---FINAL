import { getCurrentUser } from '@/services/authService';
import { getCartWithDetails, clearCart } from '@/services/cartService';

const ORDERS_KEY = 'autoparts_orders';

export const createOrder = (orderData) => {
  const user = getCurrentUser();
  if (!user) throw new Error('Debes iniciar sesión');
  
  const cartItems = getCartWithDetails();
  if (cartItems.length === 0) throw new Error('El carrito está vacío');
  
  const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
  
  const total = cartItems.reduce((sum, item) => {
    return sum + (item.product?.price || 0) * item.quantity;
  }, 0);
  
  const newOrder = {
    id: Date.now(),
    userId: user.id,
    userName: user.name,
    userEmail: user.email,
    items: cartItems.map(item => ({
      productId: item.productId,
      productName: item.product?.name,
      productPrice: item.product?.price,
      quantity: item.quantity,
      subtotal: (item.product?.price || 0) * item.quantity
    })),
    total,
    status: 'completado',
    date: new Date().toISOString(),
    ...orderData
  };
  
  orders.push(newOrder);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  
  clearCart();
  
  return newOrder;
};

export const getUserOrders = () => {
  const user = getCurrentUser();
  if (!user) return [];
  
  const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
  return orders.filter(o => o.userId === user.id).sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  );
};

export const getOrderById = (id) => {
  const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
  return orders.find(o => o.id === parseInt(id));
};

export const getAllOrders = () => {
  const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
  return orders.sort((a, b) => new Date(b.date) - new Date(a.date));
};

export const updateOrderStatus = (id, status) => {
  const orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]');
  const order = orders.find(o => o.id === parseInt(id));
  
  if (!order) throw new Error('Pedido no encontrado');
  
  order.status = status;
  order.updatedAt = new Date().toISOString();
  
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  return order;
};
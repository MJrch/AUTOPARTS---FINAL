import { initializeData } from '@/services/initService';

const USERS_KEY = 'autoparts_users';
const CURRENT_USER_KEY = 'autoparts_current_user';

export const registerUser = (userData) => {
  initializeData();
  
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  
  // Check if email already exists
  if (users.some(user => user.email === userData.email)) {
    throw new Error('El correo electrónico ya está registrado');
  }
  
  const newUser = {
    id: Date.now(),
    name: userData.name,
    email: userData.email,
    password: userData.password,
    role: userData.role || 'cliente',
    active: true,
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  
  return newUser;
};

export const loginUser = (email, password) => {
  initializeData();
  
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    throw new Error('Credenciales inválidas');
  }
  
  if (!user.active) {
    throw new Error('Usuario desactivado');
  }
  
  const { password: _, ...userWithoutPassword } = user;
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword));
  
  return userWithoutPassword;
};

export const logout = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const getCurrentUser = () => {
  const userStr = localStorage.getItem(CURRENT_USER_KEY);
  return userStr ? JSON.parse(userStr) : null;
};

export const requireLogin = () => {
  const user = getCurrentUser();
  if (!user) {
    throw new Error('Debes iniciar sesión');
  }
  return user;
};

export const requireAdmin = () => {
  const user = requireLogin();
  if (user.role !== 'admin') {
    throw new Error('Acceso denegado');
  }
  return user;
};

export const isAuthenticated = () => {
  return getCurrentUser() !== null;
};

export const isAdmin = () => {
  const user = getCurrentUser();
  return user && user.role === 'admin';
};
const USERS_KEY = 'autoparts_users';

export const getAllUsers = () => {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
};

export const getUserById = (id) => {
  const users = getAllUsers();
  return users.find(u => u.id === parseInt(id));
};

export const updateUser = (id, userData) => {
  const users = getAllUsers();
  const index = users.findIndex(u => u.id === parseInt(id));
  
  if (index === -1) throw new Error('Usuario no encontrado');
  
  users[index] = {
    ...users[index],
    ...userData,
    updatedAt: new Date().toISOString()
  };
  
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return users[index];
};

export const toggleUserActive = (id) => {
  const users = getAllUsers();
  const user = users.find(u => u.id === parseInt(id));
  
  if (!user) throw new Error('Usuario no encontrado');
  if (user.role === 'admin') throw new Error('No se puede desactivar un administrador');
  
  user.active = !user.active;
  user.updatedAt = new Date().toISOString();
  
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  return user;
};
import { getCurrentUser } from '@/services/authService';

const VEHICLES_KEY = 'autoparts_vehicles';

export const getUserVehicles = () => {
  const user = getCurrentUser();
  if (!user) return [];
  
  const vehicles = JSON.parse(localStorage.getItem(VEHICLES_KEY) || '[]');
  return vehicles.filter(v => v.userId === user.id);
};

export const getVehicleById = (id) => {
  const vehicles = JSON.parse(localStorage.getItem(VEHICLES_KEY) || '[]');
  return vehicles.find(v => v.id === parseInt(id));
};

export const addVehicle = (vehicleData) => {
  const user = getCurrentUser();
  if (!user) throw new Error('Debes iniciar sesión');
  
  const vehicles = JSON.parse(localStorage.getItem(VEHICLES_KEY) || '[]');
  
  const newVehicle = {
    id: Date.now(),
    userId: user.id,
    placa: vehicleData.placa,
    marca: vehicleData.marca,
    modelo: vehicleData.modelo,
    año: vehicleData.año,
    motor: vehicleData.motor,
    createdAt: new Date().toISOString()
  };
  
  vehicles.push(newVehicle);
  localStorage.setItem(VEHICLES_KEY, JSON.stringify(vehicles));
  
  return newVehicle;
};

export const updateVehicle = (id, vehicleData) => {
  const user = getCurrentUser();
  if (!user) throw new Error('Debes iniciar sesión');
  
  const vehicles = JSON.parse(localStorage.getItem(VEHICLES_KEY) || '[]');
  const index = vehicles.findIndex(v => v.id === parseInt(id));
  
  if (index === -1) throw new Error('Vehículo no encontrado');
  if (vehicles[index].userId !== user.id) throw new Error('No tienes permiso para editar este vehículo');
  
  vehicles[index] = {
    ...vehicles[index],
    ...vehicleData,
    updatedAt: new Date().toISOString()
  };
  
  localStorage.setItem(VEHICLES_KEY, JSON.stringify(vehicles));
  return vehicles[index];
};

export const deleteVehicle = (id) => {
  const user = getCurrentUser();
  if (!user) throw new Error('Debes iniciar sesión');
  
  const vehicles = JSON.parse(localStorage.getItem(VEHICLES_KEY) || '[]');
  const vehicle = vehicles.find(v => v.id === parseInt(id));
  
  if (!vehicle) throw new Error('Vehículo no encontrado');
  if (vehicle.userId !== user.id) throw new Error('No tienes permiso para eliminar este vehículo');
  
  const filtered = vehicles.filter(v => v.id !== parseInt(id));
  localStorage.setItem(VEHICLES_KEY, JSON.stringify(filtered));
};

export const getAllVehicles = () => {
  return JSON.parse(localStorage.getItem(VEHICLES_KEY) || '[]');
};
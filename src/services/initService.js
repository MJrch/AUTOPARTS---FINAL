const USERS_KEY = 'autoparts_users';
const PRODUCTS_KEY = 'autoparts_products';
const INIT_FLAG_KEY = 'autoparts_initialized';

const adminUser = {
  id: 1,
  name: "Administrador",
  email: "admin@autoparts.com",
  password: "admin123",
  role: "admin",
  active: true,
  createdAt: new Date().toISOString()
};

const mockProducts = [
  {
    id: 1,
    name: "Filtro de Aceite Premium",
    category: "Filtros",
    description: "Filtro de aceite de alta calidad para mayor durabilidad del motor",
    price: 15.99,
    stock: 50,
    image: "oil-filter",
    brand: "AutoParts Pro"
  },
  {
    id: 2,
    name: "Aceite de Motor 5W-30",
    category: "Aceites",
    description: "Aceite sintético de alta performance para motores modernos",
    price: 45.50,
    stock: 30,
    image: "motor-oil",
    brand: "LubriMax"
  },
  {
    id: 3,
    name: "Neumático 195/65R15",
    category: "Neumáticos",
    description: "Neumático de alta durabilidad para todo tipo de terreno",
    price: 85.00,
    stock: 20,
    image: "tire",
    brand: "RoadGrip"
  },
  {
    id: 4,
    name: "Batería 12V 75Ah",
    category: "Baterías",
    description: "Batería de alta capacidad y larga vida útil",
    price: 120.00,
    stock: 15,
    image: "battery",
    brand: "PowerMax"
  },
  {
    id: 5,
    name: "Pastillas de Freno Delanteras",
    category: "Frenos",
    description: "Pastillas de freno de alta calidad para frenado seguro",
    price: 55.00,
    stock: 40,
    image: "brake-pads",
    brand: "SafeBrake"
  },
  {
    id: 6,
    name: "Amortiguador Delantero",
    category: "Suspensión",
    description: "Amortiguador de gas para mayor confort y seguridad",
    price: 95.00,
    stock: 25,
    image: "shock-absorber",
    brand: "ComfortRide"
  },
  {
    id: 7,
    name: "Filtro de Aire",
    category: "Filtros",
    description: "Filtro de aire de alta eficiencia para mejor rendimiento del motor",
    price: 18.50,
    stock: 60,
    image: "air-filter",
    brand: "AirFlow"
  },
  {
    id: 8,
    name: "Bujías de Encendido (Set 4)",
    category: "Sistema Eléctrico",
    description: "Bujías de alta calidad para encendido óptimo",
    price: 32.00,
    stock: 35,
    image: "spark-plugs",
    brand: "IgnitePro"
  },
  {
    id: 9,
    name: "Radiador de Aluminio",
    category: "Sistema de Enfriamiento",
    description: "Radiador de aluminio de alta eficiencia térmica",
    price: 150.00,
    stock: 10,
    image: "radiator",
    brand: "CoolMax"
  },
  {
    id: 10,
    name: "Alternador 90A",
    category: "Sistema Eléctrico",
    description: "Alternador de alta capacidad para sistemas eléctricos exigentes",
    price: 180.00,
    stock: 12,
    image: "alternator",
    brand: "PowerGen"
  }
];

export const initializeData = () => {
  const initialized = localStorage.getItem(INIT_FLAG_KEY);
  
  if (!initialized) {
    // Initialize users with admin
    localStorage.setItem(USERS_KEY, JSON.stringify([adminUser]));
    
    // Initialize products
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(mockProducts));
    
    // Set initialization flag
    localStorage.setItem(INIT_FLAG_KEY, 'true');
  }
};
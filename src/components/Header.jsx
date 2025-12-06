import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, User, LogOut, LayoutDashboard, Car, Menu, X } from 'lucide-react';
import { getCurrentUser, logout, isAdmin } from '@/services/authService';
import { getCart } from '@/services/cartService';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { motion, AnimatePresence } from 'framer-motion';

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = getCurrentUser();
  const cart = getCart();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-gray-900 text-white shadow-lg sticky top-0 z-50 border-b-4 border-red-600">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-red-600 p-2 rounded-lg group-hover:bg-red-700 transition-colors">
              <Car className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight">
              Auto<span className="text-red-500">Parts</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {user ? (
              <nav className="flex items-center gap-2">
                {!isAdmin() && (
                  <>
                    <Link to="/catalog">
                      <Button 
                        variant="ghost" 
                        className={`text-white hover:text-red-400 hover:bg-white/10 ${isActive('/catalog') ? 'text-red-400 bg-white/10' : ''}`}
                      >
                        Catálogo
                      </Button>
                    </Link>
                    <Link to="/vehicles">
                      <Button 
                        variant="ghost" 
                        className={`text-white hover:text-red-400 hover:bg-white/10 ${isActive('/vehicles') ? 'text-red-400 bg-white/10' : ''}`}
                      >
                        Mis Vehículos
                      </Button>
                    </Link>
                    <Link to="/orders">
                      <Button 
                        variant="ghost" 
                        className={`text-white hover:text-red-400 hover:bg-white/10 ${isActive('/orders') ? 'text-red-400 bg-white/10' : ''}`}
                      >
                        Mis Pedidos
                      </Button>
                    </Link>
                    <Link to="/cart" className="relative mx-2">
                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                        <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 relative">
                          <ShoppingCart className="h-5 w-5" />
                          {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-gray-900">
                              {cartCount}
                            </span>
                          )}
                        </Button>
                      </motion.div>
                    </Link>
                  </>
                )}

                {isAdmin() && (
                  <Link to="/admin/dashboard">
                    <Button variant="ghost" className="text-white hover:text-red-400 hover:bg-white/10">
                      <LayoutDashboard className="h-4 w-4 mr-2" />
                      Panel Admin
                    </Button>
                  </Link>
                )}

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center gap-2 pl-2 pr-4 text-white hover:bg-white/10">
                      <div className="h-8 w-8 rounded-full bg-red-600 flex items-center justify-center text-sm font-bold">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="max-w-[100px] truncate">{user.name}</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 mt-2 border-red-200">
                    <DropdownMenuItem onClick={() => navigate('/profile')} className="cursor-pointer hover:bg-red-50 hover:text-red-700">
                      <User className="h-4 w-4 mr-2" />
                      Mi Perfil
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600 hover:bg-red-50 hover:text-red-700">
                      <LogOut className="h-4 w-4 mr-2" />
                      Cerrar Sesión
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </nav>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login">
                  <Button variant="ghost" className="text-white hover:text-red-400 hover:bg-white/10">Iniciar Sesión</Button>
                </Link>
                <Link to="/register">
                  <Button className="bg-red-600 hover:bg-red-700 text-white border-none">Registrarse</Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
             {user && !isAdmin() && (
                <Link to="/cart" className="relative">
                  <div className="relative">
                    <ShoppingCart className="h-6 w-6 text-white" />
                    {cartCount > 0 && (
                      <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-gray-900">
                        {cartCount}
                      </span>
                    )}
                  </div>
                </Link>
             )}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white focus:outline-none"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-gray-800 border-t border-gray-700 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {user ? (
                <>
                  <div className="flex items-center gap-3 pb-4 border-b border-gray-700">
                    <div className="h-10 w-10 rounded-full bg-red-600 flex items-center justify-center text-lg font-bold">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-white">{user.name}</p>
                      <p className="text-sm text-gray-400">{user.email}</p>
                    </div>
                  </div>
                  
                  <nav className="flex flex-col gap-2">
                    {!isAdmin() && (
                      <>
                        <Link to="/catalog" onClick={() => setIsMobileMenuOpen(false)}>
                          <Button variant="ghost" className="w-full justify-start text-white hover:bg-white/10">Catálogo</Button>
                        </Link>
                        <Link to="/vehicles" onClick={() => setIsMobileMenuOpen(false)}>
                          <Button variant="ghost" className="w-full justify-start text-white hover:bg-white/10">Mis Vehículos</Button>
                        </Link>
                        <Link to="/orders" onClick={() => setIsMobileMenuOpen(false)}>
                          <Button variant="ghost" className="w-full justify-start text-white hover:bg-white/10">Mis Pedidos</Button>
                        </Link>
                      </>
                    )}
                    
                    {isAdmin() && (
                      <Link to="/admin/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                        <Button variant="ghost" className="w-full justify-start text-white hover:bg-white/10">
                          <LayoutDashboard className="h-4 w-4 mr-2" />
                          Panel Admin
                        </Button>
                      </Link>
                    )}
                    
                    <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button variant="ghost" className="w-full justify-start text-white hover:bg-white/10">Mi Perfil</Button>
                    </Link>
                    
                    <Button 
                      variant="destructive" 
                      className="w-full justify-start mt-2"
                      onClick={() => {
                        handleLogout();
                        setIsMobileMenuOpen(false);
                      }}
                    >
                      <LogOut className="h-4 w-4 mr-2" />
                      Cerrar Sesión
                    </Button>
                  </nav>
                </>
              ) : (
                <div className="flex flex-col gap-3">
                  <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="ghost" className="w-full text-white border border-gray-600">Iniciar Sesión</Button>
                  </Link>
                  <Link to="/register" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button className="w-full bg-red-600 hover:bg-red-700">Registrarse</Button>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;
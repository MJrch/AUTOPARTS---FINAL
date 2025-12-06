import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Car, Lock, Mail, ArrowRight } from 'lucide-react';
import { loginUser } from '@/services/authService';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { motion } from 'framer-motion';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const user = await loginUser(formData.email, formData.password);
      
      toast({
        title: '¡Bienvenido de nuevo!',
        description: `Hola ${user.name}, nos alegra verte otra vez.`,
        variant: 'success'
      });
      
      if (user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/catalog');
      }
    } catch (error) {
      toast({
        title: 'Error de acceso',
        description: error.message,
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Iniciar Sesión - AutoParts</title>
        <meta name="description" content="Accede a tu cuenta de AutoParts" />
      </Helmet>
      
      <div className="min-h-screen flex flex-col md:flex-row bg-gray-50">
        {/* Left Side - Image/Brand */}
        <div className="md:w-1/2 bg-gray-900 relative overflow-hidden flex flex-col justify-center items-center text-white p-12">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-30"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-red-900/90 to-gray-900/90"></div>
          
          <div className="relative z-10 text-center">
            <Link to="/" className="inline-block mb-6">
              <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm">
                <Car className="h-16 w-16 text-white" />
              </div>
            </Link>
            <h2 className="text-4xl font-bold mb-4">Bienvenido a AutoParts</h2>
            <p className="text-lg text-gray-300 max-w-md mx-auto">
              La plataforma líder en repuestos automotrices. Calidad, velocidad y confianza para tu vehículo.
            </p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="md:w-1/2 flex items-center justify-center p-6 md:p-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100"
          >
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Iniciar Sesión</h1>
              <p className="text-gray-600">Ingresa tus credenciales para continuar</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700 ml-1">
                  Correo Electrónico
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="email"
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all bg-gray-50 focus:bg-white"
                    placeholder="ejemplo@correo.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between ml-1">
                  <label className="block text-sm font-medium text-gray-700">
                    Contraseña
                  </label>
                  <a href="#" className="text-sm text-red-600 hover:text-red-700 font-medium">
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="password"
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all bg-gray-50 focus:bg-white"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                </div>
              </div>

              <Button type="submit" className="w-full py-6 text-lg font-bold" disabled={loading}>
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Accediendo...
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    Iniciar Sesión <ArrowRight className="h-5 w-5" />
                  </div>
                )}
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <div className="bg-blue-50 rounded-lg p-4 mb-6 border border-blue-100">
                <p className="text-xs font-bold text-blue-800 mb-1 uppercase tracking-wide">Credenciales Demo:</p>
                <div className="flex justify-between text-sm text-blue-700">
                  <span>admin@autoparts.com</span>
                  <span className="font-mono bg-blue-100 px-2 rounded">admin123</span>
                </div>
              </div>

              <p className="text-center text-gray-600">
                ¿No tienes cuenta?{' '}
                <Link to="/register" className="text-red-600 hover:text-red-700 font-bold hover:underline">
                  Regístrate Gratis
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}

export default Login;
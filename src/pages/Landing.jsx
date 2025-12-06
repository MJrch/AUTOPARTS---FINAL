import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Car, Wrench, ShieldCheck, Truck, ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getCurrentUser } from '@/services/authService';

function Landing() {
  const user = getCurrentUser();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>AutoParts - Calidad para tu Vehículo</title>
        <meta name="description" content="La mejor tienda de repuestos automotrices. Encuentra todo lo que necesitas para tu vehículo en un solo lugar." />
      </Helmet>

      <div className="bg-white">
        {/* Hero Section */}
        <section className="relative bg-gray-900 text-white overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/90 to-transparent"></div>
          
          <div className="container mx-auto px-4 py-24 relative z-10">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="max-w-2xl"
            >
              <motion.div variants={itemVariants} className="inline-block bg-red-600 text-white px-4 py-1 rounded-full text-sm font-bold mb-6 shadow-lg">
                #1 EN REPUESTOS AUTOMOTRICES
              </motion.div>
              
              <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
                Potencia Tu <span className="text-red-500">Pasión</span> Sobre Ruedas
              </motion.h1>
              
              <motion.p variants={itemVariants} className="text-xl text-gray-300 mb-8 leading-relaxed">
                Encuentra los mejores repuestos para tu vehículo con garantía de calidad. 
                Desde mantenimiento básico hasta piezas de alto rendimiento.
              </motion.p>
              
              <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
                {user ? (
                  <Link to="/catalog">
                    <Button size="lg" className="text-lg px-8 py-6 bg-red-600 hover:bg-red-700 border-none shadow-xl shadow-red-900/20">
                      Ir al Catálogo <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link to="/register">
                      <Button size="lg" className="text-lg px-8 py-6 bg-red-600 hover:bg-red-700 border-none shadow-xl shadow-red-900/20">
                        Comenzar Ahora <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </Link>
                    <Link to="/login">
                      <Button variant="outline" size="lg" className="text-lg px-8 py-6 border-2 text-white border-white hover:bg-white hover:text-gray-900">
                        Iniciar Sesión
                      </Button>
                    </Link>
                  </>
                )}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">¿Por qué elegir AutoParts?</h2>
              <p className="text-lg text-gray-600">Nos dedicamos a ofrecerte la mejor experiencia en la compra de repuestos, garantizando calidad y servicio.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: ShieldCheck,
                  title: "Garantía Asegurada",
                  description: "Todos nuestros productos cuentan con garantía de fábrica para tu tranquilidad."
                },
                {
                  icon: Truck,
                  title: "Envíos Rápidos",
                  description: "Recibe tus repuestos en tiempo récord. Enviamos a todo el país."
                },
                {
                  icon: Wrench,
                  title: "Soporte Técnico",
                  description: "Equipo de expertos listos para ayudarte a encontrar la pieza exacta."
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-red-600 hover:shadow-xl transition-all duration-300"
                >
                  <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
                    <feature.icon className="h-8 w-8 text-red-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{feature.title}</h3>
                  <p className="text-gray-600 text-center">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-red-700 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-red-600 rounded-full opacity-50 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-red-800 rounded-full opacity-50 blur-3xl"></div>
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">¿Listo para mejorar tu vehículo?</h2>
            <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
              Únete a miles de clientes satisfechos que confían en AutoParts para mantener sus vehículos en perfecto estado.
            </p>
            <Link to="/catalog">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-red-700 px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:bg-gray-100 transition-colors"
              >
                Explorar Catálogo
              </motion.button>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}

export default Landing;
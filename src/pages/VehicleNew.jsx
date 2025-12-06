import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { ArrowLeft, Car, Save } from 'lucide-react';
import { addVehicle } from '@/services/vehicleService';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { motion } from 'framer-motion';

function VehicleNew() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    placa: '',
    marca: '',
    modelo: '',
    año: '',
    motor: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate loading
    setTimeout(() => {
      try {
        addVehicle(formData);
        toast({
          title: '¡Vehículo Agregado!',
          description: 'Tu vehículo ha sido registrado exitosamente.',
          variant: 'success'
        });
        navigate('/vehicles');
      } catch (error) {
        toast({
          title: 'Error',
          description: error.message,
          variant: 'destructive'
        });
      } finally {
        setLoading(false);
      }
    }, 800);
  };

  return (
    <>
      <Helmet>
        <title>Agregar Vehículo - AutoParts</title>
        <meta name="description" content="Agrega un nuevo vehículo a tu cuenta" />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <Button variant="ghost" onClick={() => navigate('/vehicles')} className="mb-6 hover:bg-gray-100">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver a mis vehículos
        </Button>

        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Car className="h-8 w-8 text-red-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Agregar Nuevo Vehículo</h1>
            <p className="text-gray-600 mt-2">Registra los datos de tu auto para encontrar repuestos compatibles más rápido.</p>
          </div>

          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit} 
            className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-red-700"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700">
                  Marca <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Toyota"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                  value={formData.marca}
                  onChange={(e) => setFormData({ ...formData, marca: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700">
                  Modelo <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: Corolla"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                  value={formData.modelo}
                  onChange={(e) => setFormData({ ...formData, modelo: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700">
                  Año <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  required
                  min="1900"
                  max={new Date().getFullYear() + 1}
                  placeholder="Ej: 2020"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                  value={formData.año}
                  onChange={(e) => setFormData({ ...formData, año: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700">
                  Motor <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ej: 1.8L"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                  value={formData.motor}
                  onChange={(e) => setFormData({ ...formData, motor: e.target.value })}
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <label className="block text-sm font-bold text-gray-700">
                  Placa / Matrícula <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="ABC-123"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all uppercase font-mono"
                  value={formData.placa}
                  onChange={(e) => setFormData({ ...formData, placa: e.target.value.toUpperCase() })}
                />
              </div>
            </div>

            <div className="mt-8">
              <Button type="submit" className="w-full py-6 text-lg font-bold shadow-lg shadow-red-200 hover:shadow-xl transition-all" disabled={loading}>
                {loading ? (
                   <div className="flex items-center gap-2">
                     <div className="spinner border-white/30 border-t-white w-5 h-5" />
                     Guardando...
                   </div>
                ) : (
                  <div className="flex items-center justify-center gap-2">
                    <Save className="h-5 w-5" />
                    Guardar Vehículo
                  </div>
                )}
              </Button>
            </div>
          </motion.form>
        </div>
      </div>
    </>
  );
}

export default VehicleNew;
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Plus, Edit, Trash2, Car } from 'lucide-react';
import { getUserVehicles, deleteVehicle } from '@/services/vehicleService';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';

function Vehicles() {
  const [vehicles, setVehicles] = useState([]);

  const loadVehicles = () => {
    setVehicles(getUserVehicles());
  };

  useEffect(() => {
    loadVehicles();
  }, []);

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de eliminar este vehículo?')) {
      try {
        deleteVehicle(id);
        loadVehicles();
        toast({
          title: 'Vehículo eliminado',
          description: 'El vehículo se eliminó correctamente'
        });
      } catch (error) {
        toast({
          title: 'Error',
          description: error.message,
          variant: 'destructive'
        });
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>Mis Vehículos - AutoParts</title>
        <meta name="description" content="Gestiona tus vehículos registrados" />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Mis Vehículos</h1>
          <Link to="/vehicles/new">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Agregar Vehículo
            </Button>
          </Link>
        </div>

        {vehicles.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <Car className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-600 mb-4">No tienes vehículos registrados</p>
            <Link to="/vehicles/new">
              <Button>Agregar tu Primer Vehículo</Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map((vehicle) => (
              <div key={vehicle.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Car className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex gap-2">
                    <Link to={`/vehicles/edit/${vehicle.id}`}>
                      <Button variant="outline" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleDelete(vehicle.id)}
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {vehicle.marca} {vehicle.modelo}
                </h3>
                
                <div className="space-y-2 text-gray-600">
                  <p><span className="font-medium">Placa:</span> {vehicle.placa}</p>
                  <p><span className="font-medium">Año:</span> {vehicle.año}</p>
                  <p><span className="font-medium">Motor:</span> {vehicle.motor}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Vehicles;
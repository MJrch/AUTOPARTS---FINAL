import React from 'react';
import { Helmet } from 'react-helmet';
import { User, Mail, Shield, Calendar } from 'lucide-react';
import { getCurrentUser } from '@/services/authService';

function Profile() {
  const user = getCurrentUser();

  const roleLabels = {
    admin: 'Administrador',
    cliente: 'Cliente Particular',
    taller: 'Taller Mecánico',
    concesionario: 'Concesionario'
  };

  return (
    <>
      <Helmet>
        <title>Mi Perfil - AutoParts</title>
        <meta name="description" content="Gestiona tu perfil de usuario en AutoParts" />
      </Helmet>
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Mi Perfil</h1>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-4 mb-6 pb-6 border-b">
              <div className="h-20 w-20 bg-blue-100 rounded-full flex items-center justify-center">
                <User className="h-10 w-10 text-blue-600" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
                <p className="text-gray-600">{roleLabels[user.role]}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <Mail className="h-5 w-5 text-gray-600" />
                <div>
                  <p className="text-sm text-gray-600">Correo Electrónico</p>
                  <p className="font-medium text-gray-900">{user.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <Shield className="h-5 w-5 text-gray-600" />
                <div>
                  <p className="text-sm text-gray-600">Tipo de Usuario</p>
                  <p className="font-medium text-gray-900">{roleLabels[user.role]}</p>
                </div>
              </div>

              {user.createdAt && (
                <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <Calendar className="h-5 w-5 text-gray-600" />
                  <div>
                    <p className="text-sm text-gray-600">Miembro desde</p>
                    <p className="font-medium text-gray-900">
                      {new Date(user.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;
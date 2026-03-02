'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User } from 'lucide-react';
import EditProfileModal from '../components/EditProfileModal';
import { mockUserProfile } from '@/lib/client_data';

export default function ClientProfilePage() {
  const router = useRouter();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const [userData, setUserData] = useState(mockUserProfile);

  const handleSaveProfile = (updatedData) => {
    setUserData(updatedData);
    setIsEditModalOpen(false);
  };

  return (
    <div className="animate-fade-in max-w-4xl mx-auto">
      {/* Header with Profile Icon */}
      <div className="flex justify-center mb-8">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center">
          <User size={48} className="text-primary" strokeWidth={1.5} />
        </div>
      </div>

      {/* Title */}
      <h1 className="text-2xl font-semibold text-gray-900 text-center mb-8">
        Meu Perfil
      </h1>

      {/* Profile Card */}
      <div className="bg-white border border-blue-200 rounded-3xl p-8 shadow-sm">
        <div className="grid grid-cols-2 gap-x-8 gap-y-6">
          {/* Nome Completo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nome Completo
            </label>
            <div className="px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800">
              {userData.name}
            </div>
          </div>

          {/* NIF */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              NIF
            </label>
            <div className="px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800">
              {userData.nif}
            </div>
          </div>

          {/* E-mail */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              E-mail
            </label>
            <div className="px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800">
              {userData.email}
            </div>
          </div>

          {/* Morada */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Morada
            </label>
            <div className="px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800 whitespace-pre-line">
              {userData.address}
            </div>
          </div>

          {/* Telemóvel */}
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Telemóvel
            </label>
            <div className="px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800 max-w-[calc(50%-1rem)]">
              {userData.phone}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 mt-8">
          <button
            onClick={() => router.push('/client/resetar-senha')}
            className="px-6 py-2.5 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-colors"
          >
            Alterar Senha
          </button>
          <button
            onClick={() => setIsEditModalOpen(true)}
            className="px-6 py-2.5 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition-colors"
          >
            Editar
          </button>
        </div>
      </div>

      {/* Edit Profile Modal */}
      <EditProfileModal
        user={userData}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSaveProfile}
      />
    </div>
  );
}

'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Briefcase, Calendar } from 'lucide-react';
import EditProfileModal from '../components/EditProfileModal';
import { mockEmployeeProfile } from '@/lib/oficina_data';

export default function OficinaProfilePage() {
  const router = useRouter();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const [employeeData, setEmployeeData] = useState(mockEmployeeProfile);

  const handleSaveProfile = (updatedData) => {
    setEmployeeData(updatedData);
    setIsEditModalOpen(false);
  };

  return (
    <div className="animate-fade-in max-w-4xl mx-auto">
      {/* Header with Profile Icon */}
      <div className="flex justify-center mb-8">
        <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center">
          <User size={48} className="text-white" strokeWidth={1.5} />
        </div>
      </div>

      {/* Title */}
      <h1 className="text-2xl font-semibold text-gray-900 text-center mb-2">
        {employeeData.name}
      </h1>
      <div className="flex items-center justify-center gap-4 mb-8">
        <div className="flex items-center gap-2 text-gray-600">
          <Briefcase size={18} />
          <span className="text-sm font-medium">{employeeData.role}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <Calendar size={18} />
          <span className="text-sm">Desde {employeeData.startDate}</span>
        </div>
      </div>

      {/* Profile Card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {/* ID do Funcionário */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ID do Funcionário
            </label>
            <div className="px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800">
              {employeeData.employeeId}
            </div>
          </div>

          {/* Cargo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cargo
            </label>
            <div className="px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800">
              {employeeData.role}
            </div>
          </div>

          {/* Nome Completo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nome Completo
            </label>
            <div className="px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800">
              {employeeData.name}
            </div>
          </div>

          {/* NIF */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              NIF
            </label>
            <div className="px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800">
              {employeeData.nif}
            </div>
          </div>

          {/* E-mail */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              E-mail
            </label>
            <div className="px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800">
              {employeeData.email}
            </div>
          </div>

          {/* Telemóvel */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Telemóvel
            </label>
            <div className="px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800">
              {employeeData.phone}
            </div>
          </div>

          {/* Morada */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Morada
            </label>
            <div className="px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800 whitespace-pre-line">
              {employeeData.address}
            </div>
          </div>

          {/* Data de Admissão */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Data de Admissão
            </label>
            <div className="px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-800">
              {employeeData.startDate}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-4 mt-8">
          <button
            onClick={() => router.push('/oficina/resetar-senha')}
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
        user={employeeData}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSaveProfile}
      />
    </div>
  );
}

'use client';
import React, { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { Car, Calendar, ArrowLeft, Plus } from 'lucide-react';
import { mockVehicles } from '@/lib/client_data';
import EditVehicleModal from '../../components/EditVehicleModal';

const DetailItem = ({ label, value, fullWidth = false, icon: Icon }) => (
  <div
    className={`bg-[#f0f0f0] rounded-lg p-4 flex flex-col justify-center ${fullWidth ? 'col-span-2' : ''}`}
  >
    <span className="text-gray-500 text-sm font-medium mb-1">{label}</span>
    <div className="flex items-center gap-2">
      {Icon && <Icon size={18} className="text-gray-700" />}
      <span className="text-gray-800 font-semibold text-lg">{value}</span>
    </div>
  </div>
);

const ServiceHistoryItem = ({ title, date, amount }) => (
  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center justify-between">
    <div className="flex flex-col gap-1">
      <span className="text-gray-800 font-medium text-lg">{title}</span>
      <div className="flex items-center gap-2 text-gray-500 text-sm">
        <Calendar size={16} />
        <span>{date}</span>
      </div>
    </div>
    <span className="text-gray-800 font-medium text-lg">{amount}</span>
  </div>
);

export default function VehicleDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const vehicleId = params.id;
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const vehicle = mockVehicles.find((v) => v.id === vehicleId);

  const handleSaveVehicle = (updatedData) => {
    console.log('Dados atualizados:', updatedData);
    setIsEditModalOpen(false);
  };

  if (!vehicle) {
    return (
      <div className="animate-fade-in">
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Veículo não encontrado</p>
          <button
            onClick={() => router.push('/client/veiculos')}
            className="mt-4 text-primary hover:underline"
          >
            Voltar para lista de veículos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Topbar de Navegação */}
      <div className="flex justify-between items-center mb-8">
        <button
          onClick={() => router.push('/client/veiculos')}
          className="flex items-center gap-2 text-gray-700 hover:text-primary font-medium transition-colors"
        >
          <ArrowLeft size={20} />
          Voltar
        </button>

        <button className="bg-white hover:bg-gray-50 text-primary border-2 border-primary px-6 py-2.5 rounded-full flex items-center gap-2 font-medium text-sm transition-colors shadow-sm">
          <Plus size={16} />
          Agendar Serviço
        </button>
      </div>

      {/* Card Principal do Veículo */}
      <div className="bg-white border-2 border-blue-200 rounded-3xl p-8 shadow-sm mb-8 relative">
        {/* Header do Card */}
        <div className="flex justify-between items-start mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600">
              <Car size={32} strokeWidth={1.5} />
            </div>
            <div className="flex flex-col">
              <h2 className="text-2xl font-bold text-gray-800">
                {vehicle.model}
              </h2>
              <div className="flex gap-2 mt-1">
                <span className="bg-gray-200 text-gray-600 text-xs font-semibold px-2 py-0.5 rounded">
                  {vehicle.plate}
                </span>
                <span className="bg-gray-200 text-gray-600 text-xs font-semibold px-2 py-0.5 rounded">
                  {vehicle.year}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsEditModalOpen(true)}
            className="bg-gray-200 hover:bg-gray-300 text-gray-600 px-6 py-2 rounded text-lg font-medium transition-colors"
          >
            Editar
          </button>
        </div>

        {/* Grid de Informações */}
        <div className="grid grid-cols-2 gap-6 max-w-3xl">
          <DetailItem label="Cor" value={vehicle.color} />
          <DetailItem label="Ano" value={vehicle.year} />
          <DetailItem label="Quilometragem" value={vehicle.mileage} />
          <DetailItem label="Chassis" value={vehicle.chassis} />

          {/* Item Full Width */}
          <DetailItem
            label="Data de cadastro"
            value={vehicle.registrationDate}
            fullWidth
            icon={Calendar}
          />
        </div>
      </div>

      {/* Card Histórico de Serviços */}
      <div className="bg-white border-2 border-blue-200 rounded-3xl p-8 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
              <Calendar size={20} />
            </div>
            <h3 className="text-xl font-medium text-gray-800">
              Últimos Serviços
            </h3>
          </div>

          <button
            onClick={() =>
              router.push(`/client/veiculos/${vehicleId}/historico`)
            }
            className="bg-gray-200 hover:bg-gray-300 text-gray-600 px-4 py-2 rounded text-base font-medium transition-colors"
          >
            Histórico Completo
          </button>
        </div>

        <div className="flex flex-col gap-4 max-w-3xl">
          {vehicle.services.map((service) => (
            <ServiceHistoryItem
              key={service.id}
              title={service.title}
              date={service.date}
              amount={service.amount}
            />
          ))}
        </div>
      </div>

      {/* Modal de Edição */}
      <EditVehicleModal
        vehicle={vehicle}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSaveVehicle}
      />
    </div>
  );
}

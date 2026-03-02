'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Car, Calendar, ArrowLeft, Plus, Edit2 } from 'lucide-react';
import { mockVehicles } from '@/lib/client_data';

const DetailItem = ({ label, value, fullWidth = false }) => (
  <div
    className={`bg-[#f0f0f0] rounded-lg p-4 flex flex-col justify-center ${fullWidth ? 'col-span-2' : ''}`}
  >
    <span className="text-gray-500 text-sm font-medium mb-1">{label}</span>
    <span className="text-gray-800 font-semibold text-lg">{value}</span>
  </div>
);

const ServiceHistoryItem = ({ title, date, amount }) => (
  <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center justify-between hover:shadow-md transition-shadow">
    <div className="flex flex-col gap-1">
      <span className="text-gray-800 font-medium text-base">{title}</span>
      <div className="flex items-center gap-2 text-gray-500 text-sm">
        <Calendar size={16} />
        <span>{date}</span>
      </div>
    </div>
    <span className="text-gray-800 font-semibold text-base">{amount}</span>
  </div>
);

export default function VehicleDetailPage({ params }) {
  const router = useRouter();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const unwrappedParams = React.use(params);
  const vehicleId = unwrappedParams.vehicleId;

  const vehicle = mockVehicles.find((v) => v.id === vehicleId);

  if (!vehicle) {
    return (
      <div className="animate-fade-in">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-primary hover:text-primary-dark mb-8 transition-colors font-medium"
        >
          <ArrowLeft size={20} />
          Voltar
        </button>
        <div className="text-center py-12">
          <p className="text-gray-600">Veículo não encontrado</p>
        </div>
      </div>
    );
  }

  const handleSaveVehicle = (updatedData) => {
    console.log('Dados atualizados:', updatedData);
    setIsEditModalOpen(false);
  };

  return (
    <div className="animate-fade-in">
      {/* Topbar de Navegação */}
      <div className="flex justify-between items-center mb-8">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-primary hover:text-primary-dark font-medium transition-colors"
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
      <div className="bg-white border border-gray-300 rounded-xl shadow-sm p-8 mb-12">
        {/* Header do Card */}
        <div className="flex justify-between items-start mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
              <Car size={32} strokeWidth={1.5} />
            </div>
            <div className="flex flex-col">
              <h2 className="text-3xl font-normal text-gray-900 tracking-tight">
                {vehicle.model}
              </h2>
              <div className="flex gap-2 mt-2">
                <span className="bg-gray-200 text-gray-700 text-xs font-semibold px-3 py-1 rounded">
                  {vehicle.plate}
                </span>
                <span className="bg-gray-200 text-gray-700 text-xs font-semibold px-3 py-1 rounded">
                  {vehicle.year}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsEditModalOpen(true)}
            className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-lg font-medium text-sm transition-colors flex items-center gap-2"
          >
            <Edit2 size={16} />
            Editar
          </button>
        </div>

        {/* Grid de Informações */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          <DetailItem label="Cor" value={vehicle.color} />
          <DetailItem label="Ano" value={vehicle.year} />
          <DetailItem label="Quilometragem" value={vehicle.mileage} />
          <DetailItem label="Chassis" value={vehicle.chassis} />
          <DetailItem
            label="Data de Cadastro"
            value={vehicle.registrationDate}
          />
          <DetailItem label="Último Serviço" value={vehicle.lastService} />
        </div>
      </div>

      {/* Card Histórico de Serviços */}
      <div className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-2xl font-normal text-gray-900 tracking-tight flex items-center gap-2">
              <Calendar size={24} className="text-primary" />
              Histórico de Serviços
            </h3>
            <p className="text-gray-400 mt-1 text-sm font-light">
              Últimos serviços realizados neste veículo
            </p>
          </div>

          <button className="text-primary hover:text-primary-dark font-medium text-sm transition-colors">
            Histórico Completo
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {vehicle.services && vehicle.services.length > 0 ? (
            vehicle.services.map((service) => (
              <ServiceHistoryItem
                key={service.id}
                title={service.title}
                date={service.date}
                amount={service.amount}
              />
            ))
          ) : (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
              <p className="text-blue-800">
                Sem serviços registrados para este veículo
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

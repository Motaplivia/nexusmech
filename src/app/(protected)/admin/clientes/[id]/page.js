'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Car,
  Calendar,
  Wrench,
} from 'lucide-react';
import { mockClients } from '@/lib/admin_data';
import {
  mockVehicles,
  mockUpcomingAppointments,
  mockCompletedAppointments,
} from '@/lib/client_data';

const InfoCard = ({ label, value, icon: Icon }) => (
  <div className="bg-[#f0f0f0] rounded-lg p-4 flex items-start gap-3">
    {Icon && <Icon size={20} className="text-primary mt-0.5 shrink-0" />}
    <div className="flex-1">
      <span className="text-gray-500 text-sm font-medium">{label}</span>
      <p className="text-gray-800 font-semibold text-base mt-1">{value}</p>
    </div>
  </div>
);

const VehicleCard = ({ vehicle, onViewClick }) => (
  <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between mb-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
          <Car size={20} />
        </div>
        <div>
          <h4 className="font-semibold text-gray-900">{vehicle.model}</h4>
          <p className="text-xs text-gray-500">{vehicle.plate}</p>
        </div>
      </div>
      <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded">
        {vehicle.year}
      </span>
    </div>
    <div className="grid grid-cols-2 gap-2 mb-4 text-xs text-gray-600">
      <div>
        <span className="text-gray-500">Cor:</span> {vehicle.color}
      </div>
      <div>
        <span className="text-gray-500">Km:</span> {vehicle.mileage}
      </div>
    </div>
    <button
      onClick={() => onViewClick(vehicle.id)}
      className="cursor-pointer w-full bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors"
    >
      Ver detalhes
    </button>
  </div>
);

const AppointmentItem = ({ appointment, type }) => {
  const statusColor =
    appointment.status === 'confirmed'
      ? 'bg-green-100 text-green-800'
      : appointment.status === 'pending'
        ? 'bg-yellow-100 text-yellow-800'
        : 'bg-blue-100 text-blue-800';

  const statusLabel = {
    confirmed: 'Confirmado',
    pending: 'Pendente',
    completed: 'Concluído',
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <h4 className="font-semibold text-gray-900 flex-1">
          {appointment.service}
        </h4>
        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColor}`}
        >
          {statusLabel[appointment.status]}
        </span>
      </div>
      <div className="space-y-2 text-sm text-gray-600 mb-3">
        <div className="flex items-center gap-2">
          <Car size={16} />
          <span>{appointment.vehicle}</span>
        </div>
        <div className="flex items-center gap-2">
          <Calendar size={16} />
          <span>
            {appointment.date} às {appointment.time}
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span className="font-semibold text-gray-800">{appointment.price}</span>
      </div>
    </div>
  );
};

export default function ClientDetailPage({ params }) {
  const router = useRouter();
  const [unwrappedParams] = React.useState(null);

  const clientId = React.use(params).id;

  const client = mockClients.find((c) => c.id === clientId);
  const clientVehicles = mockVehicles.slice(0, 3);
  const upcomingAppointments = mockUpcomingAppointments.slice(0, 2);
  const completedAppointments = mockCompletedAppointments.slice(0, 3);

  if (!client) {
    return (
      <div className="animate-fade-in">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-primary hover:text-primary-dark mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Voltar
        </button>
        <div className="text-center py-12">
          <p className="text-gray-600">Cliente não encontrado</p>
        </div>
      </div>
    );
  }

  const handleViewVehicle = (vehicleId) => {
    router.push(`/admin/clientes/${clientId}/veiculos/${vehicleId}`);
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-primary hover:text-primary-dark mb-8 transition-colors font-medium"
      >
        <ArrowLeft size={20} />
        Voltar
      </button>

      {/* Cliente Info Card */}
      <div className="bg-white border border-gray-300 rounded-xl shadow-sm p-8 mb-12">
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className="text-3xl font-normal text-gray-900 tracking-tight">
              {client.name}
            </h1>
            <div className="flex items-center gap-4 mt-2">
              <span
                className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  client.status === 'Ativo'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {client.status}
              </span>
              <span className="text-gray-500 text-sm">
                Membro desde {client.registrationDate}
              </span>
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <InfoCard label="Email" value={client.email} icon={Mail} />
          <InfoCard label="Telefone" value={client.phone} icon={Phone} />
          <InfoCard label="NIF" value={client.nif} icon={MapPin} />
          <InfoCard
            label="Total de Serviços"
            value={client.totalServices}
            icon={Wrench}
          />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4 pt-8 border-t border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Car size={24} className="text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Veículos Registrados</p>
              <p className="text-2xl font-bold text-gray-900">
                {client.vehicles}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Wrench size={24} className="text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Serviços Realizados</p>
              <p className="text-2xl font-bold text-gray-900">
                {client.totalServices}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Veículos Section */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-normal text-gray-900 tracking-tight flex items-center gap-2">
            <Car size={24} className="text-primary" />
            Veículos ({clientVehicles.length})
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {clientVehicles.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onViewClick={handleViewVehicle}
            />
          ))}
        </div>
      </div>

      {/* Próximas Consultas */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-normal text-gray-900 tracking-tight flex items-center gap-2">
            <Calendar size={24} className="text-primary" />
            Próximas Consultas ({upcomingAppointments.length})
          </h2>
        </div>
        {upcomingAppointments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {upcomingAppointments.map((appointment) => (
              <AppointmentItem
                key={appointment.id}
                appointment={appointment}
                type="upcoming"
              />
            ))}
          </div>
        ) : (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
            <p className="text-blue-800">Sem consultas agendadas</p>
          </div>
        )}
      </div>

      {/* Últimos Serviços Realizados */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-normal text-gray-900 tracking-tight flex items-center gap-2">
            <Wrench size={24} className="text-primary" />
            Últimos Serviços Realizados ({completedAppointments.length})
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {completedAppointments.map((appointment) => (
            <AppointmentItem
              key={appointment.id}
              appointment={appointment}
              type="completed"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

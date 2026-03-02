'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Calendar,
  Clock,
  Wrench,
  X,
  Edit,
  CheckCircle,
  FileText,
} from 'lucide-react';
import {
  mockUpcomingAppointments,
  mockCompletedAppointments,
} from '@/lib/client_data';

const AppointmentCard = ({ appointment, type }) => {
  const router = useRouter();
  const isUpcoming = type === 'upcoming';

  const handleCancel = () => {
    if (confirm('Tem certeza que deseja cancelar este agendamento?')) {
      alert('Agendamento cancelado');
    }
  };

  const handleReschedule = () => {
    router.push('/client/agendar');
  };

  const handleViewOS = () => {
    alert(`Visualizando OS: ${appointment.osNumber}`);
  };

  return (
    <div className="bg-white border border-blue-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-4 flex-1">
          <div
            className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${
              isUpcoming
                ? 'bg-blue-100 text-primary'
                : 'bg-green-100 text-green-600'
            }`}
          >
            {isUpcoming ? (
              <Wrench size={24} strokeWidth={1.5} />
            ) : (
              <CheckCircle size={24} strokeWidth={1.5} />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <h3 className="text-lg font-medium text-gray-900">
                {appointment.service}
              </h3>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                  appointment.status === 'confirmed'
                    ? 'bg-green-100 text-green-700'
                    : appointment.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-gray-100 text-gray-700'
                }`}
              >
                {appointment.status === 'confirmed'
                  ? 'Confirmado'
                  : appointment.status === 'pending'
                    ? 'Pendente'
                    : 'Concluído'}
              </span>
            </div>
            <p className="text-sm text-gray-600 mb-2">{appointment.vehicle}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{appointment.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} />
                <span>{appointment.time}</span>
              </div>
              {appointment.osNumber && (
                <div className="flex items-center gap-2">
                  <FileText size={16} />
                  <span>{appointment.osNumber}</span>
                </div>
              )}
              <div className="text-green-600 font-medium">
                {appointment.price}
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-2 shrink-0">
          {isUpcoming ? (
            <>
              <button
                onClick={handleReschedule}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
              >
                <Edit size={16} />
                Remarcar
              </button>
              <button
                onClick={handleCancel}
                className="px-4 py-2 bg-danger hover:bg-danger-dark text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
              >
                <X size={16} />
                Cancelar
              </button>
            </>
          ) : (
            <button
              onClick={handleViewOS}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
            >
              <FileText size={16} />
              Ver OS
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default function AgendamentosPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('upcoming');

  return (
    <div className="animate-fade-in">
      <div className="mb-10">
        <h1 className="text-3xl font-medium text-gray-900">
          Meus Agendamentos
        </h1>
        <p className="text-gray-500 mt-1">
          Gerencie seus agendamentos e veja o histórico
        </p>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="flex gap-2 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`px-4 py-3 font-medium text-sm transition-colors relative ${
              activeTab === 'upcoming'
                ? 'text-primary'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center gap-2">
              <Clock size={16} />
              Próximos ({mockUpcomingAppointments.length})
            </div>
            {activeTab === 'upcoming' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-4 py-3 font-medium text-sm transition-colors relative ${
              activeTab === 'completed'
                ? 'text-primary'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <div className="flex items-center gap-2">
              <CheckCircle size={16} />
              Concluídos ({mockCompletedAppointments.length})
            </div>
            {activeTab === 'completed' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
        </div>
      </div>

      {/* Tab Content - Próximos */}
      {activeTab === 'upcoming' && (
        <div className="space-y-4">
          {mockUpcomingAppointments.length > 0 ? (
            mockUpcomingAppointments.map((appointment) => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                type="upcoming"
              />
            ))
          ) : (
            <div className="bg-white border border-blue-200 rounded-3xl p-12 text-center shadow-sm">
              <Calendar
                size={64}
                className="text-gray-300 mx-auto mb-4"
                strokeWidth={1.5}
              />
              <h3 className="text-xl font-medium text-gray-900 mb-2">
                Nenhum agendamento próximo
              </h3>
              <p className="text-gray-600 mb-6">
                Agende um novo serviço para seu veículo
              </p>
              <button
                onClick={() => router.push('/client/agendar')}
                className="px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-colors"
              >
                Agendar Serviço
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tab Content - Concluídos */}
      {activeTab === 'completed' && (
        <div className="space-y-4">
          {mockCompletedAppointments.length > 0 ? (
            mockCompletedAppointments.map((appointment) => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                type="completed"
              />
            ))
          ) : (
            <div className="bg-white border border-blue-200 rounded-3xl p-12 text-center shadow-sm">
              <CheckCircle
                size={64}
                className="text-gray-300 mx-auto mb-4"
                strokeWidth={1.5}
              />
              <h3 className="text-xl font-medium text-gray-900 mb-2">
                Nenhum serviço concluído
              </h3>
              <p className="text-gray-600">
                Seus serviços concluídos aparecerão aqui
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

'use client';

import { use, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Calendar,
  Clock,
  Car,
  User,
  ChevronLeft,
  CheckCircle,
  Edit,
  Trash2,
} from 'lucide-react';
import { mockAgendaAppointments } from '@/lib/admin_data';
import OrderModal from '../../../components/OrderModal';
import EditOrderModal from '../../../components/EditOrderModal';

export default function AdminDayAgendaPage({ params }) {
  const router = useRouter();
  const { id: dateKey } = use(params);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [editingAppointment, setEditingAppointment] = useState(null);

  const [year, month, day] = dateKey.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  const appointments = mockAgendaAppointments[dateKey] || [];

  const sortedAppointments = [...appointments].sort((a, b) => {
    return a.time.localeCompare(b.time);
  });

  const monthNames = [
    'Janeiro',
    'Fevereiro',
    'Março',
    'Abril',
    'Maio',
    'Junho',
    'Julho',
    'Agosto',
    'Setembro',
    'Outubro',
    'Novembro',
    'Dezembro',
  ];

  const daysOfWeek = [
    'Domingo',
    'Segunda-feira',
    'Terça-feira',
    'Quarta-feira',
    'Quinta-feira',
    'Sexta-feira',
    'Sábado',
  ];

  const formattedDate = `${daysOfWeek[date.getDay()]}, ${day} de ${monthNames[month - 1]} de ${year}`;

  const StatusBadge = ({ status }) => {
    const statusColors = {
      Confirmado: 'bg-green-100 text-green-700',
      Pendente: 'bg-yellow-100 text-yellow-700',
      Cancelado: 'bg-red-100 text-red-700',
    };

    return (
      <span
        className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[status] || 'bg-gray-100 text-gray-700'}`}
      >
        {status}
      </span>
    );
  };

  const handleDeleteAppointment = (appointmentId) => {
    if (confirm('Tem certeza que deseja cancelar este agendamento?')) {
      alert('Agendamento cancelado com sucesso!');
    }
  };

  const handleEditAppointment = (appointment) => {
    setEditingAppointment({
      ...appointment,
      dateISO: dateKey,
    });
  };

  const handleSaveAppointment = (updatedAppointment) => {
    console.log('Agendamento atualizado:', updatedAppointment);
    alert('Agendamento atualizado com sucesso!');
    setEditingAppointment(null);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => router.push('/admin/agenda')}
          className="flex items-center gap-2 text-primary hover:text-blue-700 mb-4 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="font-medium">Voltar para agenda</span>
        </button>

        <div className="flex items-center gap-2 mb-2">
          <Calendar className="w-6 h-6 text-primary" />
          <h1 className="text-2xl font-bold text-gray-800">
            Agendamentos do Dia
          </h1>
        </div>
        <p className="text-gray-600">{formattedDate}</p>
      </div>

      {/* Summary Card */}
      <div className="bg-white rounded-lg p-6 border border-gray-200 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600 mb-1">Total de Agendamentos</p>
            <p className="text-3xl font-bold text-primary">
              {appointments.length}
            </p>
          </div>
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <Calendar className="w-6 h-6 text-primary" />
          </div>
        </div>
      </div>

      {/* Appointments List */}
      {sortedAppointments.length > 0 ? (
        <div className="space-y-4">
          {sortedAppointments.map((appointment) => (
            <div
              key={appointment.id}
              className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">
                      {appointment.time}
                    </p>
                    <p className="text-sm text-gray-600">Horário agendado</p>
                  </div>
                </div>
                <StatusBadge status={appointment.status} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Client Information */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <User className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">Cliente</p>
                      <p className="font-medium text-gray-800">
                        {appointment.client}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Car className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">Veículo</p>
                      <p className="font-medium text-gray-800">
                        {appointment.vehicle}
                      </p>
                      <p className="text-sm text-gray-600">
                        Placa: {appointment.plate}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Service Information */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-gray-400" />
                    <div>
                      <p className="text-xs text-gray-500">Serviço</p>
                      <p className="font-medium text-gray-800">
                        {appointment.service}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-4 pt-4 border-t border-gray-200">
                <button
                  onClick={() => handleEditAppointment(appointment)}
                  className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  <Edit className="w-4 h-4" />
                  Editar
                </button>
                <button
                  onClick={() => handleDeleteAppointment(appointment.id)}
                  className="flex items-center gap-2 px-4 py-2 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors font-medium"
                >
                  <Trash2 className="w-4 h-4" />
                  Cancelar
                </button>
                <button
                  onClick={() =>
                    setSelectedAppointment({
                      id: appointment.id,
                      client: appointment.client,
                      plate: appointment.plate,
                      service: appointment.service,
                      date: `${day}/${month}/${year}`,
                      value: 'A consultar',
                    })
                  }
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Ver Detalhes
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
          <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Nenhum agendamento
          </h3>
          <p className="text-gray-600">Não há agendamentos para este dia.</p>
        </div>
      )}

      {/* Order Modal */}
      {selectedAppointment && (
        <OrderModal
          order={selectedAppointment}
          onClose={() => setSelectedAppointment(null)}
        />
      )}

      {/* Edit Order Modal */}
      {editingAppointment && (
        <EditOrderModal
          appointment={editingAppointment}
          onClose={() => setEditingAppointment(null)}
          onSave={handleSaveAppointment}
        />
      )}
    </div>
  );
}

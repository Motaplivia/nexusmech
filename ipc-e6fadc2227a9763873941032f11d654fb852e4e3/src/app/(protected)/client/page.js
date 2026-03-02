import React from 'react';
import Link from 'next/link';
import { Plus, User, Calendar } from 'lucide-react';
import ActionCard from './components/ActionCard';
import AppointmentCard from './components/AppointmentCard';
import { mockAppointments } from '@/lib/client_data';

export default function ClientPage() {
  const displayedAppointments = mockAppointments.slice(0, 3);
  const hasMoreAppointments = mockAppointments.length > 3;

  return (
    <div className="animate-fade-in">
      <div className="mb-10">
        <h1 className="text-3xl font-medium text-gray-900">Olá, David!</h1>
      </div>

      <div className="grid grid-cols-2 gap-8 mb-10 max-w-6xl">
        <ActionCard
          icon={Plus}
          label="Agendar novo serviço"
          href="/client/agendar"
        />
        <ActionCard icon={User} label="Meu Perfil" href="/client/perfil" />
      </div>

      <section className="bg-white border border-blue-200 rounded-3xl p-8 shadow-sm max-w-6xl">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2 text-gray-700">
            <Calendar size={20} />
            <h2 className="text-lg font-medium">Próximos agendamentos</h2>
          </div>
          {hasMoreAppointments && (
            <Link
              href="/client/agendamentos"
              className="text-sm text-gray-500 hover:text-primary font-medium transition-colors"
            >
              Ver todos
            </Link>
          )}
        </div>

        <div className="flex flex-col max-h-[400px] overflow-y-auto">
          {displayedAppointments.map((appointment, index) => (
            <AppointmentCard
              key={appointment.id}
              title={appointment.title}
              car={appointment.car}
              date={appointment.date}
              isLast={index === displayedAppointments.length - 1}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

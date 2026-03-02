'use client';

import { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { mockAgendaAppointments } from '@/lib/admin_data';

export default function AdminAgendaPage() {
  const router = useRouter();
  const [currentDate, setCurrentDate] = useState(new Date(2025, 11, 1));

  const month = currentDate.getMonth();
  const year = currentDate.getFullYear();

  const daysOfWeek = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  const firstDayOfMonth = new Date(year, month, 1);
  const startingDayOfWeek = firstDayOfMonth.getDay();

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const daysInPreviousMonth = new Date(year, month, 0).getDate();

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const formatDateKey = (day) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const getAppointmentsForDay = (day) => {
    const dateKey = formatDateKey(day);
    return mockAgendaAppointments[dateKey] || [];
  };

  const isToday = (day) => {
    const today = new Date();
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  };

  const handleDayClick = (day) => {
    const dateKey = formatDateKey(day);
    const appointments = getAppointmentsForDay(day);
    if (appointments.length > 0) {
      router.push(`/admin/agenda/dia/${dateKey}`);
    }
  };

  const calendarDays = [];

  for (let i = startingDayOfWeek - 1; i >= 0; i--) {
    calendarDays.push({
      day: daysInPreviousMonth - i,
      isCurrentMonth: false,
      appointments: [],
    });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push({
      day,
      isCurrentMonth: true,
      appointments: getAppointmentsForDay(day),
      isToday: isToday(day),
    });
  }

  const remainingDays = 42 - calendarDays.length;
  for (let day = 1; day <= remainingDays; day++) {
    calendarDays.push({
      day,
      isCurrentMonth: false,
      appointments: [],
    });
  }

  const today = new Date();
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const appointmentsToday = mockAgendaAppointments[todayKey]?.length || 0;

  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 6);

  let appointmentsThisWeek = 0;
  let confirmedAppointments = 0;

  Object.entries(mockAgendaAppointments).forEach(([dateKey, appointments]) => {
    const date = new Date(dateKey);
    if (date >= startOfWeek && date <= endOfWeek) {
      appointmentsThisWeek += appointments.length;
    }
    confirmedAppointments += appointments.filter(
      (app) => app.status === 'Confirmado'
    ).length;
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

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Calendar className="w-6 h-6 text-primary" />
            <h1 className="text-2xl font-bold text-gray-800">Agenda</h1>
          </div>
          <button
            onClick={() => router.push('/admin/agenda/novo')}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <Plus className="w-5 h-5" />
            Novo Agendamento
          </button>
        </div>
        <p className="text-gray-600">
          Visualize e gerencie os agendamentos da oficina
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Agendamentos Hoje</p>
              <p className="text-3xl font-bold text-primary">
                {appointmentsToday}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Calendar className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Nesta Semana</p>
              <p className="text-3xl font-bold text-primary">
                {appointmentsThisWeek}
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Calendar className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Confirmados</p>
              <p className="text-3xl font-bold text-green-600">
                {confirmedAppointments}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Calendar */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        {/* Month Navigation */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-800">
            {monthNames[month]} {year}
          </h2>
          <div className="flex gap-2">
            <button
              onClick={previousMonth}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={nextMonth}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {/* Day headers */}
          {daysOfWeek.map((day) => (
            <div
              key={day}
              className="text-center text-sm font-semibold text-gray-600 py-2"
            >
              {day}
            </div>
          ))}

          {/* Calendar days */}
          {calendarDays.map((dayObj, index) => {
            const hasAppointments = dayObj.appointments.length > 0;
            const isClickable = dayObj.isCurrentMonth && hasAppointments;

            return (
              <div
                key={index}
                onClick={() =>
                  isClickable ? handleDayClick(dayObj.day) : null
                }
                className={`
                  min-h-24 p-2 border rounded-lg transition-all
                  ${
                    !dayObj.isCurrentMonth
                      ? 'bg-gray-50 text-gray-400 border-gray-100'
                      : 'bg-white border-gray-200'
                  }
                  ${dayObj.isToday ? 'border-primary border-2' : ''}
                  ${
                    isClickable
                      ? 'cursor-pointer hover:border-primary hover:shadow-sm'
                      : ''
                  }
                `}
              >
                <div
                  className={`
                  text-sm font-medium mb-1
                  ${dayObj.isToday ? 'text-primary' : 'text-gray-700'}
                `}
                >
                  {dayObj.day}
                </div>

                {hasAppointments && (
                  <div className="space-y-1">
                    <div className="text-xs bg-blue-100 text-primary px-2 py-1 rounded font-medium">
                      {dayObj.appointments.length}{' '}
                      {dayObj.appointments.length === 1
                        ? 'agendamento'
                        : 'agendamentos'}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-6 mt-6 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-primary rounded"></div>
            <span className="text-sm text-gray-600">Dia atual</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-100 rounded"></div>
            <span className="text-sm text-gray-600">Com agendamentos</span>
          </div>
        </div>
      </div>
    </div>
  );
}

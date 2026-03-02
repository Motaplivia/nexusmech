'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Car,
  Wrench,
  Calendar as CalendarIcon,
  Clock,
  CheckCircle,
} from 'lucide-react';
import { mockVehicles, mockServices, mockTimeSlots } from '@/lib/client_data';

export default function ScheduleServicePage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  const handleNext = () => {
    if (step === 1 && (!selectedVehicle || !selectedService)) {
      alert('Selecione um veículo e um serviço');
      return;
    }
    if (step === 2 && (!selectedDate || !selectedTime)) {
      alert('Selecione uma data e horário');
      return;
    }
    setStep(step + 1);
  };

  const handleConfirm = () => {
    alert('Agendamento confirmado com sucesso!');
    setTimeout(() => {
      router.push('/client/agendamentos');
    }, 1000);
  };

  const selectedVehicleData = mockVehicles.find(
    (v) => v.id === selectedVehicle
  );
  const selectedServiceData = mockServices.find(
    (s) => s.id === selectedService
  );

  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      if (date.getDay() !== 0) {
        dates.push(date);
      }
    }
    return dates;
  };

  const availableDates = generateDates();

  return (
    <div className="animate-fade-in max-w-5xl mx-auto">
      <button
        onClick={() => router.push('/client')}
        className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft size={20} />
        <span>Voltar</span>
      </button>

      {/* Progress Steps */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-4">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full border-2 font-medium transition-colors ${
                  step >= s
                    ? 'bg-primary border-primary text-white'
                    : 'border-gray-300 text-gray-400'
                }`}
              >
                {s}
              </div>
              {s < 3 && (
                <div
                  className={`flex-1 h-1 mx-2 transition-colors ${
                    step > s ? 'bg-primary' : 'bg-gray-300'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-sm">
          <span
            className={step >= 1 ? 'text-primary font-medium' : 'text-gray-500'}
          >
            Veículo e Serviço
          </span>
          <span
            className={step >= 2 ? 'text-primary font-medium' : 'text-gray-500'}
          >
            Data e Horário
          </span>
          <span
            className={step >= 3 ? 'text-primary font-medium' : 'text-gray-500'}
          >
            Confirmação
          </span>
        </div>
      </div>

      {/* Step 1: Veículo e Serviço */}
      {step === 1 && (
        <div className="space-y-6">
          <div className="bg-white border border-blue-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <Car size={24} className="text-primary" />
              Selecione o Veículo
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockVehicles.map((vehicle) => (
                <button
                  key={vehicle.id}
                  onClick={() => setSelectedVehicle(vehicle.id)}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    selectedVehicle === vehicle.id
                      ? 'border-primary bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <p className="text-gray-900 font-medium">{vehicle.model}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm text-gray-500">
                      {vehicle.plate}
                    </span>
                    <span className="text-sm text-gray-500">•</span>
                    <span className="text-sm text-gray-500">
                      {vehicle.year}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-blue-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <Wrench size={24} className="text-primary" />
              Selecione o Serviço
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockServices.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setSelectedService(service.id)}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    selectedService === service.id
                      ? 'border-primary bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <p className="text-gray-900 font-medium">{service.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-sm text-gray-500">
                      {service.duration}
                    </span>
                    <span className="text-sm text-gray-500">•</span>
                    <span className="text-sm text-primary font-medium">
                      {service.price}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleNext}
              className="px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              Próximo
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Data e Horário */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="bg-white border border-blue-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <CalendarIcon size={24} className="text-primary" />
              Selecione a Data
            </h2>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
              {availableDates.slice(0, 15).map((date, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedDate(date)}
                  className={`p-3 rounded-lg border-2 transition-all text-center ${
                    selectedDate?.toDateString() === date.toDateString()
                      ? 'border-primary bg-blue-50 text-primary'
                      : 'border-gray-200 hover:border-gray-300 text-gray-700'
                  }`}
                >
                  <div className="text-xs text-gray-500 mb-1">
                    {date.toLocaleDateString('pt-BR', { weekday: 'short' })}
                  </div>
                  <div className="font-medium">
                    {date.toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: '2-digit',
                    })}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {selectedDate && (
            <div className="bg-white border border-blue-200 rounded-3xl p-8 shadow-sm">
              <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                <Clock size={24} className="text-primary" />
                Selecione o Horário
              </h2>
              <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                {mockTimeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`p-3 rounded-lg border-2 transition-all font-medium ${
                      selectedTime === time
                        ? 'border-primary bg-blue-50 text-primary'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-between">
            <button
              onClick={() => setStep(1)}
              className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              <ArrowLeft size={20} />
              Voltar
            </button>
            <button
              onClick={handleNext}
              className="px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              Próximo
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Confirmação */}
      {step === 3 && (
        <div className="space-y-6">
          <div className="bg-white border border-blue-200 rounded-3xl p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <CheckCircle size={24} className="text-green-600" />
              Confirme seu Agendamento
            </h2>

            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <label className="text-sm font-medium text-gray-600 block mb-1">
                  Veículo
                </label>
                <p className="text-gray-900">
                  {selectedVehicleData?.model} - {selectedVehicleData?.plate}
                </p>
              </div>

              <div className="p-4 bg-blue-50 rounded-lg">
                <label className="text-sm font-medium text-gray-600 block mb-1">
                  Serviço
                </label>
                <p className="text-gray-900 font-medium">
                  {selectedServiceData?.name}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Duração estimada: {selectedServiceData?.duration}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <label className="text-sm font-medium text-gray-600 block mb-1">
                    Data
                  </label>
                  <p className="text-gray-900">
                    {selectedDate?.toLocaleDateString('pt-BR')}
                  </p>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <label className="text-sm font-medium text-gray-600 block mb-1">
                    Horário
                  </label>
                  <p className="text-gray-900">{selectedTime}</p>
                </div>
              </div>

              <div className="p-4 bg-green-50 rounded-lg border-2 border-green-200">
                <div className="flex items-center justify-between">
                  <label className="text-gray-600 font-medium">
                    Valor Total
                  </label>
                  <p className="text-2xl text-green-600 font-semibold">
                    {selectedServiceData?.price}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-between">
            <button
              onClick={() => setStep(2)}
              className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              <ArrowLeft size={20} />
              Voltar
            </button>
            <button
              onClick={handleConfirm}
              className="px-6 py-3 bg-primary hover:bg-primary-dark text-white rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              Confirmar Agendamento
              <CheckCircle size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

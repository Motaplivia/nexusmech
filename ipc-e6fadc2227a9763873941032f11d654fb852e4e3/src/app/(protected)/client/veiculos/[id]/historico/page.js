'use client';
import React, { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import {
  ArrowLeft,
  Download,
  DollarSign,
  Calendar,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { mockVehicles } from '@/lib/client_data';

const StatCard = ({ label, value }) => (
  <div className="bg-white border border-blue-200 rounded-2xl p-6 flex items-center gap-4 shadow-sm min-w-[300px]">
    <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center shrink-0 text-indigo-600">
      <DollarSign size={28} strokeWidth={1.5} />
    </div>
    <div className="flex flex-col">
      <span className="text-gray-500 text-sm font-medium">{label}</span>
      <span className="text-gray-800 text-2xl font-medium tracking-tight">
        {value}
      </span>
    </div>
  </div>
);

const ServiceHistoryItem = ({ title, date, amount }) => (
  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center justify-between hover:border-primary transition-colors group">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 shrink-0">
        <DollarSign size={24} strokeWidth={1.5} />
      </div>

      <div className="flex flex-col">
        <span className="text-gray-700 font-medium text-base">{title}</span>
        <div className="flex items-center gap-2 text-gray-500 text-sm mt-0.5">
          <Calendar size={14} />
          <span>{date}</span>
        </div>
      </div>
    </div>

    <div className="flex items-center gap-6">
      <span className="text-gray-800 text-xl font-medium tracking-tight">
        {amount}
      </span>
      <button className="text-gray-400 hover:text-primary transition-colors">
        <Download size={20} />
      </button>
    </div>
  </div>
);

export default function VehicleHistoryPage() {
  const router = useRouter();
  const params = useParams();
  const vehicleId = params.id;
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const vehicle = mockVehicles.find((v) => v.id === vehicleId);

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

  const totalSpent = vehicle.services.reduce((total, service) => {
    const amount = parseFloat(
      service.amount.replace('€', '').replace('.', '').replace(',', '.')
    );
    return total + amount;
  }, 0);

  const totalPages = Math.ceil(vehicle.services.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentServices = vehicle.services.slice(startIndex, endIndex);

  const goToPreviousPage = () =>
    setCurrentPage((prev) => Math.max(1, prev - 1));
  const goToNextPage = () =>
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));

  const handleExport = () => {
    console.log('Exportando histórico do veículo:', vehicle.plate);
    alert('Relatório exportado com sucesso!');
  };

  return (
    <div className="animate-fade-in">
      {/* Header da Página */}
      <div className="flex justify-between items-start mb-10">
        <div>
          <button
            onClick={() => router.push(`/client/veiculos/${vehicleId}`)}
            className="flex items-center gap-2 text-gray-700 hover:text-primary font-medium transition-colors mb-4"
          >
            <ArrowLeft size={20} />
            Voltar
          </button>
          <h1 className="text-3xl font-medium text-gray-900">
            Histórico Completo
          </h1>
          <p className="text-gray-500 mt-1">
            {vehicle.model} - {vehicle.plate}
          </p>
        </div>

        <button
          onClick={handleExport}
          className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded flex items-center gap-2 font-medium text-sm shadow-sm transition-colors"
        >
          <Download size={18} />
          Exportar Relatório
        </button>
      </div>

      {/* Cards de Resumo */}
      <div className="flex gap-6 mb-10">
        <StatCard label="Total de Serviços" value={vehicle.services.length} />
        <StatCard
          label="Gasto Total"
          value={`€ ${totalSpent.toFixed(2).replace('.', ',')}`}
        />
      </div>

      {/* Seção de Serviços */}
      <section className="bg-white border-2 border-blue-200 rounded-3xl p-8 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">
          Serviços Realizados
        </h2>

        {/* Lista */}
        <div className="flex flex-col gap-4">
          {currentServices.map((service) => (
            <ServiceHistoryItem
              key={service.id}
              title={service.title}
              date={service.date}
              amount={service.amount}
            />
          ))}
        </div>

        {/* Paginação */}
        {totalPages > 1 && (
          <div className="flex justify-end items-center gap-4 mt-8">
            <button
              onClick={goToPreviousPage}
              disabled={currentPage === 1}
              className="flex items-center gap-2 px-4 py-2 rounded bg-primary text-white hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={18} />
              Anterior
            </button>
            <span className="text-gray-600 font-medium">
              Página {currentPage} de {totalPages}
            </span>
            <button
              onClick={goToNextPage}
              disabled={currentPage === totalPages}
              className="flex items-center gap-2 px-4 py-2 rounded bg-primary text-white hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Próxima
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

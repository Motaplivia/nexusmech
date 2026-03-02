'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Search, Pencil, ChevronLeft, ChevronRight } from 'lucide-react';
import { mockVehicles } from '@/lib/client_data';

const VehicleRow = ({ id, plate, model, color, year, lastService }) => {
  const router = useRouter();

  return (
    <div className="flex items-center justify-between py-5 border-b border-gray-200 last:border-0 hover:bg-gray-50 transition-colors">
      <div className="grid grid-cols-5 gap-13 flex-1 items-center">
        <span className="text-gray-700 font-medium">{plate}</span>
        <span className="text-gray-800 font-medium">{model}</span>
        <span className="text-gray-700">{color}</span>
        <span className="text-gray-700">{year}</span>
        <span className="text-gray-700">{lastService}</span>
      </div>

      <div className="flex items-center gap-3 ml-6">
        <button
          onClick={() => router.push(`/client/veiculos/${id}`)}
          className="flex items-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded text-sm font-medium transition-colors"
        >
          <Pencil size={16} />
          Editar
        </button>
        <button className="flex items-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded text-sm font-medium transition-colors">
          <Plus size={16} />
          Novo Serviço
        </button>
      </div>
    </div>
  );
};

export default function ClientVehiclesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const filteredVehicles = mockVehicles.filter(
    (vehicle) =>
      vehicle.plate.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vehicle.color.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredVehicles.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentVehicles = filteredVehicles.slice(startIndex, endIndex);

  const goToPreviousPage = () =>
    setCurrentPage((prev) => Math.max(1, prev - 1));
  const goToNextPage = () =>
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="animate-fade-in">
      {/* Header da Página */}
      <div className="flex justify-between items-start mb-10">
        <div>
          <h1 className="text-3xl font-medium text-gray-900">Seus Veículos</h1>
          <p className="text-gray-500 mt-1">Gerencie seus veículos</p>
        </div>

        <button className="bg-white hover:bg-gray-50 text-primary border-2 border-primary px-6 py-2.5 rounded-full flex items-center gap-2 font-medium text-sm transition-colors shadow-sm">
          <Plus size={16} />
          Adicionar Veículo
        </button>
      </div>

      {/* Card da Lista */}
      <div className="bg-white border-2 border-blue-200 rounded-3xl p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-800 mb-6">
          Lista de Veículos
        </h2>

        {/* Barra de Busca */}
        <div className="relative mb-8 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search size={18} className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Buscar"
            className="pl-11 pr-4 py-2.5 w-full bg-gray-200 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none text-gray-700 placeholder-gray-500"
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>

        {/* Cabeçalho da Tabela */}
        <div className="flex items-center justify-between pb-4 border-b-2 border-gray-200 text-sm font-semibold text-gray-600 mb-2">
          <div className="grid grid-cols-5 gap-2 flex-1">
            <span>Placa</span>
            <span>Veículo</span>
            <span>Cor</span>
            <span>Ano</span>
            <span>Último Serviço</span>
          </div>
          <div className="w-[220px]"></div>
        </div>

        {/* Lista de Veículos */}
        <div>
          {currentVehicles.length > 0 ? (
            currentVehicles.map((vehicle) => (
              <VehicleRow key={vehicle.id} {...vehicle} />
            ))
          ) : (
            <div className="text-center py-12 text-gray-500">
              Nenhum veículo encontrado
            </div>
          )}
        </div>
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
    </div>
  );
}

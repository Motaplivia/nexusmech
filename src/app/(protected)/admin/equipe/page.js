'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { mockEmployees } from '@/lib/admin_data';

const EmployeeRow = ({
  id,
  name,
  startDate,
  role,
  permission,
  endDate,
  onEditClick,
}) => (
  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors group">
    <td className="py-5 pl-8 text-gray-800 font-medium">{name}</td>
    <td className="py-5">
      <span className="text-gray-800 font-medium">{startDate}</span>
    </td>
    <td className="py-5 text-gray-800 font-medium">{role}</td>
    <td className="py-5 text-gray-800 font-medium">{endDate}</td>
    <td className="py-5">
      <div className="flex items-center justify-between gap-4 mx-4">
        <span className="text-gray-800 font-medium">{permission}</span>
        <button
          onClick={() => onEditClick(id)}
          className="cursor-pointer bg-primary text-white px-4 py-2 rounded-lg text-xs font-medium hover:bg-primary-dark transition-colors"
        >
          Ver mais
        </button>
      </div>
    </td>
  </tr>
);

export default function AdminEmployeesPage() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalPages = Math.ceil(mockEmployees.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentEmployees = mockEmployees.slice(startIndex, endIndex);

  const goToPreviousPage = () =>
    setCurrentPage((prev) => Math.max(1, prev - 1));
  const goToNextPage = () =>
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));

  const handleEditClick = (employeeId) => {
    router.push(`/admin/equipe/${employeeId}`);
  };

  return (
    <div className="animate-fade-in">
      {/* Cabeçalho da Página */}
      <div className="mb-12">
        <h1 className="text-3xl font-normal text-gray-900 tracking-tight">
          Funcionários
        </h1>
        <p className="text-gray-400 mt-1 text-sm font-light">
          Gerir permissões dos funcionários
        </p>
      </div>

      {/* Card da Tabela */}
      <div className="bg-[#fff9f9] border border-gray-300 rounded-xl shadow-sm overflow-hidden min-h-[600px]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="py-6 pl-8 text-xs font-semibold text-gray-500 uppercase tracking-wider w-16">
                Nome
              </th>
              <th className="py-6 text-xs font-semibold text-gray-500 uppercase tracking-wider w-1/5">
                Início de
                <br />
                Contrato
              </th>
              <th className="py-6 text-xs font-semibold text-gray-500 uppercase tracking-wider w-1/5">
                Funções
              </th>
              <th className="py-6 text-xs font-semibold text-gray-500 uppercase tracking-wider w-1/5">
                Permissões
              </th>
              <th className="py-6 text-xs font-semibold text-gray-500 uppercase tracking-wider w-1/5">
                Fim de Contrato
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-[#fff9f9]">
            {currentEmployees.map((emp) => (
              <EmployeeRow
                key={emp.id}
                id={emp.id}
                name={emp.name}
                startDate={emp.startDate}
                role={emp.role}
                permission={emp.permission}
                endDate={emp.endDate}
                onEditClick={handleEditClick}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Paginação */}
      {totalPages > 1 && (
        <div className="flex justify-end items-center gap-4 mt-8">
          <button
            onClick={goToPreviousPage}
            disabled={currentPage === 1}
            className="cursor-pointer flex items-center gap-2 px-4 py-2 rounded bg-primary text-white hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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
            className="cursor-pointer flex items-center gap-2 px-4 py-2 rounded bg-primary text-white hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Próxima
            <ChevronRight size={18} />
          </button>
        </div>
      )}
    </div>
  );
}

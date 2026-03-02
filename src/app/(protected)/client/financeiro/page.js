'use client';
import React, { useState } from 'react';
import { Download, DollarSign } from 'lucide-react';
import { mockPayments, mockFinancialStats } from '@/lib/client_data';

const StatCard = ({ label, value }) => (
  <div className="bg-white border border-blue-200 rounded-2xl p-6 flex items-center gap-4 shadow-sm min-w-[300px]">
    <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center shrink-0 text-indigo-900">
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

const PaymentItem = ({ title, car, plate, date, amount }) => (
  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 flex items-center justify-between hover:border-primary transition-colors group">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-900 shrink-0">
        <DollarSign size={24} strokeWidth={1.5} />
      </div>

      <div className="flex flex-col">
        <span className="text-gray-700 font-medium text-base">{title}</span>
        <span className="text-gray-500 text-sm">
          {car} - {plate}
        </span>
        <span className="text-gray-400 text-xs mt-0.5">{date}</span>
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

const PageButton = ({ children, active, disabled, onClick }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`
      h-9 px-3 rounded text-sm font-medium flex items-center justify-center transition-colors
      ${
        active
          ? 'bg-primary text-white cursor-default'
          : 'bg-primary text-white hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed'
      }
    `}
  >
    {children}
  </button>
);

export default function FinanceiroPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(mockPayments.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPayments = mockPayments.slice(startIndex, endIndex);

  const goToFirstPage = () => setCurrentPage(1);
  const goToLastPage = () => setCurrentPage(totalPages);
  const goToPreviousPage = () =>
    setCurrentPage((prev) => Math.max(1, prev - 1));
  const goToNextPage = () =>
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));

  return (
    <div className="animate-fade-in">
      <div className="flex justify-between items-start mb-10">
        <div>
          <h1 className="text-3xl font-medium text-gray-900">
            Histórico Financeiro
          </h1>
          <p className="text-gray-500 mt-1">Acompanhe seus gastos</p>
        </div>

        <button className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded flex items-center gap-2 font-medium text-sm shadow-sm transition-colors">
          <Download size={18} />
          Relatório Completo
        </button>
      </div>

      <div className="flex gap-6 mb-10">
        <StatCard label="Gasto no mês" value={mockFinancialStats.monthTotal} />
        <StatCard label="Gasto no ano" value={mockFinancialStats.yearTotal} />
      </div>

      <section className="bg-white border border-blue-200 rounded-2xl p-8 shadow-sm">
        <h2 className="text-xl font-normal text-gray-700 mb-6">Pagamentos</h2>

        <div className="flex flex-col gap-4">
          {currentPayments.map((payment) => (
            <PaymentItem
              key={payment.id}
              title={payment.title}
              car={payment.car}
              plate={payment.plate}
              date={payment.date}
              amount={payment.amount}
            />
          ))}
        </div>

        {/* Paginação */}
        <div className="flex justify-end items-center gap-2 mt-8">
          <PageButton onClick={goToFirstPage} disabled={currentPage === 1}>
            {'<<'}
          </PageButton>
          <PageButton onClick={goToPreviousPage} disabled={currentPage === 1}>
            Anterior
          </PageButton>
          <PageButton active>{currentPage}</PageButton>
          <PageButton
            onClick={goToNextPage}
            disabled={currentPage === totalPages}
          >
            Próxima
          </PageButton>
          <PageButton
            onClick={goToLastPage}
            disabled={currentPage === totalPages}
          >
            {'>>'}{' '}
          </PageButton>
        </div>
      </section>
    </div>
  );
}

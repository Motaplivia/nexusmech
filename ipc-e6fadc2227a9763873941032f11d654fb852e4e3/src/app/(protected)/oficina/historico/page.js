'use client';
import React, { useState } from 'react';
import {
  Search,
  Eye,
  Calendar,
  User,
  Wrench,
  FileText,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { mockServiceOrderHistory } from '@/lib/oficina_data';
import ViewOrderModal from '../components/ViewOrderModal';

const HistoryCard = ({ order, onViewDetails }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-4 flex-1">
          <div className="w-12 h-12 rounded-lg bg-green-100 text-green-600 flex items-center justify-center shrink-0">
            <Wrench size={24} strokeWidth={1.5} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <h3 className="text-lg font-semibold text-gray-900">
                {order.service}
              </h3>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                Finalizado
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-600 mb-3">
              <div className="flex items-center gap-2">
                <User size={16} className="text-gray-400" />
                <span>{order.client}</span>
              </div>
              <div className="flex items-center gap-2">
                <Wrench size={16} className="text-gray-400" />
                <span>
                  {order.vehicle} - {order.plate}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-gray-400" />
                <span>Concluído em: {order.completionDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-gray-400" />
                <span>{order.id}</span>
              </div>
            </div>
            <p className="text-sm text-gray-600 line-clamp-2">
              {order.description}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-3 shrink-0">
          <button
            onClick={() => onViewDetails(order)}
            className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
          >
            <Eye size={16} />
            Ver Detalhes
          </button>
        </div>
      </div>
    </div>
  );
};

const StatsCard = ({ label, value, icon: Icon, color }) => (
  <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-600 mb-1">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{value}</p>
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  </div>
);

export default function HistoricoPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredOrders = mockServiceOrderHistory.filter((order) => {
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      order.id.toLowerCase().includes(query) ||
      order.client.toLowerCase().includes(query) ||
      order.vehicle.toLowerCase().includes(query) ||
      order.plate.toLowerCase().includes(query) ||
      order.service.toLowerCase().includes(query);

    if (selectedMonth === 'all') return matchesSearch;

    const orderMonth = order.completionDate.split('/')[1];
    return matchesSearch && orderMonth === selectedMonth;
  });

  const stats = {
    total: mockServiceOrderHistory.length,
    thisMonth: mockServiceOrderHistory.filter((o) => {
      const month = o.completionDate.split('/')[1];
      return month === '12';
    }).length,
  };

  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentOrders = filteredOrders.slice(startIndex, endIndex);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedMonth]);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-medium text-gray-900 mb-2">
          Histórico de Serviços
        </h1>
        <p className="text-gray-500">Visualize todos os serviços finalizados</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <StatsCard
          label="Total de Serviços"
          value={stats.total}
          icon={FileText}
          color="bg-primary"
        />
        <StatsCard
          label="Serviços este Mês"
          value={stats.thisMonth}
          icon={Calendar}
          color="bg-green-500"
        />
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Buscar por OS, cliente, veículo ou serviço..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Month Filter */}
          <div className="lg:w-64">
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="all">Todos os Meses</option>
              <option value="12">Dezembro 2025</option>
              <option value="11">Novembro 2025</option>
              <option value="10">Outubro 2025</option>
              <option value="09">Setembro 2025</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-4">
        <p className="text-sm text-gray-600">
          {filteredOrders.length === 1
            ? '1 serviço encontrado'
            : `${filteredOrders.length} serviços encontrados`}
          {filteredOrders.length > itemsPerPage && (
            <span className="ml-2">
              - Página {currentPage} de {totalPages}
            </span>
          )}
        </p>
      </div>

      {/* History Cards */}
      <div className="space-y-4">
        {currentOrders.length > 0 ? (
          currentOrders.map((order) => (
            <HistoryCard
              key={order.id}
              order={order}
              onViewDetails={setSelectedOrder}
            />
          ))
        ) : (
          <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
            <FileText size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-lg mb-2">
              Nenhum serviço encontrado
            </p>
            <p className="text-gray-400 text-sm">
              Tente ajustar os filtros de busca
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="Página anterior"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              const showPage =
                page === 1 ||
                page === totalPages ||
                (page >= currentPage - 1 && page <= currentPage + 1);

              const showEllipsisBefore =
                page === currentPage - 2 && currentPage > 3;
              const showEllipsisAfter =
                page === currentPage + 2 && currentPage < totalPages - 2;

              if (!showPage && !showEllipsisBefore && !showEllipsisAfter) {
                return null;
              }

              if (showEllipsisBefore || showEllipsisAfter) {
                return (
                  <span key={page} className="px-2 text-gray-500">
                    ...
                  </span>
                );
              }

              return (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`min-w-10 h-10 px-3 rounded-lg border transition-colors ${
                    currentPage === page
                      ? 'bg-primary text-white border-primary'
                      : 'border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            title="Próxima página"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}

      {/* View Order Modal */}
      {selectedOrder && (
        <ViewOrderModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
        />
      )}
    </div>
  );
}

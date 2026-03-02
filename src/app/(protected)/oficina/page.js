'use client';
import React, { useState } from 'react';
import {
  Clock,
  Package,
  CheckCircle,
  Calendar,
  Search,
  Edit,
  Trash2,
} from 'lucide-react';
import { mockServiceOrders } from '@/lib/oficina_data';
import EditOrderModal from './components/EditOrderModal';

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white rounded-xl px-6 py-5 border border-gray-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
    <div className={`p-3 rounded-lg ${color}`}>
      <Icon size={20} className="text-white" />
    </div>
    <div className="flex-1">
      <p className="text-gray-500 text-sm mb-1">{label}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  </div>
);

const StatusBadge = ({ status }) => {
  const getStatusStyle = () => {
    switch (status) {
      case 'Em Andamento':
        return 'bg-[#0163b3] text-white';
      case 'Aguardando peças':
        return 'bg-gray-400 text-white';
      case 'Finalizado':
        return 'bg-green-500 text-white';
      default:
        return 'bg-gray-300 text-gray-700';
    }
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1 ${getStatusStyle()}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
      {status}
    </span>
  );
};

const PriorityBadge = ({ priority }) => {
  const getPriorityStyle = () => {
    switch (priority) {
      case 'Alta':
        return 'bg-secondary text-white';
      case 'Média':
        return 'bg-yellow-500 text-white';
      case 'Baixa':
        return 'bg-gray-400 text-white';
      default:
        return 'bg-gray-300 text-gray-700';
    }
  };

  return (
    <span
      className={`px-3 py-1 rounded-lg text-xs font-medium ${getPriorityStyle()}`}
    >
      {priority}
    </span>
  );
};

export default function OficinaPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [orders, setOrders] = useState(mockServiceOrders);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filteredOrders = orders.filter((order) => {
    const query = searchQuery.toLowerCase();
    return (
      order.id.toLowerCase().includes(query) ||
      order.client.toLowerCase().includes(query) ||
      order.vehicle.toLowerCase().includes(query) ||
      order.plate.toLowerCase().includes(query)
    );
  });

  const stats = {
    inProgress: orders.filter((o) => o.status === 'Em Andamento').length,
    awaitingParts: orders.filter((o) => o.status === 'Aguardando peças').length,
    finishedToday: orders.filter((o) => o.status === 'Finalizado').length,
    monthTotal: orders.length,
  };

  const handleSaveOrder = (updatedOrder) => {
    setOrders(
      orders.map((order) =>
        order.id === updatedOrder.id ? updatedOrder : order
      )
    );
    setSelectedOrder(null);
  };

  const handleDeleteOrder = (orderId) => {
    if (confirm('Tem certeza que deseja excluir esta ordem de serviço?')) {
      setOrders(orders.filter((order) => order.id !== orderId));
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-medium text-gray-900 mb-2">
          Ordens de Serviço
        </h1>
        <p className="text-gray-500">
          Gerencie todas as ordens de serviço da oficina
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <StatCard
          icon={Clock}
          label="Em andamento"
          value={stats.inProgress.toString().padStart(2, '0')}
          color="bg-[#0163b3]"
        />
        <StatCard
          icon={Package}
          label="Aguardando peças"
          value={stats.awaitingParts.toString().padStart(2, '0')}
          color="bg-gray-400"
        />
        <StatCard
          icon={CheckCircle}
          label="Finalizados hoje"
          value={stats.finishedToday.toString().padStart(2, '0')}
          color="bg-green-500"
        />
        <StatCard
          icon={Calendar}
          label="Total do mês"
          value={stats.monthTotal}
          color="bg-secondary"
        />
      </div>

      {/* Service Orders List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Lista de Ordens de Serviço
          </h2>

          {/* Search Bar */}
          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Buscar por OS, cliente, veículo ou placa"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  OS
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Cliente
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Veículo
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Serviço
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Prioridade
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Valor
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {order.client}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    <div className="flex flex-col">
                      <span className="font-medium">{order.vehicle}</span>
                      <span className="text-xs text-gray-500">
                        {order.plate}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    {order.service}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <PriorityBadge priority={order.priority} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    R$ {order.value.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="p-2 text-primary hover:bg-blue-50 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => handleDeleteOrder(order.id)}
                        className="p-2 text-gray-400 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Excluir"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Order Modal */}
      {selectedOrder && (
        <EditOrderModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onSave={handleSaveOrder}
        />
      )}
    </div>
  );
}

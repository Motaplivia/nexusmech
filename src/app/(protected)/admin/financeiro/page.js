'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  CheckCircle,
} from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, change, changeType }) => (
  <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between mb-4">
      <p className="text-gray-600 text-sm font-medium">{label}</p>
      <Icon size={20} className="text-gray-400" />
    </div>
    <p className="text-3xl font-bold text-gray-900 mb-2">{value}</p>
    {change && (
      <p
        className={`text-xs font-medium ${changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}
      >
        {change} em relação ao ano anterior
      </p>
    )}
  </div>
);

const RecentServiceRow = ({ client, service, value, date, onViewClick }) => (
  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
    <td className="py-4 px-6 text-sm text-gray-800 font-medium">{client}</td>
    <td className="py-4 px-6 text-sm text-gray-800">{service}</td>
    <td className="py-4 px-6 text-sm text-gray-800 font-medium">{value}</td>
    <td className="py-4 px-6 text-sm text-gray-800">{date}</td>
  </tr>
);

const SimpleChart = ({ data }) => {
  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <div className="relative h-64 flex items-end justify-around gap-4 px-4 py-8">
      {data.map((item, index) => (
        <div key={index} className="flex flex-col items-center flex-1">
          <div
            className="w-full bg-linear-to-t from-primary to-primary opacity-80 rounded-t-md transition-all hover:opacity-100 relative group"
            style={{ height: `${(item.value / maxValue) * 200}px` }}
          >
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-gray-700 whitespace-nowrap opacity-0 group-hover:opacity-100">
              {item.value}
            </div>
          </div>
          <p className="text-xs text-gray-600 font-medium mt-2 text-center">
            {item.month}
          </p>
        </div>
      ))}
    </div>
  );
};

const recentServices = [
  {
    client: 'João Silva',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '10/11/25',
  },
  {
    client: 'Ana Maria',
    service: 'Troca de Óleo',
    value: '€ 45',
    date: '08/11/25',
  },
  {
    client: 'Ricardo Lopes',
    service: 'Diagnóstico',
    value: '€ 30',
    date: '01/11/25',
  },
  {
    client: 'José Leal',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '29/10/25',
  },
  {
    client: 'Inês Santos',
    service: 'Troca de Óleo',
    value: '€ 45',
    date: '25/10/25',
  },
  {
    client: 'Maria Sousa',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '10/10/25',
  },
  {
    client: 'Maria Sousa',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '10/10/25',
  },
  {
    client: 'Maria Sousa',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '10/10/25',
  },
  {
    client: 'Maria Sousa',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '10/10/25',
  },
  {
    client: 'Maria Sousa',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '10/10/25',
  },
  {
    client: 'Maria Sousa',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '10/10/25',
  },
  {
    client: 'Maria Sousa',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '10/10/25',
  },
];

const chartData = [
  { month: 'Jun', value: 85 },
  { month: 'Jul', value: 65 },
  { month: 'Ago', value: 75 },
  { month: 'Set', value: 95 },
  { month: 'Out', value: 110 },
  { month: 'Nov', value: 120 },
];

export default function AdminFinanceiroPage() {
  const [visibleRows, setVisibleRows] = useState(6);
  const router = useRouter();

  const handleViewAll = () => {
    router.push('/admin/financeiro/historico');
  };

  return (
    <div className="animate-fade-in">
      {/* Cabeçalho da Página */}
      <div className="mb-8">
        <h1 className="text-3xl font-medium text-gray-900 mb-2">Financeiro</h1>
        <p className="text-gray-600 text-sm">
          Visão geral da gestão financeira
        </p>
      </div>

      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={DollarSign}
          label="Faturamento Anual"
          value="€ 124.580,70"
          change="+13%"
          changeType="positive"
        />
        <StatCard
          icon={CheckCircle}
          label="Ordens Concluídas"
          value="453"
          change="+5%"
          changeType="positive"
        />
        <StatCard
          icon={TrendingUp}
          label="Ticket Médio"
          value="€ 275"
          change="+13%"
          changeType="positive"
        />
        <StatCard
          icon={DollarSign}
          label="Total de clientes"
          value="357"
          change="+8%"
          changeType="positive"
        />
      </div>

      {/* Últimos Serviços */}
      <div className="lg:col-span-1 bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden mb-5">
        <div className="bg-secondary text-white py-4 px-6">
          <h2 className="font-semibold text-base">Últimos Serviços</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Cliente
                </th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Tipo de Serviço
                </th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Valor
                </th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Data
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {recentServices.slice(0, visibleRows).map((service, index) => (
                <RecentServiceRow
                  key={index}
                  client={service.client}
                  service={service.service}
                  value={service.value}
                  date={service.date}
                />
              ))}
            </tbody>
          </table>
        </div>
        {visibleRows < recentServices.length && (
          <div className="flex justify-center py-4 border-t border-gray-200">
            <button
              onClick={handleViewAll}
              className="cursor-pointer bg-primary text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
            >
              Ver Todos
            </button>
          </div>
        )}

        {/* Gráfico de Serviços Concluídos */}
      </div>
      <div className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="bg-secondary text-white py-4 px-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-base">Serviços Concluídos</h2>
            <p className="text-xs text-gray-200">Últimos Meses</p>
          </div>
        </div>
        <div className="p-6">
          <SimpleChart data={chartData} />
          <div className="flex items-center justify-center gap-8 mt-4 text-xs"></div>
        </div>
      </div>
    </div>
  );
}

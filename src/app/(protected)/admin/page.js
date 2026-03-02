'use client';
import React from 'react';
import { Users, Wrench, Euro, Calendar, ChevronDown } from 'lucide-react';
import { mockDashboardServices } from '@/lib/admin_data';

const StatCard = ({ icon: Icon, label, value, sublabel }) => (
  <div className="bg-white rounded-xl px-6 py-5 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between mb-3">
      <p className="text-gray-600 text-sm">{label}</p>
      <Icon size={20} className="text-gray-400" />
    </div>
    <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
    {sublabel && <p className="text-xs text-gray-500">{sublabel}</p>}
  </div>
);

export default function AdminDashboard() {
  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-medium text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600 text-sm">
          Visão geral da sua gestão automotiva
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard icon={Users} label="Clientes ativos" value="12" sublabel="" />
        <StatCard
          icon={Wrench}
          label="Serviços Pendentes"
          value="3"
          sublabel=""
        />
        <StatCard
          icon={Euro}
          label="Receita Mensal"
          value="€ 9.602,20"
          sublabel="com relação ao mês anterior"
        />
        <StatCard
          icon={Calendar}
          label="Serviços no mês"
          value="93"
          sublabel="em relação ao mês anterior"
        />
      </div>

      <section className="bg-white border border-gray-200 rounded-3xl shadow-sm overflow-hidden">
        <div className="bg-secondary text-white py-4 px-6">
          <div className="grid grid-cols-3 gap-4 font-medium text-sm">
            <div>Carro</div>
            <div>Serviço</div>
            <div>Data</div>
          </div>
        </div>

        <div className="max-h-[500px] overflow-y-auto">
          {mockDashboardServices.map((service, index) => (
            <div
              key={service.id}
              className={`grid grid-cols-3 gap-4 py-4 px-6 text-sm ${
                index !== mockDashboardServices.length - 1
                  ? 'border-b border-gray-200'
                  : ''
              } hover:bg-gray-50 transition-colors`}
            >
              <div className="text-gray-700">{service.vehicle}</div>
              <div className="text-gray-700">{service.service}</div>
              <div className="flex items-center justify-between">
                <span className="text-gray-700">{service.date}</span>
                <button className="cursor-pointer bg-primary text-white px-4 py-2 rounded-lg text-xs font-medium hover:bg-primary-dark transition-colors flex items-center gap-2">
                  Ver mais
                  <ChevronDown size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

'use client';
import React from 'react';
import { X, User, Car, Calendar, FileText, Package } from 'lucide-react';

export default function ViewOrderModal({ order, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 flex items-center justify-between rounded-t-2xl">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Detalhes da Ordem de Serviço
            </h2>
            <p className="text-sm text-gray-500 mt-1">{order.id}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} className="text-gray-500" />
          </button>
        </div>

        <div className="p-8">
          {/* Status Badge */}
          <div className="mb-6">
            <span className="px-4 py-2 rounded-full text-sm font-medium bg-green-100 text-green-700 inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Finalizado
            </span>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Client Info */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                Informações do Cliente
              </h3>
              <div className="flex items-start gap-3">
                <User size={20} className="text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500 mb-1">Cliente</p>
                  <p className="text-sm font-medium text-gray-900">
                    {order.client}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Car size={20} className="text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500 mb-1">Veículo</p>
                  <p className="text-sm font-medium text-gray-900">
                    {order.vehicle}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">{order.plate}</p>
                </div>
              </div>
            </div>

            {/* Service Info */}
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
                Informações do Serviço
              </h3>
              <div className="flex items-start gap-3">
                <FileText size={20} className="text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500 mb-1">Serviço</p>
                  <p className="text-sm font-medium text-gray-900">
                    {order.service}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar size={20} className="text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500 mb-1">
                    Data de Conclusão
                  </p>
                  <p className="text-sm font-medium text-gray-900">
                    {order.completionDate}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <User size={20} className="text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500 mb-1">
                    Técnico Responsável
                  </p>
                  <p className="text-sm font-medium text-gray-900">
                    {order.technician}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
              Descrição do Serviço
            </h3>
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <p className="text-sm text-gray-700 leading-relaxed">
                {order.description}
              </p>
            </div>
          </div>

          {/* Products Used */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3 flex items-center gap-2">
              <Package size={18} />
              Produtos Utilizados
            </h3>

            {order.products.length > 0 ? (
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                        Produto
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase w-32">
                        Quantidade
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {order.products.map((product, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {product.name}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-700 text-center">
                          {product.quantity}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
                <Package size={32} className="mx-auto text-gray-400 mb-2" />
                <p className="text-gray-500 text-sm">
                  Nenhum produto foi utilizado neste serviço
                </p>
              </div>
            )}
          </div>

          {/* Close Button */}
          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-colors font-medium"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

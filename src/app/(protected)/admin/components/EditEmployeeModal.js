'use client';
import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const convertDateToInput = (dateString) => {
  if (!dateString) return '';
  const [day, month, year] = dateString.split('/');
  return `${year}-${month}-${day}`;
};

const convertDateFromInput = (dateString) => {
  if (!dateString) return '';
  const [year, month, day] = dateString.split('-');
  return `${day}/${month}/${year}`;
};

export default function EditEmployeeModal({
  isOpen,
  employee,
  onClose,
  onSave,
}) {
  const [formData, setFormData] = useState({
    name: '',
    startDate: '',
    endDate: '',
    role: '',
    permission: '',
  });

  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name || '',
        startDate: convertDateToInput(employee.startDate) || '',
        endDate: convertDateToInput(employee.endDate) || '',
        role: employee.role || '',
        permission: employee.permission || '',
      });
    }
  }, [employee, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      id: employee.id,
      name: formData.name,
      startDate: convertDateFromInput(formData.startDate),
      endDate: convertDateFromInput(formData.endDate),
      role: formData.role,
      permission: formData.permission,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Editar Funcionário
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Nome */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nome
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Nome do funcionário"
            />
          </div>

          {/* Início de Contrato */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Início de Contrato
            </label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Fim de Contrato */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fim de Contrato
            </label>
            <input
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          {/* Funções */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Funções
            </label>
            <input
              type="text"
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="Ex: Técnico, Gerente"
            />
          </div>

          {/* Permissões */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Permissões
            </label>
            <select
              name="permission"
              value={formData.permission}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="">Selecione uma permissão</option>
              <option value="Admin">Admin</option>
              <option value="Mecanico">Mecânico</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors"
            >
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

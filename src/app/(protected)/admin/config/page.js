'use client';
import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const SectionCard = ({ title, description, children, expandable = false }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden mb-6">
      <div
        className={`p-6 ${expandable ? 'cursor-pointer hover:bg-gray-50' : ''}`}
        onClick={() => expandable && setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-600 mt-1">{description}</p>
          </div>
          {expandable && (
            <div className="ml-4">
              {isExpanded ? (
                <ChevronUp size={20} className="text-gray-400" />
              ) : (
                <ChevronDown size={20} className="text-gray-400" />
              )}
            </div>
          )}
        </div>
      </div>

      {(!expandable || isExpanded) && (
        <div className="border-t border-gray-300 p-6 bg-white">{children}</div>
      )}
    </div>
  );
};

export default function AdminConfigPage() {
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    officeName: 'Oficina 24hrs',
    phone: '+351 933 257 845',
    address: 'Rua Arthur Mirandela',
    email: '24hrsoficina@gmail.com',
    city: 'Bragança',
  });

  const [originalData, setOriginalData] = useState(formData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEdit = () => {
    setOriginalData(formData);
    setEditMode(true);
  };

  const handleSave = () => {
    console.log('Saving office info:', formData);
    setEditMode(false);
  };

  const handleCancel = () => {
    setFormData(originalData);
    setEditMode(false);
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-3xl font-normal text-gray-900 tracking-tight">
          Definições
        </h1>
        <p className="text-gray-600 mt-1 text-sm font-light">
          Configure as preferências da sua oficina
        </p>
      </div>

      {/* Office Information Section */}
      <SectionCard
        title="Informações da Oficina"
        description="Configure nome, endereço e informações de contacto da oficina"
      >
        <div className="space-y-6">
          {editMode ? (
            <>
              {/* Form in Edit Mode */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome da Oficina
                  </label>
                  <input
                    type="text"
                    name="officeName"
                    value={formData.officeName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Nome da oficina"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Telefone"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Endereço
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Endereço"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Email"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cidade
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Cidade"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleCancel}
                  className="px-6 py-2 bg-danger text-white rounded-lg font-medium hover:bg-danger-dark transition-colors"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleSave}
                  className="px-6 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors"
                >
                  Guardar
                </button>
              </div>
            </>
          ) : (
            <>
              {/* View Mode */}
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <p className="text-sm text-gray-600 mb-2">Nome da Oficina</p>
                  <p className="text-lg font-medium text-gray-900">
                    {formData.officeName}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">Telefone</p>
                  <p className="text-lg font-medium text-gray-900">
                    {formData.phone}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">Endereço</p>
                  <p className="text-lg font-medium text-gray-900">
                    {formData.address}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">Email</p>
                  <p className="text-lg font-medium text-gray-900">
                    {formData.email}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">Cidade</p>
                  <p className="text-lg font-medium text-gray-900">
                    {formData.city}
                  </p>
                </div>
              </div>

              {/* Edit Button */}
              <div className="flex justify-end pt-4">
                <button
                  onClick={handleEdit}
                  className="px-6 py-2 bg-yellow-500 text-white rounded-lg font-medium hover:bg-yellow-600 transition-colors"
                >
                  Editar
                </button>
              </div>
            </>
          )}
        </div>
      </SectionCard>

      {/* Users and Permissions Section */}
      <SectionCard
        title="Utilizadores e Permissões"
        description="Gerencie funcionários e as suas permissões no sistema"
        expandable={true}
      >
        <div className="text-center py-12">
          <p className="text-gray-600 mb-4">
            Gerenciamento de utilizadores e permissões
          </p>
          <button className="px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors">
            Gerenciar Utilizadores
          </button>
        </div>
      </SectionCard>

      {/* Backup and Security Section */}
      <SectionCard
        title="Backup e Segurança"
        description="Configure backups automáticos e políticas de segurança"
        expandable={true}
      >
        <div className="space-y-6">
          <div className="border-l-4 border-primary pl-4">
            <h4 className="font-medium text-gray-900 mb-2">
              Backup Automático
            </h4>
            <p className="text-sm text-gray-600 mb-4">
              Configure o agendamento automático de backups da sua base de
              dados.
            </p>
            <button className="px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors">
              Configurar Backup
            </button>
          </div>

          <div className="border-l-4 border-danger pl-4 mt-6">
            <h4 className="font-medium text-gray-900 mb-2">Segurança</h4>
            <p className="text-sm text-gray-600 mb-4">
              Configure políticas de segurança e autenticação de dois fatores.
            </p>
            <button className="px-6 py-2 bg-danger text-white rounded-lg font-medium hover:bg-danger-dark transition-colors">
              Configurar Segurança
            </button>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}

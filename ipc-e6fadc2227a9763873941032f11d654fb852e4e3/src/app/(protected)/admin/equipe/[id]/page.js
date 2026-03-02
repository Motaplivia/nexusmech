'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus, Trash2, Edit2 } from 'lucide-react';
import { mockEmployees } from '@/lib/admin_data';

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

const JobCard = ({ job, status, onEdit, onDelete }) => (
  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-3">
    <div className="flex items-start justify-between mb-2">
      <h4 className="font-medium text-gray-900 flex-1">{job.title}</h4>
      <div className="flex gap-2 opacity-0 hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(job)}
          className="text-gray-400 hover:text-primary p-1 transition-colors"
        >
          <Edit2 size={16} />
        </button>
        <button
          onClick={() => onDelete(job.id)}
          className="text-gray-400 hover:text-danger p-1 transition-colors"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
    <p className="text-sm text-gray-600 mb-3">{job.description}</p>
    <div className="flex items-center gap-2 text-xs text-gray-500">
      <span className="px-2 py-1 bg-gray-100 rounded">{job.priority}</span>
      <span>{job.dueDate}</span>
    </div>
  </div>
);

const JobColumn = ({
  title,
  jobs,
  status,
  onAddJob,
  onEditJob,
  onDeleteJob,
}) => (
  <div className="bg-gray-50 rounded-lg p-4 flex-1">
    <div className="flex items-center justify-between mb-4">
      <div>
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <p className="text-xs text-gray-500 mt-1">{jobs.length} tarefas</p>
      </div>
      <button
        onClick={() => onAddJob(status)}
        className="text-primary hover:text-primary-dark transition-colors p-1"
      >
        <Plus size={20} />
      </button>
    </div>
    <div className="space-y-2">
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          job={job}
          status={status}
          onEdit={onEditJob}
          onDelete={onDeleteJob}
        />
      ))}
    </div>
  </div>
);

export default function EmployeeDetailPage({ params }) {
  const router = useRouter();
  const unwrappedParams = React.use(params);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});
  const [jobs, setJobs] = useState([
    {
      id: '1',
      title: 'Revisão do motor',
      description: 'Fazer revisão completa do motor',
      priority: 'Alta',
      dueDate: '25/12/2024',
      status: 'todo',
    },
    {
      id: '2',
      title: 'Manutenção de freios',
      description: 'Inspeção e manutenção do sistema de freios',
      priority: 'Alta',
      dueDate: '20/12/2024',
      status: 'doing',
    },
    {
      id: '3',
      title: 'Teste de emissões',
      description: 'Realizar teste de emissões do veículo',
      priority: 'Média',
      dueDate: '19/12/2024',
      status: 'done',
    },
  ]);

  const employee = mockEmployees.find((emp) => emp.id === unwrappedParams.id);

  if (!employee) {
    return (
      <div className="animate-fade-in">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-primary hover:text-primary-dark mb-8 transition-colors"
        >
          <ArrowLeft size={20} />
          Voltar
        </button>
        <div className="text-center py-12">
          <p className="text-gray-600">Funcionário não encontrado</p>
        </div>
      </div>
    );
  }

  React.useEffect(() => {
    setFormData({
      name: employee.name || '',
      startDate: convertDateToInput(employee.startDate) || '',
      endDate: convertDateToInput(employee.endDate) || '',
      role: employee.role || '',
      permission: employee.permission || '',
    });
  }, [employee]);

  const handleEdit = () => {
    setEditMode(true);
  };

  const handleSave = () => {
    console.log('Saving employee:', formData);
    setEditMode(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddJob = (status) => {
    console.log('Add job to status:', status);
  };

  const handleEditJob = (job) => {
    console.log('Edit job:', job);
  };

  const handleDeleteJob = (jobId) => {
    setJobs(jobs.filter((job) => job.id !== jobId));
  };

  const todoJobs = jobs.filter((job) => job.status === 'todo');
  const doingJobs = jobs.filter((job) => job.status === 'doing');
  const doneJobs = jobs.filter((job) => job.status === 'done');

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-primary hover:text-primary-dark mb-8 transition-colors"
      >
        <ArrowLeft size={20} />
        Voltar
      </button>

      {/* Employee Info Card */}
      <div className="bg-white border border-gray-300 rounded-xl shadow-sm p-8 mb-12">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-normal text-gray-900">
            {employee.name}
          </h1>
          {!editMode && (
            <button
              onClick={handleEdit}
              className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors flex items-center gap-2"
            >
              <Edit2 size={18} />
              Editar
            </button>
          )}
        </div>

        {editMode ? (
          <div className="grid grid-cols-2 gap-6">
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
              />
            </div>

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
              />
            </div>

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

            <div className="col-span-2">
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
                <option value="Gerente">Gerente</option>
                <option value="Técnico">Técnico</option>
                <option value="Atendente">Atendente</option>
              </select>
            </div>

            <div className="col-span-2 flex gap-3 pt-4">
              <button
                onClick={() => setEditMode(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                className="flex-1 px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-dark transition-colors"
              >
                Salvar
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-8">
            <div>
              <p className="text-sm text-gray-500 mb-2">Funções</p>
              <p className="text-lg font-medium text-gray-900">
                {employee.role}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-2">Permissões</p>
              <p className="text-lg font-medium text-gray-900">
                {employee.permission}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-2">Início de Contrato</p>
              <p className="text-lg font-medium text-gray-900">
                {employee.startDate}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-2">Fim de Contrato</p>
              <p className="text-lg font-medium text-gray-900">
                {employee.endDate}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Jobs Kanban */}
      <div className="mb-8">
        <h2 className="text-2xl font-normal text-gray-900 mb-6">
          Tarefas Atribuídas
        </h2>
        <div className="flex gap-6">
          <JobColumn
            title="A Fazer"
            jobs={todoJobs}
            status="todo"
            onAddJob={handleAddJob}
            onEditJob={handleEditJob}
            onDeleteJob={handleDeleteJob}
          />
          <JobColumn
            title="Fazendo"
            jobs={doingJobs}
            status="doing"
            onAddJob={handleAddJob}
            onEditJob={handleEditJob}
            onDeleteJob={handleDeleteJob}
          />
          <JobColumn
            title="Concluído"
            jobs={doneJobs}
            status="done"
            onAddJob={handleAddJob}
            onEditJob={handleEditJob}
            onDeleteJob={handleDeleteJob}
          />
        </div>
      </div>
    </div>
  );
}

'use client';
import React, { useState, useMemo } from 'react';
import { Search, Download, Printer, Eye } from 'lucide-react';
import OrderModal from '../../components/OrderModal';

const allServices = [
  {
    id: 1,
    client: 'Rodrigo Silva',
    plate: 'AA-00-AA',
    service: 'Revisão do motor',
    value: '€ 120',
    date: '08/10/2025',
  },
  {
    id: 2,
    client: 'Rodrigo Silva',
    plate: 'AA-00-AA',
    service: 'Troca de óleo',
    value: '€ 45',
    date: '08/10/2025',
  },
  {
    id: 3,
    client: 'Rodrigo Silva',
    plate: 'AA-00-AA',
    service: 'Diagnóstico',
    value: '€ 120',
    date: '08/10/2025',
  },
  {
    id: 4,
    client: 'Rúben Fidalgo',
    plate: '00-00-AA',
    service: 'Troca de pneus',
    value: '€ 200',
    date: '08/10/2025',
  },
  {
    id: 5,
    client: 'Rúben Fidalgo',
    plate: '00-00-AA',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '08/10/2025',
  },
  {
    id: 6,
    client: 'Rúben Fidalgo',
    plate: '00-00-AA',
    service: 'Troca de óleo',
    value: '€ 45',
    date: '08/10/2025',
  },
  {
    id: 7,
    client: 'Rúben Fidalgo',
    plate: '00-00-AA',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '08/10/2025',
  },
  {
    id: 8,
    client: 'Rúben Fidalgo',
    plate: '00-00-AA',
    service: 'Troca de pneus',
    value: '€ 200',
    date: '08/10/2025',
  },
  {
    id: 9,
    client: 'Rúben Fidalgo',
    plate: '00-00-AA',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '08/10/2025',
  },
  {
    id: 10,
    client: 'Rúben Fidalgo',
    plate: '00-00-AA',
    service: 'Troca de óleo',
    value: '€ 45',
    date: '08/10/2025',
  },
  {
    id: 11,
    client: 'Rúben Fidalgo',
    plate: '00-00-AA',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '08/10/2025',
  },
  {
    id: 12,
    client: 'Rúben Fidalgo',
    plate: '00-00-AA',
    service: 'Troca de pneus',
    value: '€ 200',
    date: '08/10/2025',
  },
  {
    id: 13,
    client: 'Rúben Fidalgo',
    plate: '00-00-AA',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '08/10/2025',
  },
  {
    id: 14,
    client: 'João Silva',
    plate: 'BB-11-BB',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '10/11/25',
  },
  {
    id: 15,
    client: 'Ana Maria',
    plate: 'CC-22-CC',
    service: 'Troca de Óleo',
    value: '€ 45',
    date: '08/11/25',
  },
  {
    id: 16,
    client: 'Ricardo Lopes',
    plate: 'DD-33-DD',
    service: 'Diagnóstico',
    value: '€ 30',
    date: '01/11/25',
  },
  {
    id: 17,
    client: 'José Leal',
    plate: 'EE-44-EE',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '29/10/25',
  },
  {
    id: 18,
    client: 'Inês Santos',
    plate: 'FF-55-FF',
    service: 'Troca de Óleo',
    value: '€ 45',
    date: '25/10/25',
  },
  {
    id: 19,
    client: 'Maria Sousa',
    plate: 'GG-66-GG',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '10/10/25',
  },
  {
    id: 20,
    client: 'Paulo Ferreira',
    plate: 'HH-77-HH',
    service: 'Troca de pneus',
    value: '€ 200',
    date: '05/10/25',
  },
  {
    id: 21,
    client: 'Carlos Mendes',
    plate: 'II-88-II',
    service: 'Diagnóstico',
    value: '€ 30',
    date: '01/10/25',
  },
  {
    id: 22,
    client: 'Luísa Costa',
    plate: 'JJ-99-JJ',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '28/09/25',
  },
  {
    id: 23,
    client: 'António Dias',
    plate: 'KK-00-KK',
    service: 'Troca de Óleo',
    value: '€ 45',
    date: '20/09/25',
  },
  {
    id: 24,
    client: 'Teresa Lima',
    plate: 'LL-11-LL',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '15/09/25',
  },
  {
    id: 25,
    client: 'Manuel Oliveira',
    plate: 'MM-22-MM',
    service: 'Troca de pneus',
    value: '€ 200',
    date: '10/09/25',
  },
  {
    id: 26,
    client: 'Sofia Rodrigues',
    plate: 'NN-33-NN',
    service: 'Diagnóstico',
    value: '€ 30',
    date: '05/09/25',
  },
  {
    id: 27,
    client: 'Pedro Santos',
    plate: 'OO-44-OO',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '01/09/25',
  },
  {
    id: 28,
    client: 'Beatriz Alves',
    plate: 'PP-55-PP',
    service: 'Troca de Óleo',
    value: '€ 45',
    date: '28/08/25',
  },
  {
    id: 29,
    client: 'Miguel Pereira',
    plate: 'QQ-66-QQ',
    service: 'Revisão do Motor',
    value: '€ 120',
    date: '25/08/25',
  },
  {
    id: 30,
    client: 'Catarina Martins',
    plate: 'RR-77-RR',
    service: 'Troca de pneus',
    value: '€ 200',
    date: '20/08/25',
  },
];

const ServiceRow = ({ service, onView }) => (
  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
    <td className="py-4 px-6 text-sm text-gray-800 font-medium">
      {service.client}
    </td>
    <td className="py-4 px-6 text-sm text-gray-800">{service.plate}</td>
    <td className="py-4 px-6 text-sm text-gray-800">{service.service}</td>
    <td className="py-4 px-6 text-sm text-gray-800">{service.date}</td>
    <td className="py-4 px-6 text-sm text-gray-800 font-medium">
      {service.value}
    </td>
    <td className="py-4 px-6 text-sm text-gray-800">
      <div className="flex items-center gap-3">
        <button
          onClick={() => onView(service)}
          className="p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors"
          title="Ver detalhes"
        >
          <Eye size={18} />
        </button>
        <button
          className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900 transition-colors"
          title="Imprimir"
        >
          <Printer size={18} />
        </button>
      </div>
    </td>
  </tr>
);

export default function HistoricoFinanceiroPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedMonth, setSelectedMonth] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const itemsPerPage = 15;

  const filteredServices = useMemo(() => {
    return allServices.filter((service) => {
      const term = searchTerm.toLowerCase();
      const matchesSearch =
        !searchTerm.trim() ||
        service.client.toLowerCase().includes(term) ||
        service.plate.toLowerCase().includes(term) ||
        service.service.toLowerCase().includes(term) ||
        service.date.includes(term);

      const [day, month, year] = service.date.split('/');
      const serviceMonth = month;
      const serviceYear = year.length === 2 ? `20${year}` : year;

      const matchesMonth = !selectedMonth || serviceMonth === selectedMonth;
      const matchesYear = !selectedYear || serviceYear === selectedYear;

      return matchesSearch && matchesMonth && matchesYear;
    });
  }, [searchTerm, selectedMonth, selectedYear]);

  const totalPages = Math.ceil(filteredServices.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentServices = filteredServices.slice(startIndex, endIndex);

  useMemo(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [filteredServices.length, currentPage, totalPages]);

  const handleDownload = () => {
    const headers = ['Nome', 'Matrícula', 'Serviço', 'Data', 'Valor'];
    const csvContent = [
      headers.join(','),
      ...filteredServices.map((service) =>
        [
          service.client,
          service.plate,
          service.service,
          service.date,
          service.value,
        ].join(',')
      ),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute(
      'download',
      `historico_financeiro_${new Date().toISOString().split('T')[0]}.csv`
    );
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;

    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('...');
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push('...');
        pages.push(totalPages);
      }
    }

    return pages;
  };

  return (
    <div className="animate-fade-in">
      {/* Cabeçalho da Página */}
      <div className="mb-8">
        <h1 className="text-3xl font-medium text-gray-900 mb-2">
          Histórico Financeiro
        </h1>
        <p className="text-gray-600 text-sm">
          Visualize e gerencie todo o histórico de serviços
        </p>
      </div>

      {/* Barra de Pesquisa e Download */}
      <div className="mb-6 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              size={20}
            />
            <input
              type="text"
              placeholder="Procurar..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
            />
          </div>

          {/* Download Button */}
          <button
            onClick={handleDownload}
            className="bg-secondary text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-secondary/90 transition-colors flex items-center gap-2 whitespace-nowrap"
          >
            <Download size={18} />
            Relatório Completo
          </button>
        </div>

        {/* Filtros de Mês e Ano */}
        <div className="flex flex-wrap gap-3 items-center">
          <span className="text-sm font-medium text-gray-700">
            Filtrar por:
          </span>

          {/* Filtro de Mês */}
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm bg-white"
          >
            <option value="">Todos os meses</option>
            <option value="01">Janeiro</option>
            <option value="02">Fevereiro</option>
            <option value="03">Março</option>
            <option value="04">Abril</option>
            <option value="05">Maio</option>
            <option value="06">Junho</option>
            <option value="07">Julho</option>
            <option value="08">Agosto</option>
            <option value="09">Setembro</option>
            <option value="10">Outubro</option>
            <option value="11">Novembro</option>
            <option value="12">Dezembro</option>
          </select>

          {/* Filtro de Ano */}
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm bg-white"
          >
            <option value="">Todos os anos</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
            <option value="2023">2023</option>
            <option value="2022">2022</option>
            <option value="2021">2021</option>
          </select>

          {/* Botão Limpar Filtros */}
          {(selectedMonth || selectedYear) && (
            <button
              onClick={() => {
                setSelectedMonth('');
                setSelectedYear('');
              }}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 underline"
            >
              Limpar filtros
            </button>
          )}
        </div>
      </div>

      {/* Tabela */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="bg-secondary text-white py-4 px-6">
          <h2 className="font-semibold text-base">Todos os Serviços</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Nome
                </th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Matrícula
                </th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Serviço
                </th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Data
                </th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Valor
                </th>
                <th className="py-4 px-6 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {currentServices.length > 0 ? (
                currentServices.map((service) => (
                  <ServiceRow
                    key={service.id}
                    service={service}
                    onView={setSelectedOrder}
                  />
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="py-8 px-6 text-center text-gray-500"
                  >
                    Nenhum serviço encontrado
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Paginação */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-2 py-4 border-t border-gray-200">
            {/* Botão Anterior */}
            <button
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {'<<'} Anterior
            </button>

            {/* Números de Página */}
            {getPageNumbers().map((page, index) =>
              page === '...' ? (
                <span key={`ellipsis-${index}`} className="px-2 text-gray-400">
                  ...
                </span>
              ) : (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`min-w-10 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    currentPage === page
                      ? 'bg-primary text-white'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              )
            )}

            {/* Botão Próximo */}
            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(totalPages, prev + 1))
              }
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                currentPage === totalPages
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {/* Order Modal */}
              {selectedOrder && (
                <OrderModal
                  order={selectedOrder}
                  onClose={() => setSelectedOrder(null)}
                />
              )}
              Próxima {'>>'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

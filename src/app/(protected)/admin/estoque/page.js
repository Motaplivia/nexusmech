'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { mockProducts } from '@/lib/oficina_data';
import EditStockModal from '../components/EditStock';
import NewProductModal from '../components/NewProduct';

const StockRow = ({ id, name, price, stock, onEditClick }) => {
  const stockStatus =
    stock <= 10 ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800';

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors group">
      <td className="py-5 pl-8 text-gray-800 font-medium">{name}</td>
      <td className="py-5 text-gray-800 font-medium">€ {price.toFixed(2)}</td>
      <td className="py-5">
        <span
          className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${stockStatus}`}
        >
          {stock} unidades
        </span>
      </td>
      <td className="py-5">
        <div className="flex items-center justify-end gap-4 mx-4">
          <button
            onClick={() => onEditClick(id)}
            className="cursor-pointer bg-primary text-white px-4 py-2 rounded-lg text-xs font-medium hover:bg-primary-dark transition-colors"
          >
            Editar
          </button>
        </div>
      </td>
    </tr>
  );
};

export default function AdminStockPage() {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedStock, setSelectedStock] = useState(null);
  const [products, setProducts] = useState(mockProducts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isNewProductModalOpen, setIsNewProductModalOpen] = useState(false);

  const itemsPerPage = 10;
  const totalPages = Math.ceil(products.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProducts = products.slice(startIndex, endIndex);

  const goToPreviousPage = () =>
    setCurrentPage((prev) => Math.max(1, prev - 1));
  const goToNextPage = () =>
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));

  const handleEditClick = (productId) => {
    const product = products.find((p) => p.id === productId);
    setSelectedStock(product);
    setIsModalOpen(true);
  };

  const handleSaveStock = (updatedStock) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedStock.id ? updatedStock : p))
    );
    setIsModalOpen(false);
    setSelectedStock(null);
  };

  const handleAddNewProduct = (newProductData) => {
    const newProduct = {
      id: Math.max(...products.map((p) => p.id), 0) + 1,
      ...newProductData,
    };
    setProducts((prev) => [...prev, newProduct]);
    setIsNewProductModalOpen(false);
  };

  return (
    <div className="animate-fade-in">
      {/* Cabeçalho da Página */}
      <div className="mb-12 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-normal text-gray-900 tracking-tight">
            Estoque
          </h1>
          <p className="text-gray-400 mt-1 text-sm font-light">
            Gestão de produtos e quantidades disponíveis
          </p>
        </div>
        <button
          onClick={() => setIsNewProductModalOpen(true)}
          className="cursor-pointer flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors font-medium text-sm"
        >
          <Plus size={18} />
          Adicionar Produto
        </button>
      </div>

      {/* Card da Tabela */}
      <div className="bg-[#fff9f9] border border-gray-300 rounded-xl shadow-sm overflow-hidden min-h-[600px]">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="py-6 pl-8 text-xs font-semibold text-gray-500 uppercase tracking-wider w-2/5">
                Produto
              </th>
              <th className="py-6 text-xs font-semibold text-gray-500 uppercase tracking-wider w-1/5">
                Preço
              </th>
              <th className="py-6 text-xs font-semibold text-gray-500 uppercase tracking-wider w-1/5">
                Quantidade
              </th>
              <th className="py-6 text-xs font-semibold text-gray-500 uppercase tracking-wider w-1/5">
                Ações
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-[#fff9f9]">
            {currentProducts.map((product) => (
              <StockRow
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                stock={product.stock}
                onEditClick={handleEditClick}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Paginação */}
      {totalPages > 1 && (
        <div className="flex justify-end items-center gap-4 mt-8">
          <button
            onClick={goToPreviousPage}
            disabled={currentPage === 1}
            className="cursor-pointer flex items-center gap-2 px-4 py-2 rounded bg-primary text-white hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft size={18} />
            Anterior
          </button>
          <span className="text-gray-600 font-medium">
            Página {currentPage} de {totalPages}
          </span>
          <button
            onClick={goToNextPage}
            disabled={currentPage === totalPages}
            className="cursor-pointer flex items-center gap-2 px-4 py-2 rounded bg-primary text-white hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Próxima
            <ChevronRight size={18} />
          </button>
        </div>
      )}

      {/* Modal de Edição */}
      {isModalOpen && selectedStock && (
        <EditStockModal
          stock={selectedStock}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedStock(null);
          }}
          onSave={handleSaveStock}
        />
      )}

      {/* Modal Novo Produto */}
      <NewProductModal
        isOpen={isNewProductModalOpen}
        onClose={() => setIsNewProductModalOpen(false)}
        onSave={handleAddNewProduct}
      />
    </div>
  );
}

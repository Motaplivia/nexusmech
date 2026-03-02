'use client';
import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import { mockProducts } from '@/lib/client_data';

export default function EditOrderModal({ order, onClose, onSave }) {
  const [formData, setFormData] = useState({
    status: order.status,
    description: order.description || '',
    products: [...order.products],
  });

  const [selectedProduct, setSelectedProduct] = useState('');
  const [productQuantity, setProductQuantity] = useState(1);

  const handleAddProduct = () => {
    if (!selectedProduct) return;

    const product = mockProducts.find(
      (p) => p.id === parseInt(selectedProduct)
    );
    if (!product) return;

    const existingProduct = formData.products.find((p) => p.id === product.id);

    if (existingProduct) {
      setFormData({
        ...formData,
        products: formData.products.map((p) =>
          p.id === product.id
            ? { ...p, quantity: p.quantity + productQuantity }
            : p
        ),
      });
    } else {
      setFormData({
        ...formData,
        products: [
          ...formData.products,
          {
            id: product.id,
            name: product.name,
            quantity: productQuantity,
            price: product.price,
          },
        ],
      });
    }

    setSelectedProduct('');
    setProductQuantity(1);
  };

  const handleRemoveProduct = (productId) => {
    setFormData({
      ...formData,
      products: formData.products.filter((p) => p.id !== productId),
    });
  };

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity < 1) return;

    setFormData({
      ...formData,
      products: formData.products.map((p) =>
        p.id === productId ? { ...p, quantity: newQuantity } : p
      ),
    });
  };

  const calculateTotal = () => {
    const productsTotal = formData.products.reduce(
      (sum, product) => sum + product.price * product.quantity,
      0
    );
    return productsTotal.toFixed(2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...order,
      ...formData,
      value: parseFloat(calculateTotal()),
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 flex items-center justify-between rounded-t-2xl">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">
              Editar Ordem de Serviço
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {order.id} - {order.client}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={24} className="text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          {/* Status Section */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Status da Ordem
            </label>
            <div className="grid grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, status: 'Em Andamento' })
                }
                className={`p-4 rounded-xl border-2 transition-all ${
                  formData.status === 'Em Andamento'
                    ? 'border-primary bg-blue-50 text-primary'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-primary"></div>
                  <span className="font-medium">Em Andamento</span>
                </div>
              </button>
              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, status: 'Aguardando peças' })
                }
                className={`p-4 rounded-xl border-2 transition-all ${
                  formData.status === 'Aguardando peças'
                    ? 'border-gray-400 bg-gray-50 text-gray-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                  <span className="font-medium">Aguardando peças</span>
                </div>
              </button>
              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, status: 'Finalizado' })
                }
                className={`p-4 rounded-xl border-2 transition-all ${
                  formData.status === 'Finalizado'
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="font-medium">Finalizado</span>
                </div>
              </button>
            </div>
          </div>

          {/* Description Section */}
          <div className="mb-8">
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700 mb-3"
            >
              Descrição do Serviço
            </label>
            <textarea
              id="description"
              rows={4}
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              placeholder="Descreva os detalhes do serviço realizado..."
            />
          </div>

          {/* Products Section */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Produtos Utilizados
            </label>

            {/* Add Product */}
            <div className="flex gap-3 mb-4">
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">Selecione um produto</option>
                {mockProducts.map((product) => (
                  <option key={product.id} value={product.id}>
                    {product.name} - R$ {product.price.toFixed(2)} (Estoque:{' '}
                    {product.stock})
                  </option>
                ))}
              </select>
              <input
                type="number"
                min="1"
                value={productQuantity}
                onChange={(e) =>
                  setProductQuantity(parseInt(e.target.value) || 1)
                }
                className="w-24 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Qtd"
              />
              <button
                type="button"
                onClick={handleAddProduct}
                disabled={!selectedProduct}
                className="px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
              >
                <Plus size={20} />
                Adicionar
              </button>
            </div>

            {/* Products List */}
            {formData.products.length > 0 ? (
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
                      <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase w-32">
                        Preço Unit.
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase w-32">
                        Subtotal
                      </th>
                      <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase w-20">
                        Ações
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {formData.products.map((product) => (
                      <tr key={product.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {product.name}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <input
                            type="number"
                            min="1"
                            value={product.quantity}
                            onChange={(e) =>
                              handleQuantityChange(
                                product.id,
                                parseInt(e.target.value) || 1
                              )
                            }
                            className="w-20 px-3 py-1 border border-gray-300 rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                          />
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-700 text-right">
                          R$ {product.price.toFixed(2)}
                        </td>
                        <td className="px-4 py-3 text-sm font-medium text-gray-900 text-right">
                          R$ {(product.price * product.quantity).toFixed(2)}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <button
                            type="button"
                            onClick={() => handleRemoveProduct(product.id)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
                <p className="text-gray-500">Nenhum produto adicionado ainda</p>
              </div>
            )}
          </div>

          {/* Total */}
          <div className="bg-gray-50 rounded-xl p-6 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-lg font-medium text-gray-700">
                Valor Total
              </span>
              <span className="text-2xl font-bold text-primary">
                R$ {calculateTotal()}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors font-medium"
            >
              Salvar Alterações
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Product } from '../types';

interface InventoryViewProps {
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'status'>) => void;
  updateProductStock: (id: string, newStock: string, status: Product['status']) => void;
}

export default function InventoryView({
  products,
  addProduct,
  updateProductStock,
}: InventoryViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // New product form states
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState<'Grano' | 'Lácteos' | 'Dulces' | 'Accesorios' | 'Otros'>('Grano');
  const [newDesc, setNewDesc] = useState('');
  const [newAmount, setNewAmount] = useState('20');
  const [newUnitType, setNewUnitType] = useState<'kg' | 'L' | 'units'>('kg');
  const [newPrice, setNewPrice] = useState('12.50');

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle addition of new stock product
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return alert('Por favor complete el nombre del producto');

    const amountNum = parseFloat(newAmount) || 0;
    const stockFormatted = `${newAmount}${newUnitType}`;

    addProduct({
      name: newName,
      category: newCategory,
      description: newDesc,
      stock: stockFormatted,
      priceUnit: parseFloat(newPrice) || 0,
    });

    // Reset fields
    setNewName('');
    setNewCategory('Grano');
    setNewDesc('');
    setNewAmount('20');
    setNewPrice('12.50');
    setShowAddModal(false);
  };

  // Adjust stock via buttons (+ / -)
  const handleStockAdjustment = (product: Product, direction: 'up' | 'down') => {
    // Parse the numerical portion of the stock string (e.g. "50kg" -> 50, "12 units" -> 12)
    const match = product.stock.match(/^([\d.]+)(.*)$/);
    if (!match) return;

    let value = parseFloat(match[1]);
    const unit = match[2];

    if (direction === 'up') {
      value += unit === 'kg' || unit === 'L' ? 5 : 1;
    } else {
      value -= unit === 'kg' || unit === 'L' ? 5 : 1;
    }

    if (value < 0) value = 0;

    // Recalculate High / Medium / Low status based on new quantities
    let newStatus: Product['status'] = 'Medium';
    if (unit === 'kg' || unit === 'L') {
      if (value <= 8) newStatus = 'Low';
      else if (value >= 30) newStatus = 'High';
    } else {
      if (value <= 5) newStatus = 'Low';
      else if (value >= 20) newStatus = 'High';
    }

    const nextStockStr = `${value}${unit}`;
    updateProductStock(product.id, nextStockStr, newStatus);
  };

  // Compute stats
  const lowStockCount = products.filter((p) => p.status === 'Low').length;
  const totalValue = products.reduce((sum, p) => {
    const match = p.stock.match(/^([\d.]+)/);
    const amount = match ? parseFloat(match[1]) : 1;
    return sum + amount * p.priceUnit;
  }, 0);

  return (
    <div className="space-y-lg animate-fade-in">
      {/* Top Banner App bar context */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
        <div>
          <h2 className="font-headline text-headline-xl text-primary mb-xs">Coffee Inventory</h2>
          <p className="text-on-surface-variant font-sans text-sm">
            Supervisa los niveles de granos verdes, lácteos de origen local, y reposteria fresca listos para servir.
          </p>
        </div>
      </div>

      {/* Summary Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
        <div className="md:col-span-2 bg-surface-container-lowest p-md rounded-xl card-shadow border-t-4 border-secondary">
          <div className="flex justify-between items-start mb-sm">
            <div>
              <p className="font-sans text-xs text-outline uppercase tracking-wider font-bold">Estado General</p>
              <h3 className="font-headline text-headline-md font-bold text-primary mt-1">Control de Calidad</h3>
            </div>
            <span className="material-symbols-outlined text-secondary text-2xl font-semibold">analytics</span>
          </div>
          <div className="flex items-end gap-md">
            <div className="flex-1">
              <div className="h-2.5 w-full bg-surface-container rounded-full overflow-hidden">
                <div
                  className="h-full bg-secondary rounded-full transition-all duration-1000"
                  style={{ width: `${((products.length - lowStockCount) / products.length) * 100}%` }}
                />
              </div>
              <p className="font-sans text-xs text-on-surface-variant mt-sm.5">
                {Math.round(((products.length - lowStockCount) / products.length) * 100)}% de los productos con stock
                saludable.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-md rounded-xl card-shadow border-t-4 border-error">
          <p className="font-sans text-xs text-outline uppercase tracking-wider font-bold">Alertas Críticas</p>
          <div className="flex items-baseline gap-xs mt-sm">
            <span className="font-headline text-headline-lg font-bold text-error">
              {lowStockCount.toString().padStart(2, '0')}
            </span>
            <span className="text-on-surface-variant text-sm font-semibold">Críticos</span>
          </div>
          <p className="font-sans text-xs text-on-surface-variant mt-1">Requieren reposición inmediata.</p>
        </div>

        <div className="bg-surface-container-lowest p-md rounded-xl card-shadow border-t-4 border-primary">
          <p className="font-sans text-xs text-outline uppercase tracking-wider font-bold">Valor Inventario</p>
          <div className="flex items-baseline gap-xs mt-sm">
            <span className="font-headline text-headline-lg font-bold text-primary">
              ${totalValue.toLocaleString('es-ES', { maximumFractionDigits: 0 })}
            </span>
          </div>
          <p className="font-sans text-xs text-on-surface-variant mt-1">Estimado al costo de almacén actual.</p>
        </div>
      </div>

      {/* Inventory Control Table Section */}
      <div className="bg-surface-container-lowest rounded-xl card-shadow overflow-hidden border border-outline-variant/10">
        <div className="p-md border-b border-outline-variant/35 flex flex-col md:flex-row justify-between items-start md:items-center gap-md bg-surface-container-low">
          <h4 className="font-headline text-headline-md font-bold text-primary">Insumos Registrados</h4>
          <div className="flex gap-sm w-full md:w-auto">
            {/* Custom search box input */}
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filtrar insumos..."
              className="px-3 py-2 bg-white border border-outline-variant rounded-xl text-xs outline-none focus:ring-1 focus:ring-secondary font-sans w-full md:w-48"
            />
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center justify-center gap-xs bg-primary text-on-primary px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wider hover:opacity-95 shadow-sm active:scale-95 transition-all outline-none cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm font-bold">add</span>
              Producto
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#f0f0da]">
              <tr>
                <th className="px-md py-4 font-headline text-xs text-primary uppercase tracking-wider">Insumo</th>
                <th className="px-md py-4 font-headline text-xs text-primary uppercase tracking-wider">Categoría</th>
                <th className="px-md py-4 font-headline text-xs text-primary uppercase tracking-wider text-center">
                  Ajustar Cantidad
                </th>
                <th className="px-md py-4 font-headline text-xs text-primary uppercase tracking-wider">Stock Actual</th>
                <th className="px-md py-4 font-headline text-xs text-primary uppercase tracking-wider">Costo / Unit</th>
                <th className="px-md py-4 font-headline text-xs text-primary uppercase tracking-wider text-center">
                  Estado
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/40">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-surface-container/30 transition-colors">
                  <td className="px-md py-4">
                    <div className="flex items-center gap-md">
                      <div className="w-11 h-11 rounded-xl bg-surface-container-highest flex items-center justify-center text-primary border border-outline-variant/15 font-black">
                        {product.category === 'Grano' ? (
                          <span className="material-symbols-outlined">coffee</span>
                        ) : product.category === 'Lácteos' ? (
                          <span className="material-symbols-outlined font-light">water_drop</span>
                        ) : (
                          <span className="material-symbols-outlined">bakery_dining</span>
                        )}
                      </div>
                      <div>
                        <p className="font-sans font-bold text-sm text-primary">{product.name}</p>
                        <p className="text-xs text-on-surface-variant font-medium">{product.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-md py-4">
                    <span className="px-3 py-1 bg-secondary-container text-on-secondary-container rounded-full text-xs font-bold uppercase tracking-wider">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-md py-4 text-center">
                    <div className="inline-flex items-center bg-surface-container rounded-xl p-1 gap-1 border border-outline-variant/30">
                      <button
                        onClick={() => handleStockAdjustment(product, 'down')}
                        className="w-8 h-8 rounded-lg bg-surface-container-lowest text-primary hover:bg-primary hover:text-white flex items-center justify-center transition-colors active:scale-90 shadow-xs outline-none cursor-pointer"
                        title="Disminuir"
                      >
                        <span className="material-symbols-outlined text-sm font-bold">remove</span>
                      </button>
                      <span className="font-mono text-xs font-bold px-3 text-primary">Ajuste</span>
                      <button
                        onClick={() => handleStockAdjustment(product, 'up')}
                        className="w-8 h-8 rounded-lg bg-surface-container-lowest text-primary hover:bg-primary hover:text-white flex items-center justify-center transition-colors active:scale-90 shadow-xs outline-none cursor-pointer"
                        title="Incrementar"
                      >
                        <span className="material-symbols-outlined text-sm font-bold">add</span>
                      </button>
                    </div>
                  </td>
                  <td className="px-md py-4 font-headline text-lg font-bold text-primary">
                    <span
                      className={`${
                        product.status === 'Low' ? 'text-error font-black scale-105 inline-block' : ''
                      }`}
                    >
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-md py-4 font-sans text-sm font-bold text-on-surface-variant">
                    ${product.priceUnit.toFixed(2)}
                  </td>
                  <td className="px-md py-4">
                    <div className="flex items-center justify-center gap-1.5">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          product.status === 'High'
                            ? 'bg-green-600 animate-pulse'
                            : product.status === 'Medium'
                            ? 'bg-yellow-500'
                            : 'bg-error animate-ping'
                        }`}
                      />
                      <span
                        className={`text-xs font-bold uppercase tracking-wider ${
                          product.status === 'High'
                            ? 'text-green-700'
                            : product.status === 'Medium'
                            ? 'text-yellow-600'
                            : 'text-error'
                        }`}
                      >
                        {product.status}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Dynamic Pagination Info */}
        <div className="p-md bg-white flex justify-between items-center border-t border-surface-container-low">
          <p className="font-sans text-xs font-semibold text-outline">
            Mostrando {filteredProducts.length} de {products.length} productos
          </p>
          <div className="flex gap-xs">
            <button className="p-1 border border-outline-variant rounded hover:bg-surface-container-low cursor-pointer">
              <span className="material-symbols-outlined text-sm">chevron_left</span>
            </button>
            <button className="w-8 h-8 flex items-center justify-center bg-primary text-on-primary rounded font-bold text-xs">
              1
            </button>
            <button className="w-8 h-8 flex items-center justify-center hover:bg-surface-container-low rounded font-bold text-xs text-primary cursor-pointer">
              2
            </button>
            <button className="p-1 border border-outline-variant rounded hover:bg-surface-container-low cursor-pointer">
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* Secondary Visual Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mt-lg">
        <div className="bg-surface-container-lowest rounded-xl card-shadow p-6 relative overflow-hidden group h-48 border border-outline-variant/10">
          <div className="relative z-10 select-none">
            <h5 className="font-headline text-headline-md font-bold text-primary">Últimas Importaciones</h5>
            <p className="text-on-surface-variant font-sans text-xs mt-2 max-w-sm">
              Revisa los manifiestos de carga de granos del cinturón del café (Etiopía, Colombia, Brasil).
            </p>
            <button className="mt-4 font-sans text-xs font-bold text-secondary flex items-center gap-xs group-hover:gap-md transition-all uppercase tracking-wider cursor-pointer">
              Ver Logística <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
          <div className="absolute right-2 bottom-2 opacity-5 group-hover:scale-110 transition-transform pointer-events-none select-none">
            <span className="material-symbols-outlined text-[110px]">local_shipping</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-xl card-shadow p-6 relative overflow-hidden group h-48 border border-outline-variant/10">
          <div className="relative z-10 select-none">
            <h5 className="font-headline text-headline-md font-bold text-primary">Alertas de Proveedores</h5>
            <p className="text-on-surface-variant font-sans text-xs mt-2 max-w-sm">
              Cambios en los acuerdos de embalaje compostable con proveedores locales.
            </p>
            <button className="mt-4 font-sans text-xs font-bold text-secondary flex items-center gap-xs group-hover:gap-md transition-all uppercase tracking-wider cursor-pointer">
              Contactar <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
          <div className="absolute right-2 bottom-2 opacity-5 group-hover:scale-110 transition-transform pointer-events-none select-none">
            <span className="material-symbols-outlined text-[110px]">storefront</span>
          </div>
        </div>
      </div>

      {/* Add Product Modal Dialog */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs animate-fade-in">
          <div className="bg-surface-container-lowest max-w-md w-full rounded-2xl shadow-xl overflow-hidden border border-outline-variant/30">
            <div className="p-6 bg-primary text-on-primary flex justify-between items-center">
              <h3 className="font-headline font-bold text-lg text-white">Nuevo Insumo de Café</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-white hover:opacity-80 cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-outline mb-1">
                  Nombre de Insumo
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Por ej. Leche de Almendras Barista"
                  className="w-full px-3 py-2.5 bg-background border border-outline-variant rounded-xl focus:ring-1 focus:ring-secondary text-primary font-sans outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-outline mb-1">
                    Categoría
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full px-3 py-2.5 bg-background border border-outline-variant rounded-xl focus:ring-1 focus:ring-secondary text-primary font-sans outline-none text-sm"
                  >
                    <option value="Grano">🌾 Granos</option>
                    <option value="Lácteos">🥛 Lácteos</option>
                    <option value="Dulces">🍰 Dulces</option>
                    <option value="Accesorios">☕ Accesorios</option>
                    <option value="Otros">📦 Otros</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-outline mb-1">
                    Costo Unitario ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.10"
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className="w-full px-3 py-2.5 bg-background border border-outline-variant rounded-xl focus:ring-1 focus:ring-secondary text-primary font-sans outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-outline mb-1">
                  Descripción
                </label>
                <input
                  type="text"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Descripción corta o procedencia"
                  className="w-full px-3 py-2.5 bg-background border border-outline-variant rounded-xl focus:ring-1 focus:ring-secondary text-primary font-sans outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-outline mb-1">
                    Cantidad Inicial
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={newAmount}
                    onChange={(e) => setNewAmount(e.target.value)}
                    className="w-full px-3 py-2.5 bg-background border border-outline-variant rounded-xl focus:ring-1 focus:ring-secondary text-primary font-sans outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-outline mb-1">
                    Unidad
                  </label>
                  <select
                    value={newUnitType}
                    onChange={(e) => setNewUnitType(e.target.value as any)}
                    className="w-full px-3 py-2.5 bg-background border border-outline-variant rounded-xl focus:ring-1 focus:ring-secondary text-primary font-sans outline-none text-sm"
                  >
                    <option value="kg">kilogramos (kg)</option>
                    <option value="L">litros (L)</option>
                    <option value="units">unidades (units)</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-3 text-[#5c4128] font-bold text-xs uppercase tracking-wider border border-outline-variant rounded-xl hover:bg-surface-container transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-primary text-on-primary font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-primary/95 transition-colors cursor-pointer"
                >
                  Registrar Insumo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

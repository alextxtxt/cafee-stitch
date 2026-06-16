/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Order, Product } from '../types';

interface DashboardViewProps {
  orders: Order[];
  products: Product[];
  totalCustomers: number;
  onNewOrderClick: () => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
}

export default function DashboardView({
  orders,
  products,
  totalCustomers,
  onNewOrderClick,
  updateOrderStatus,
}: React.PropsWithChildren<DashboardViewProps>) {
  const [selectedBar, setSelectedBar] = useState<number | null>(null);

  // Calculate dynamic low stock alerts based on actual product state
  const lowStockCount = products.filter((p) => p.status === 'Low').length;

  // Static sales data for standard visual representation with interactivity
  const chartDays = [
    { day: 'Lun', sales: 1200, height: '40%', opacity: 'opacity-20' },
    { day: 'Mar', sales: 1800, height: '60%', opacity: 'opacity-30' },
    { day: 'Mié', sales: 1350, height: '45%', opacity: 'opacity-20' },
    { day: 'Jue', sales: 2400, height: '80%', opacity: 'opacity-50' },
    { day: 'Vie', sales: 2100, height: '70%', opacity: 'opacity-70' },
    { day: 'Sáb', sales: 2850, height: '95%', opacity: 'opacity-90' },
    { day: 'Dom', sales: 2550, height: '85%', opacity: 'opacity-100' },
  ];

  // Most sold template list
  const mostSold = [
    { name: 'Cappuccino', units: 450, percent: '85%' },
    { name: 'Latte', units: 380, percent: '70%' },
    { name: 'Espresso', units: 310, percent: '55%' },
    { name: 'Cortado', units: 120, percent: '25%' },
  ];

  // Compute total sales from orders
  const baseSales = 12450;
  const currentTotalSales = baseSales + orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="space-y-lg animate-fade-in">
      {/* Dashboard Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-md mb-lg">
        <div>
          <h2 className="font-headline text-headline-xl text-primary mb-xs">Panel de Control</h2>
          <p className="text-on-surface-variant font-sans font-medium text-sm">
            Bienvenido de nuevo, aquí está el resumen del café de hoy.
          </p>
        </div>
        <div className="flex gap-sm">
          <button className="px-md py-sm bg-surface-container-highest text-primary border border-outline-variant rounded-xl flex items-center gap-xs hover:bg-surface-variant transition-colors active:scale-95 cursor-pointer">
            <span className="material-symbols-outlined text-[20px]">calendar_today</span>
            <span className="font-sans font-bold text-xs uppercase tracking-wider">Últimos 7 días</span>
          </button>
          <button
            onClick={onNewOrderClick}
            className="px-md py-sm bg-primary text-on-primary rounded-xl flex items-center gap-xs shadow-md hover:bg-primary-container transition-colors active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">add</span>
            <span className="font-sans font-bold text-xs uppercase tracking-wider">Nuevo Pedido</span>
          </button>
        </div>
      </div>

      {/* KPI Metric Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        {/* Sales Widget */}
        <div className="bg-surface-container-lowest card-shadow rounded-xl p-md border-t-4 border-secondary transition-all hover:scale-[1.02] duration-300">
          <div className="flex justify-between items-start mb-sm">
            <div className="p-sm bg-secondary-container rounded-xl text-on-secondary-container">
              <span className="material-symbols-outlined font-semibold">payments</span>
            </div>
            <span className="text-green-700 bg-green-50 px-sm py-xs rounded-full font-semibold text-xs flex items-center gap-xs">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>
              +5%
            </span>
          </div>
          <p className="text-on-surface-variant font-sans text-xs uppercase tracking-wider font-bold mb-xs">
            Total de Ventas
          </p>
          <h3 className="font-headline text-headline-lg font-bold text-primary">
            ${currentTotalSales.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h3>
        </div>

        {/* Customers Widget */}
        <div className="bg-surface-container-lowest card-shadow rounded-xl p-md border-t-4 border-secondary transition-all hover:scale-[1.02] duration-300">
          <div className="flex justify-between items-start mb-sm">
            <div className="p-sm bg-tertiary-fixed rounded-xl text-on-tertiary-fixed">
              <span className="material-symbols-outlined">group</span>
            </div>
            <span className="text-on-surface-variant text-xs font-semibold">Actualizado</span>
          </div>
          <p className="text-on-surface-variant font-sans text-xs uppercase tracking-wider font-bold mb-xs">
            Clientes Registrados
          </p>
          <h3 className="font-headline text-headline-lg font-bold text-primary">
            {totalCustomers.toLocaleString('es-ES')}
          </h3>
        </div>

        {/* Stock Widget */}
        <div className="bg-surface-container-lowest card-shadow rounded-xl p-md border-t-4 border-secondary transition-all hover:scale-[1.02] duration-300">
          <div className="flex justify-between items-start mb-sm">
            <div className={`p-sm rounded-xl ${lowStockCount > 0 ? 'bg-error-container text-on-error-container' : 'bg-green-100 text-green-800'}`}>
              <span className="material-symbols-outlined">inventory</span>
            </div>
            {lowStockCount > 0 ? (
              <span className="text-error bg-error-container/40 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                Alerta Crítica
              </span>
            ) : (
              <span className="text-green-800 bg-green-100 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                Stock Estable
              </span>
            )}
          </div>
          <p className="text-on-surface-variant font-sans text-xs uppercase tracking-wider font-bold mb-xs">
            Alertas de Stock
          </p>
          <h3 className="font-headline text-headline-lg font-bold text-primary flex items-baseline gap-1">
            {lowStockCount}
            <span className="text-sm font-sans font-medium text-on-text-color text-on-surface-variant ml-1">
              productos bajos
            </span>
          </h3>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter">
        {/* Sales Trend Chart */}
        <div className="lg:col-span-2 bg-surface-container-lowest card-shadow rounded-xl p-md">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h4 className="font-headline text-headline-md font-semibold text-primary">
                Tendencia de Ventas Semanales
              </h4>
              <p className="text-xs text-on-surface-variant">Haz clic en las barras para interactuar</p>
            </div>
            <div className="flex gap-xs">
              <button className="w-8 h-8 rounded-full flex items-center justify-center text-outline hover:bg-surface-container transition-colors">
                <span className="material-symbols-outlined text-[18px]">more_vert</span>
              </button>
            </div>
          </div>

          {/* Chart Placement */}
          <div className="relative h-64 w-full bg-surface-container rounded-xl overflow-hidden flex items-end px-md gap-sm">
            {chartDays.map((item, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedBar(selectedBar === idx ? null : idx)}
                style={{ height: item.height }}
                className={`flex-1 bg-secondary rounded-t-lg transition-all hover:brightness-110 cursor-pointer ${
                  selectedBar === idx ? 'bg-primary scale-y-[1.03] shadow-md' : item.opacity
                }`}
                title={`${item.day}: $${item.sales}`}
              />
            ))}

            {/* Simulated Data Badge */}
            <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none select-none">
              {selectedBar !== null ? (
                <div className="bg-primary text-white font-sans text-sm font-bold px-4 py-2 rounded-xl shadow-lg border border-secondary transition-all transform -translate-y-4">
                  <p className="text-xs text-secondary-fixed/80">{chartDays[selectedBar].day}</p>
                  <p className="text-base text-secondary-fixed font-bold">${chartDays[selectedBar].sales} USD</p>
                </div>
              ) : (
                <span className="text-outline/10 font-headline font-black text-3xl tracking-widest text-center">
                  DATA VISUALIZATION
                </span>
              )}
            </div>
          </div>
          <div className="flex justify-between mt-sm text-outline font-sans text-xs font-bold px-1">
            {chartDays.map((item, idx) => (
              <span
                key={idx}
                className={`cursor-pointer ${selectedBar === idx ? 'text-primary font-black scale-105' : ''}`}
                onClick={() => setSelectedBar(selectedBar === idx ? null : idx)}
              >
                {item.day}
              </span>
            ))}
          </div>
        </div>

        {/* Most Sold Coffee */}
        <div className="bg-surface-container-lowest card-shadow rounded-xl p-md flex flex-col justify-between">
          <div>
            <h4 className="font-headline text-headline-md font-semibold text-primary mb-lg">
              Productos Más Vendidos
            </h4>
            <div className="flex flex-col gap-md">
              {mostSold.map((coffee, i) => (
                <div key={i} className="flex flex-col gap-xs">
                  <div className="flex justify-between font-sans text-sm font-bold text-on-surface">
                    <span>{coffee.name}</span>
                    <span className="text-secondary">{coffee.units} unidades</span>
                  </div>
                  <div className="h-2.5 w-full bg-surface-container rounded-full overflow-hidden border border-outline-variant/10">
                    <div
                      className="h-full bg-secondary rounded-full transition-all duration-1000"
                      style={{ width: coffee.percent }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button className="mt-8 w-full py-3 text-primary font-bold text-xs uppercase tracking-widest border border-primary/20 rounded-xl hover:bg-primary/5 transition-colors cursor-pointer">
            Ver Reporte Detallado
          </button>
        </div>
      </div>

      {/* Recientes Pedidos / Activity Box */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-gutter pt-2">
        <div className="lg:col-span-3 bg-surface-container-lowest card-shadow rounded-xl overflow-hidden flex flex-col justify-between">
          <div>
            <div className="p-md border-b border-surface-container flex justify-between items-center bg-surface-container-low">
              <h4 className="font-headline text-headline-md font-semibold text-primary">Pedidos Recientes</h4>
              <button onClick={onNewOrderClick} className="text-secondary font-bold text-xs uppercase tracking-wider hover:underline cursor-pointer">
                Ver todos / Añadir
              </button>
            </div>
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left">
                <thead className="bg-[#f0f0da]">
                  <tr>
                    <th className="px-md py-sm font-sans font-bold text-[11px] text-primary uppercase">ID</th>
                    <th className="px-md py-sm font-sans font-bold text-[11px] text-primary uppercase">Cliente</th>
                    <th className="px-md py-sm font-sans font-bold text-[11px] text-primary uppercase">Producto / Detalle</th>
                    <th className="px-md py-sm font-sans font-bold text-[11px] text-primary uppercase text-center">Estado</th>
                    <th className="px-md py-sm font-sans font-bold text-[11px] text-primary uppercase text-right">Monto</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container">
                  {orders.slice().reverse().map((order) => (
                    <tr key={order.id} className="hover:bg-surface-container-low transition-all">
                      <td className="px-md py-4 font-sans text-xs font-semibold text-primary">{order.id}</td>
                      <td className="px-md py-4 font-sans text-sm font-bold text-on-surface">{order.clientName}</td>
                      <td className="px-md py-4 font-sans text-xs text-on-surface-variant font-medium">{order.products}</td>
                      <td className="px-md py-4 text-center">
                        <select
                          value={order.status}
                          onChange={(e) => updateOrderStatus(order.id, e.target.value as Order['status'])}
                          className={`text-xs px-2.5 py-1.5 rounded-full font-bold uppercase tracking-wider border-0 focus:ring-1 focus:ring-primary cursor-pointer ${
                            order.status === 'Completado'
                              ? 'bg-green-100 text-green-800'
                              : order.status === 'Preparando'
                              ? 'bg-secondary-container text-on-secondary-container'
                              : 'bg-surface-container-highest text-outline'
                          }`}
                        >
                          <option value="Completado">✓ Completado</option>
                          <option value="Preparando">☕ Preparando</option>
                          <option value="Pendiente">⏳ Pendiente</option>
                        </select>
                      </td>
                      <td className="px-md py-4 font-sans text-sm font-black text-right text-primary">
                        ${order.total.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="p-4 bg-surface-container-low/50 border-t border-surface-container text-right">
            <p className="text-xs text-on-surface-variant font-semibold">
              Mostrando {orders.length} pedidos activos de la sesión
            </p>
          </div>
        </div>

        {/* Brand / Ad Promotion Card */}
        <div className="relative bg-primary-container rounded-xl overflow-hidden p-md text-on-primary flex flex-col justify-end min-h-[340px] shadow-sm transform transition-all hover:scale-[1.01]">
          <img
            alt="Coffee Beans"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXC20_PKBznk-KFUTYZsPq8x6jW-Xg_EyKltb9xJwmQ2Ob8N9GnTsTxxWT7mT4AWx31-iaNKyC3-wpDZXjzscw_0zu2YB0x_LTU3r0xdGfMTYhBCNyH4Pe5B0dy0tMzy-8eMw_uCXo2w9K1sXFQcYiZpiQJwY_SbRHrfv4odwrFzWKJGO3Di_28M7iJTQZkML30FOye-QsnIT_A2j-sJTrcBRPvT_6_TDfIm0vX0DExDu0pk-pGj2m9daMZ0TqMa679qUJjXUuEq21"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/50 to-transparent pointer-none" />
          <div className="relative z-10 space-y-3">
            <span className="bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider inline-block">
              Pro Tip
            </span>
            <h5 className="font-headline text-headline-md font-bold text-white">Optimiza tu Stock</h5>
            <p className="font-sans text-xs text-[#ddc5be] leading-relaxed">
              El consumo de leche entera ha subido un 15% los fines de semana. Ajusta tus pedidos automáticos para evitar desabasto.
            </p>
            <button className="w-full py-2.5 bg-secondary text-white rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-secondary/95 transition-all shadow-md active:scale-95 cursor-pointer">
              Explorar Insights
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

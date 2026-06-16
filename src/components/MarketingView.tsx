/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AdCampaign } from '../types';

interface MarketingViewProps {
  campaigns: AdCampaign[];
  addCampaign: (campaign: Omit<AdCampaign, 'id'>) => void;
  toggleCampaignActive: (id: string) => void;
}

export default function MarketingView({ campaigns, addCampaign, toggleCampaignActive }: MarketingViewProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPlatform, setNewPlatform] = useState<AdCampaign['platform']>('Instagram');
  const [newBudget, setNewBudget] = useState('150.00');
  const [newEndDate, setNewEndDate] = useState('15 Nov');

  // Compute stats based on lists
  const activeCampaigns = campaigns.filter(c => c.active);
  const activeCampaignName = activeCampaigns.length > 0 ? activeCampaigns[activeCampaigns.length - 1].name : 'Ninguna';
  const totalBudget = campaigns.reduce((sum, c) => sum + (c.active ? c.budget : 0), 1250);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return alert('Por favor ingresa un nombre para la campaña');

    addCampaign({
      name: newName,
      platform: newPlatform,
      budget: parseFloat(newBudget) || 100,
      active: true,
      endDate: `Hasta: ${newEndDate}`,
      avatarIds: ['0', '1'],
    });

    setNewName('');
    setNewBudget('150.00');
    setNewEndDate('15 Nov');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-lg animate-fade-in">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-md mb-lg">
        <div>
          <h2 className="font-headline text-headline-xl text-primary mb-xs">Gestor de Publicidad</h2>
          <p className="text-on-surface-variant font-sans text-sm max-w-2xl">
            Administra tus campañas de marketing, promociones de temporada y anuncios en redes sociales desde un solo lugar.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-xs bg-primary text-on-primary px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider hover:opacity-90 active:scale-95 transition-all card-shadow cursor-pointer"
        >
          <span className="material-symbols-outlined font-bold">add_circle</span>
          Nueva Campaña
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
        <div className="bg-surface-container-lowest p-md rounded-xl card-shadow border-t-4 border-secondary hover:-translate-y-0.5 transition-all duration-300">
          <p className="text-on-surface-variant font-sans text-xs uppercase tracking-wider font-bold mb-xs">Campaña Activa</p>
          <div className="flex items-end gap-sm">
            <p className="text-xl font-headline font-bold text-primary truncate max-w-full">{activeCampaignName}</p>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-md rounded-xl card-shadow border-t-4 border-secondary hover:-translate-y-0.5 transition-all duration-300">
          <p className="text-on-surface-variant font-sans text-xs uppercase tracking-wider font-bold mb-xs">Presupuesto Total</p>
          <div className="flex items-end justify-between">
            <p className="text-headline-md font-headline font-bold text-primary">
              ${totalBudget.toLocaleString('es-ES', { minimumFractionDigits: 2 })}
            </p>
            <span className="text-secondary font-sans text-xs font-bold mb-1">+12% vs mes anterior</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-md rounded-xl card-shadow border-t-4 border-secondary hover:-translate-y-0.5 transition-all duration-300">
          <p className="text-on-surface-variant font-sans text-xs uppercase tracking-wider font-bold mb-xs">Engagement Promedio</p>
          <div className="flex items-end justify-between">
            <p className="text-headline-md font-headline font-bold text-primary">4.8%</p>
            <span className="text-on-secondary-container bg-secondary-container px-2.5 py-1 rounded-lg text-[10px] font-black uppercase mb-1">
              ALTO
            </span>
          </div>
        </div>
      </div>

      {/* Campaign List */}
      <div className="flex flex-col gap-md">
        <div className="flex items-center justify-between px-1">
          <h3 className="font-headline text-headline-md font-bold text-primary">Campañas Recientes</h3>
          <div className="flex items-center gap-xs text-outline cursor-pointer hover:text-primary transition-colors text-xs font-bold uppercase tracking-wider">
            <span className="material-symbols-outlined text-sm font-bold">filter_list</span>
            <span>Filtrar</span>
          </div>
        </div>

        {campaigns.map((camp) => (
          <div
            key={camp.id}
            className={`p-md rounded-xl card-shadow flex flex-col md:flex-row md:items-center justify-between gap-md transition-all border border-outline-variant/10 ${
              camp.active ? 'bg-surface-container-lowest' : 'bg-surface-container-low/75 opacity-75'
            }`}
          >
            <div className="flex items-center gap-md">
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                camp.active ? 'bg-secondary-container text-on-secondary-container' : 'bg-surface-variant text-outline'
              }`}>
                {camp.platform === 'Instagram' ? (
                  <span className="material-symbols-outlined text-2xl font-bold">photo_camera</span>
                ) : camp.platform === 'Email' ? (
                  <span className="material-symbols-outlined text-2xl">mail</span>
                ) : (
                  <span className="material-symbols-outlined text-2xl">ads_click</span>
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h4 className="font-headline font-bold text-base text-primary">{camp.name}</h4>
                  <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider ${
                    camp.active ? 'bg-green-100 text-green-800' : 'bg-surface-container-highest text-outline'
                  }`}>
                    {camp.active ? 'Active' : 'Paused'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-on-surface-variant font-sans text-xs font-medium">
                  <span className="flex items-center gap-xs">
                    <span className="material-symbols-outlined text-base">share</span> {camp.platform}
                  </span>
                  <span className="flex items-center gap-xs">
                    <span className="material-symbols-outlined text-base">payments</span> ${camp.budget.toFixed(2)}
                  </span>
                  <span className="flex items-center gap-xs">
                    <span className="material-symbols-outlined text-base">event</span> {camp.endDate}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between md:justify-end gap-md">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-secondary-fixed-dim border-2 border-white flex items-center justify-center font-bold text-[10px] text-on-secondary-fixed overflow-hidden">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZ8_gL1QHexOJfIK_klq0bpoX3ZzmppkYwcVmQu_JhiI4OE5ykTROQZaCKuAktI5GyWWJNKKfhAADL-5oyjEQu8MS9xtrF01wu3v7PxJ_bC7QRFJi4tfee-_jS1gXJUAVkTeT46eRJnJQcgi9-9UiXTxrnKs6fxlKc-meB25fSkTsYf9yAuQeBsR1cnbRXM4JPAAyOynl24g5AvRp4aq6OeCIaxL6Kcct5eeNqdxbxE2YWOE16w-_NImXpLZ7mYI9IQRsMCnURY-dH"
                    className="w-full h-full object-cover shadow-sm"
                    alt="Barista"
                  />
                </div>
                <div className="w-8 h-8 rounded-full bg-primary-fixed border-2 border-white flex items-center justify-center font-bold text-[10px] text-on-primary-fixed overflow-hidden">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdTG137WwOHX2mOEOb_SnfNF9PN2S3GXFO-Y6_y8yE58Q7mM5dLnmahOYM65H1PhwNzgE8wHlHPlx9JzeZ5_4ona2fzYrpqyqO7EkLFl1TGQvGpihPuG0P7OXkruKGq4cnRxEYcmFOvNPd6kv2cShQ0SZpeCfSCADRyAgom3IwIg9VYiiRNPznd54MkN_WOWXH57VKRMtc_VzvyH4-nyfTDYxNyYuhbMuvQbg6FGlqdMGoETC1LOJdiEK_90dd6-Rrsp9Wekn0LmmF"
                    className="w-full h-full object-cover shadow-sm"
                    alt="Customer"
                  />
                </div>
                <div className="w-8 h-8 rounded-full bg-outline-variant flex items-center justify-center text-[9px] text-white font-bold border-2 border-white">
                  +42
                </div>
              </div>

              <button
                onClick={() => toggleCampaignActive(camp.id)}
                className={`px-5 py-2 rounded-lg font-bold text-xs uppercase tracking-wide transition-colors cursor-pointer ${
                  camp.active
                    ? 'bg-surface-container-high text-primary hover:bg-secondary-container'
                    : 'bg-primary text-on-primary hover:opacity-95'
                }`}
              >
                {camp.active ? 'Editar / Pausar' : 'Reanudar'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Reach Growth Chart representation */}
      <div className="bg-surface-container-low p-4 md:p-6 rounded-xl card-shadow border border-outline-variant/35 mt-xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-md gap-2">
          <div>
            <h3 className="font-headline text-headline-md font-bold text-primary">Crecimiento de Alcance</h3>
            <p className="text-on-surface-variant font-sans text-xs">Rendimiento acumulado de tus últimas campañas digitales.</p>
          </div>
          <select className="bg-surface-container-lowest border border-outline-variant/50 rounded-lg font-bold text-xs text-primary px-3 py-1.5 focus:ring-1 focus:ring-secondary transition-all cursor-pointer">
            <option>Últimos 30 días</option>
            <option>Últimos 90 días</option>
          </select>
        </div>

        <div className="h-64 w-full bg-surface-container-lowest rounded-lg relative overflow-hidden flex items-end px-md pb-md gap-sm">
          {/* Decorative grid overlay */}
          <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none opacity-20">
            <div className="border-b border-outline w-full" />
            <div className="border-b border-outline w-full" />
            <div className="border-b border-outline w-full" />
            <div className="border-b border-outline w-full" />
          </div>

          {/* Simple organic CSS graph heights */}
          <div className="flex-1 bg-secondary opacity-20 rounded-t-lg transition-all hover:opacity-40" style={{ height: '40%' }} />
          <div className="flex-1 bg-secondary opacity-30 rounded-t-lg transition-all hover:opacity-50" style={{ height: '55%' }} />
          <div className="flex-1 bg-secondary opacity-25 rounded-t-lg transition-all hover:opacity-45" style={{ height: '45%' }} />
          <div className="flex-1 bg-secondary opacity-40 rounded-t-lg transition-all hover:opacity-60" style={{ height: '70%' }} />
          <div className="flex-1 bg-secondary opacity-60 rounded-t-lg transition-all hover:opacity-80" style={{ height: '85%' }} />
          <div className="flex-1 bg-secondary opacity-80 rounded-t-lg transition-all hover:opacity-100" style={{ height: '95%' }} />
          <div className="flex-1 bg-primary rounded-t-lg transition-all hover:bg-secondary" style={{ height: '100%' }} />
        </div>
      </div>

      {/* Add Campaign Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs animate-fade-in">
          <div className="bg-surface-container-lowest max-w-md w-full rounded-2xl shadow-xl overflow-hidden border border-outline-variant/30">
            <div className="p-6 bg-primary text-on-primary flex justify-between items-center">
              <h3 className="font-headline font-bold text-lg text-white">Nueva Campaña de Marketing</h3>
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
                  Nombre de Campaña
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Por ej. Promo Invierno"
                  className="w-full px-3 py-2.5 bg-background border border-outline-variant rounded-xl focus:ring-1 focus:ring-secondary text-primary font-sans outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-outline mb-1">
                    Plataforma
                  </label>
                  <select
                    value={newPlatform}
                    onChange={(e) => setNewPlatform(e.target.value as any)}
                    className="w-full px-3 py-2.5 bg-background border border-outline-variant rounded-xl focus:ring-1 focus:ring-secondary text-primary font-sans outline-none text-sm cursor-pointer"
                  >
                    <option value="Instagram">📸 Instagram</option>
                    <option value="Email">📧 Correo / Newsletter</option>
                    <option value="Facebook">👥 Facebook</option>
                    <option value="Google">🔍 Google Search</option>
                    <option value="TikTok">🎵 TikTok</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-bold text-outline mb-1">
                    Presupuesto ($)
                  </label>
                  <input
                    type="number"
                    min="10"
                    required
                    value={newBudget}
                    onChange={(e) => setNewBudget(e.target.value)}
                    className="w-full px-3 py-2.5 bg-background border border-outline-variant rounded-xl focus:ring-1 focus:ring-secondary text-primary font-sans outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-outline mb-1">
                  Fecha Término / Recurrencia
                </label>
                <input
                  type="text"
                  required
                  value={newEndDate}
                  onChange={(e) => setNewEndDate(e.target.value)}
                  placeholder="Por ej. 30 Nov o Recurrente"
                  className="w-full px-3 py-2.5 bg-background border border-outline-variant rounded-xl focus:ring-1 focus:ring-secondary text-primary font-sans outline-none"
                />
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
                  Lanzar Campaña
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

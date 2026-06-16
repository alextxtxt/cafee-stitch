/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import BottomNav from './components/BottomNav';
import DashboardView from './components/DashboardView';
import CRMView from './components/CRMView';
import InventoryView from './components/InventoryView';
import MarketingView from './components/MarketingView';
import ProfileView from './components/ProfileView';

import { Order, UserCRM, Product, AdCampaign, ProfileInfo } from './types';

export default function App() {
  const [currentTab, setTab] = useState<string>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Orders State
  const [orders, setOrders] = useState<Order[]>([
    {
      id: '#9830',
      clientName: 'Elena Gómez',
      products: '1x Latte Vainilla',
      status: 'Pendiente',
      total: 5.50,
      date: '2026-06-16',
    },
    {
      id: '#9831',
      clientName: 'Carlos Ruiz',
      products: '1x Espresso Doble',
      status: 'Preparando',
      total: 4.00,
      date: '2026-06-16',
    },
    {
      id: '#9832',
      clientName: 'Ana Martínez',
      products: '2x Cappuccino, 1x Muffin',
      status: 'Completado',
      total: 18.50,
      date: '2026-06-16',
    },
  ]);

  // CRM Users State
  const [crmUsers, setCrmUsers] = useState<UserCRM[]>([
    {
      id: '1',
      name: 'Carlos Gomez',
      email: 'carlos.g@premiumroasters.com',
      role: 'Barista',
      registrationDate: 'Oct 12, 2023',
    },
    {
      id: '2',
      name: 'Ana Ruiz',
      email: 'ana.ruiz@admin.com',
      role: 'Admin',
      registrationDate: 'Ene 05, 2023',
    },
    {
      id: '3',
      name: 'Luis Paez',
      email: 'lpaez@vip.coffee',
      role: 'VIP',
      registrationDate: 'Mar 18, 2024',
    },
  ]);

  // Products state to control stock dynamically
  const [products, setProducts] = useState<Product[]>([
    {
      id: 'prod-1',
      name: 'Café en grano (Ethiopian)',
      category: 'Grano',
      description: 'Tueste Medio - Origen Único',
      stock: '50kg',
      priceUnit: 24.0,
      status: 'High',
    },
    {
      id: 'prod-2',
      name: 'Leche Entera',
      category: 'Lácteos',
      description: 'Presentación 1L - Fresca',
      stock: '5L',
      priceUnit: 1.8,
      status: 'Low',
    },
    {
      id: 'prod-3',
      name: 'Repostería (Croissants)',
      category: 'Dulces',
      description: 'Mantequilla - Horneado Diario',
      stock: '12 units',
      priceUnit: 0.95,
      status: 'Medium',
    },
  ]);

  // Marketing campaigns state
  const [campaigns, setCampaigns] = useState<AdCampaign[]>([
    {
      id: 'camp-1',
      name: 'Descuento Mañanero',
      platform: 'Instagram',
      budget: 200.0,
      active: true,
      endDate: 'Hasta: 30 Oct',
      avatarIds: ['0', '1'],
    },
    {
      id: 'camp-2',
      name: 'Newsletter Semanal',
      platform: 'Email',
      budget: 50.0,
      active: true,
      endDate: 'Recurrente',
      avatarIds: ['1'],
    },
    {
      id: 'camp-3',
      name: 'Promo Fin de Semana',
      platform: 'Facebook',
      budget: 120.0,
      active: false,
      endDate: 'Pausada: 12 Oct',
      avatarIds: ['0'],
    },
  ]);

  // Profile data state (synced cleanly)
  const [profile, setProfile] = useState<ProfileInfo>({
    name: 'Alex Coffee',
    role: 'Barista Manager',
    bio: 'Supervisando la excelencia del tueste y la calidad del grano en Premium Roasters Inc. desde 2018.',
    email: 'alex@coffeemanagement.com',
    phone: '+34 612 345 678',
    location: 'Madrid Roastery, Calle del Grano 12',
    notificationsEnabled: true,
    language: 'es',
  });

  // Action handers
  const handleAddOrder = () => {
    // Generate order quickly
    const clientName = prompt('Nombre del cliente para el pedido:');
    if (!clientName) return;
    const productsDetails = prompt('Detalles del pedido (Ej. 1x Cappuccino, 1x Croissant):');
    if (!productsDetails) return;
    const priceStr = prompt('Precio total del pedido ($):');
    const totalVal = parseFloat(priceStr || '5.50') || 5.50;

    const newOrder: Order = {
      id: `#98${Math.floor(Math.random() * 90) + 10}`,
      clientName,
      products: productsDetails,
      status: 'Preparando',
      total: totalVal,
      date: new Date().toISOString().substring(0, 10),
    };

    setOrders((prev) => [...prev, newOrder]);
  };

  const handleUpdateOrderStatus = (id: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
  };

  const handleAddCRMUser = (newUser: Omit<UserCRM, 'id' | 'registrationDate'>) => {
    const freshUser: UserCRM = {
      ...newUser,
      id: `user-${Date.now()}`,
      registrationDate: new Date().toLocaleString('es-ES', { month: 'short', day: 'numeric', year: 'numeric' }),
    };
    setCrmUsers((prev) => [...prev, freshUser]);
  };

  const handleDeleteCRMUser = (id: string) => {
    if (confirm('¿Estás seguro de que deseas eliminar este miembro?')) {
      setCrmUsers((prev) => prev.filter((u) => u.id !== id));
    }
  };

  const handleAddProduct = (newProduct: Omit<Product, 'id' | 'status'>) => {
    // Determine high / low stock
    let status: Product['status'] = 'Medium';
    const amountMatch = newProduct.stock.match(/^([\d.]+)/);
    if (amountMatch) {
      const amountVal = parseFloat(amountMatch[1]);
      if (amountVal <= 8) status = 'Low';
      else if (amountVal >= 30) status = 'High';
    }

    const freshProduct: Product = {
      ...newProduct,
      id: `prod-${Date.now()}`,
      status,
    };
    setProducts((prev) => [...prev, freshProduct]);
  };

  const handleUpdateProductStock = (id: string, newStock: string, status: Product['status']) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, stock: newStock, status } : p))
    );
  };

  const handleAddCampaign = (newCamp: Omit<AdCampaign, 'id'>) => {
    const freshCamp: AdCampaign = {
      ...newCamp,
      id: `camp-${Date.now()}`,
    };
    setCampaigns((prev) => [...prev, freshCamp]);
  };

  const handleToggleCampaignActive = (id: string) => {
    setCampaigns((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const nextActive = !c.active;
          return {
            ...c,
            active: nextActive,
            endDate: nextActive ? 'Hasta: Nexo Trimestre' : `Pausada: Hoy`,
          };
        }
        return c;
      })
    );
  };

  return (
    <div className="min-h-screen text-on-surface bg-background">
      {/* Top Header App Bar */}
      <header className="w-full top-0 sticky shadow-xs bg-surface dark:bg-surface-dim flex justify-between items-center px-margin-mobile md:px-margin-desktop py-4 z-40 border-b border-outline-variant/20">
        <div className="flex items-center gap-sm">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-primary cursor-pointer p-1 active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-2xl font-bold">menu</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary text-2xl hidden md:inline-block">coffee</span>
            <h1 className="font-headline text-lg md:text-xl font-extrabold text-primary select-none">
              Coffee Management System
            </h1>
          </div>
        </div>

        {/* Profile Avatar Trigger Header */}
        <div className="flex items-center gap-3">
          <div className="hidden md:flex gap-4 px-3 text-xs uppercase tracking-widest font-black text-on-surface-variant">
            <button onClick={() => setTab('dashboard')} className="hover:text-primary transition-colors cursor-pointer">
              Dashboard
            </button>
            <button onClick={() => setTab('inventory')} className="hover:text-primary transition-colors cursor-pointer">
              Insumos
            </button>
            <button onClick={() => setTab('profile')} className="hover:text-primary transition-colors cursor-pointer font-bold border-b-2 border-secondary pb-0.5">
               {profile.name}
            </button>
          </div>
          <div
            onClick={() => setTab('profile')}
            className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center cursor-pointer active:scale-95 duration-150 overflow-hidden border-2 border-primary-container shadow-xs"
            title="Ir al Perfil"
          >
            <img
              alt="User Profile"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuyUIPaMZn8Sq6KspBnBb5JC-AKQ_l1LBM0BtMYYbX0KVpfG9Xv1QBqBK7d6pb9zWvTu4NFMiNNNEeC-onEQp2drriWLe-fZiJvAloiaP1_w4WvGIf3rVTspXP92Y6hWPxe51NvN3W4NbKmlM4Eo6rzizRFkIuDOsOSp9o_5t2yCGcxNPSOye4klc8JszuhrD8ykf52Z-DO-T53Di2IsuF9eCuAtwbSCQ6ENj9s9oG26EedTN0H7ZceU6RYwJKLefzWdKiBULbQPIy"
            />
          </div>
        </div>
      </header>

      {/* Main Content Layout Wrapper */}
      <div className="flex min-h-[calc(100vh-73px)]">
        {/* Sidebar layout for desktop */}
        <Sidebar currentTab={currentTab} setTab={setTab} baristasCount={crmUsers.length} />

        {/* Mobile menu dropdrawer */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
            <div
              className="bg-primary text-secondary-fixed w-[260px] h-full p-6 space-y-6 flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-headline font-black text-lg text-secondary-fixed">Módulos Coffee</h3>
                  <button onClick={() => setIsMobileMenuOpen(false)} className="text-secondary-fixed">
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>
                <nav className="flex flex-col gap-3">
                  <button
                    onClick={() => {
                      setTab('dashboard');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 p-3 rounded-xl font-bold uppercase text-xs tracking-wider ${
                      currentTab === 'dashboard' ? 'bg-secondary-container text-on-secondary-container' : 'text-secondary-fixed'
                    }`}
                  >
                    <span className="material-symbols-outlined">dashboard</span> Panel
                  </button>
                  <button
                    onClick={() => {
                      setTab('crm');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 p-3 rounded-xl font-bold uppercase text-xs tracking-wider ${
                      currentTab === 'crm' ? 'bg-secondary-container text-on-secondary-container' : 'text-secondary-fixed'
                    }`}
                  >
                    <span className="material-symbols-outlined">group</span> CRM Clientes
                  </button>
                  <button
                    onClick={() => {
                      setTab('inventory');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 p-3 rounded-xl font-bold uppercase text-xs tracking-wider ${
                      currentTab === 'inventory' ? 'bg-secondary-container text-on-secondary-container' : 'text-secondary-fixed'
                    }`}
                  >
                    <span className="material-symbols-outlined">inventory</span> Inventario
                  </button>
                  <button
                    onClick={() => {
                      setTab('marketing');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 p-3 rounded-xl font-bold uppercase text-xs tracking-wider ${
                      currentTab === 'marketing' ? 'bg-secondary-container text-on-secondary-container' : 'text-secondary-fixed'
                    }`}
                  >
                    <span className="material-symbols-outlined">campaign</span> Publicidad
                  </button>
                  <button
                    onClick={() => {
                      setTab('profile');
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 p-3 rounded-xl font-bold uppercase text-xs tracking-wider ${
                      currentTab === 'profile' ? 'bg-secondary-container text-on-secondary-container' : 'text-secondary-fixed'
                    }`}
                  >
                    <span className="material-symbols-outlined">person</span> Mi Perfil
                  </button>
                </nav>
              </div>

              <div className="border-t border-on-primary-fixed-variant pt-4">
                <p className="text-xs text-[#ddc0b8] font-bold">{profile.name}</p>
                <p className="text-[10px] text-outline-variant uppercase">{profile.role}</p>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Display of Current Active Tab */}
        <main className="flex-1 md:ml-[280px] px-margin-mobile md:px-margin-desktop py-lg pb-32">
          {currentTab === 'dashboard' && (
            <DashboardView
              orders={orders}
              products={products}
              totalCustomers={1240 + crmUsers.filter(u => u.role === 'VIP').length}
              onNewOrderClick={handleAddOrder}
              updateOrderStatus={handleUpdateOrderStatus}
            />
          )}

          {currentTab === 'crm' && (
            <CRMView users={crmUsers} addUser={handleAddCRMUser} deleteUser={handleDeleteCRMUser} />
          )}

          {currentTab === 'inventory' && (
            <InventoryView
              products={products}
              addProduct={handleAddProduct}
              updateProductStock={handleUpdateProductStock}
            />
          )}

          {currentTab === 'marketing' && (
            <MarketingView
              campaigns={campaigns}
              addCampaign={handleAddCampaign}
              toggleCampaignActive={handleToggleCampaignActive}
            />
          )}

          {currentTab === 'profile' && <ProfileView profile={profile} onUpdateProfile={setProfile} />}
        </main>
      </div>

      {/* Floating Action Button for Mobile Contextual order placement */}
      {currentTab === 'dashboard' && (
        <button
          onClick={handleAddOrder}
          className="fixed right-6 bottom-24 w-14 h-14 bg-primary text-on-primary rounded-full shadow-2xl flex items-center justify-center md:hidden z-40 active:scale-90 transition-transform cursor-pointer"
        >
          <span className="material-symbols-outlined text-[32px] font-bold">add</span>
        </button>
      )}

      {/* Persistent Bottom Nav for Mobile view controllers */}
      <BottomNav currentTab={currentTab} setTab={setTab} />
    </div>
  );
}

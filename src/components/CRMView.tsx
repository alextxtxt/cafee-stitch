/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { UserCRM } from '../types';

interface CRMViewProps {
  users: UserCRM[];
  addUser: (user: Omit<UserCRM, 'id' | 'registrationDate'>) => void;
  deleteUser: (id: string) => void;
}

export default function CRMView({ users, addUser, deleteUser }: CRMViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // New form fields state
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState<'Barista' | 'Admin' | 'VIP'>('Barista');

  // Filter users based on search term
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newEmail) return alert('Por favor complete todos los campos');
    addUser({
      name: newName,
      email: newEmail,
      role: newRole,
    });
    // Reset form
    setNewName('');
    setNewEmail('');
    setNewRole('Barista');
    setShowAddModal(false);
  };

  // Get dynamic statistic values based on current list
  const totalUsers = 1284 + (users.length - 3); // offsets from baseline
  const baristasCount = 42 + users.filter((u) => u.role === 'Barista').length - 1;
  const vipsCount = 156 + users.filter((u) => u.role === 'VIP').length - 1;

  return (
    <div className="space-y-lg animate-fade-in">
      {/* CRM Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
        <div>
          <h2 className="font-headline text-headline-xl text-primary mb-xs">CRM de Usuarios</h2>
          <p className="text-on-surface-variant font-sans text-sm">
            Administra los roles, accesos y clasificaciones de clientes y baristas de Premium Roasters.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-xs bg-primary text-on-primary px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider hover:opacity-90 active:scale-95 transition-all outline-none cursor-pointer"
        >
          <span className="material-symbols-outlined">person_add</span>
          Agregar Usuario
        </button>
      </div>

      {/* Hero Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-gutter">
        <div className="bg-surface-container-lowest p-md rounded-xl card-shadow border-t-4 border-secondary hover:-translate-y-1 transition-all duration-300">
          <p className="font-sans text-xs text-outline uppercase tracking-wider font-bold">Total Usuarios</p>
          <div className="flex items-end justify-between mt-xs">
            <h3 className="font-headline text-headline-lg font-bold text-primary">{totalUsers}</h3>
            <span className="text-on-secondary-container bg-secondary-container px-2.5 py-1 rounded-full text-[10px] font-black">
              +12%
            </span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-md rounded-xl card-shadow border-t-4 border-secondary hover:-translate-y-1 transition-all duration-300">
          <p className="font-sans text-xs text-outline uppercase tracking-wider font-bold">Baristas Activos</p>
          <div className="flex items-end justify-between mt-xs">
            <h3 className="font-headline text-headline-lg font-bold text-primary">{baristasCount}</h3>
            <span className="text-on-secondary-container bg-secondary-container px-2.5 py-1 rounded-full text-[10px] font-black">
              Estable
            </span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-md rounded-xl card-shadow border-t-4 border-secondary hover:-translate-y-1 transition-all duration-300">
          <p className="font-sans text-xs text-outline uppercase tracking-wider font-bold">Clientes VIP</p>
          <div className="flex items-end justify-between mt-xs">
            <h3 className="font-headline text-headline-lg font-bold text-primary">{vipsCount}</h3>
            <span className="text-on-secondary-container bg-secondary-container px-2.5 py-1 rounded-full text-[10px] font-black">
              +5%
            </span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-md rounded-xl card-shadow border-t-4 border-secondary hover:-translate-y-1 transition-all duration-300">
          <p className="font-sans text-xs text-outline uppercase tracking-wider font-bold">Nuevos (Mes)</p>
          <div className="flex items-end justify-between mt-xs">
            <h3 className="font-headline text-headline-lg font-bold text-primary">89</h3>
            <span className="text-on-secondary-container bg-secondary-container px-2.5 py-1 rounded-full text-[10px] font-black">
              +22%
            </span>
          </div>
        </div>
      </section>

      {/* Main Table / Grid */}
      <section className="bg-surface-container-lowest rounded-xl card-shadow overflow-hidden border border-outline-variant/10">
        <div className="p-md bg-surface-container-low flex flex-col md:flex-row justify-between items-start md:items-center gap-md">
          {/* Custom Search Box */}
          <div className="relative w-full md:w-80">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">
              search
            </span>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por nombre, email o rol..."
              className="w-full pl-10 pr-4 py-3 bg-white border border-outline-variant rounded-xl focus:outline-none focus:ring-1 focus:ring-secondary transition-all text-sm font-sans"
            />
          </div>
          <div className="flex items-center gap-xs w-full md:w-auto justify-end">
            <button className="p-2.5 text-primary hover:bg-surface-container transition-colors rounded-lg">
              <span className="material-symbols-outlined">filter_list</span>
            </button>
            <button className="p-2.5 text-primary hover:bg-surface-container transition-colors rounded-lg">
              <span className="material-symbols-outlined">download</span>
            </button>
          </div>
        </div>

        {/* Desktop View */}
        <div className="hidden md:block overflow-x-auto custom-scrollbar">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white border-b border-surface-container-highest">
                <th className="px-md py-4 font-headline text-xs text-primary uppercase tracking-wider">Nombre</th>
                <th className="px-md py-4 font-headline text-xs text-primary uppercase tracking-wider">Email</th>
                <th className="px-md py-4 font-headline text-xs text-primary uppercase tracking-wider">Rol</th>
                <th className="px-md py-4 font-headline text-xs text-primary uppercase tracking-wider">Registro</th>
                <th className="px-md py-4 font-headline text-xs text-primary uppercase tracking-wider text-right">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-low">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-on-surface-variant font-medium">
                    No se encontraron usuarios que coincidan con la búsqueda.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => {
                  const initials = user.name
                    .split(' ')
                    .map((item) => item[0])
                    .join('')
                    .substring(0, 2)
                    .toUpperCase();

                  return (
                    <tr key={user.id} className="hover:bg-surface-container-low transition-colors group">
                      <td className="px-md py-4 flex items-center gap-sm">
                        <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed font-black text-sm shadow-sm">
                          {initials}
                        </div>
                        <span className="font-sans font-bold text-primary text-sm">{user.name}</span>
                      </td>
                      <td className="px-md py-4 font-sans text-sm text-on-surface-variant">{user.email}</td>
                      <td className="px-md py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide inline-block ${
                            user.role === 'Admin'
                              ? 'bg-secondary text-white'
                              : user.role === 'Barista'
                              ? 'bg-primary-container text-on-primary-container'
                              : 'bg-secondary-container text-on-secondary-container'
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="px-md py-4 font-sans text-xs text-outline font-semibold">
                        {user.registrationDate}
                      </td>
                      <td className="px-md py-4 text-right space-x-1 opacity-80 group-hover:opacity-100 transition-all">
                        <button
                          onClick={() => {
                            setNewName(user.name);
                            setNewEmail(user.email);
                            setNewRole(user.role);
                            setShowAddModal(true);
                          }}
                          className="p-1.5 text-secondary hover:bg-secondary-container rounded-lg transition-all cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]">edit</span>
                        </button>
                        <button
                          onClick={() => deleteUser(user.id)}
                          className="p-1.5 text-error hover:bg-error-container rounded-lg transition-all cursor-pointer"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile View */}
        <div className="md:hidden divide-y divide-surface-container-low">
          {filteredUsers.length === 0 ? (
            <div className="text-center py-8 text-on-surface-variant font-medium">
              No se encontraron usuarios.
            </div>
          ) : (
            filteredUsers.map((user) => {
              const initials = user.name
                .split(' ')
                .map((item) => item[0])
                .join('')
                .substring(0, 2)
                .toUpperCase();

              return (
                <div key={user.id} className="p-md space-y-sm bg-white hover:bg-surface-container-low transition-colors">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-sm">
                      <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed font-black text-sm">
                        {initials}
                      </div>
                      <div>
                        <p className="font-sans font-bold text-primary text-sm">{user.name}</p>
                        <p className="text-xs text-on-surface-variant">{user.email}</p>
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        user.role === 'Admin'
                          ? 'bg-secondary text-white'
                          : user.role === 'Barista'
                          ? 'bg-primary-container text-on-primary-container'
                          : 'bg-secondary-container text-on-secondary-container'
                      }`}
                    >
                      {user.role}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-outline pt-1 text-xs">
                    <span className="font-semibold">Registrado: {user.registrationDate}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setNewName(user.name);
                          setNewEmail(user.email);
                          setNewRole(user.role);
                          setShowAddModal(true);
                        }}
                        className="p-1 text-secondary hover:text-primary transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-base">edit</span>
                      </button>
                      <button
                        onClick={() => deleteUser(user.id)}
                        className="p-1 text-error hover:text-red-700 transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-base">delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Dynamic Pagination Table footer */}
        <div className="p-md bg-white flex justify-between items-center border-t border-surface-container-low">
          <p className="font-sans text-xs font-semibold text-outline">
            Mostrando {filteredUsers.length} de {totalUsers} usuarios registrados
          </p>
          <div className="flex gap-xs">
            <button className="p-1.5 border border-outline-variant rounded hover:bg-surface-container-low transition-all cursor-pointer">
              <span className="material-symbols-outlined text-sm">chevron_left</span>
            </button>
            <button className="w-8 h-8 flex items-center justify-center bg-primary text-on-primary rounded font-bold text-xs">
              1
            </button>
            <button className="w-8 h-8 flex items-center justify-center hover:bg-surface-container-low rounded font-bold text-xs text-primary cursor-pointer">
              2
            </button>
            <button className="p-1.5 border border-outline-variant rounded hover:bg-surface-container-low transition-all cursor-pointer">
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        </div>
      </section>

      {/* Decorative Brand Illustration */}
      <section className="opacity-40">
        <div className="h-44 w-full rounded-2xl overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
          <img
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIGOXurBX3jlmr746wX_p6ADKsAC3VFJYyxnK7RvsGK7ltAqZXr0JZX_WeXMDpsuf896ZyAqA0witJ_ZdiKSxY7UoSu3r684XQvFySQO8xPX2Bx1z1vEMwdh43Zc37AnsSqLjfLMg7FeA0mcOIFLG4paRCP4NHuLRIDyV9Kf9RLaN4i-RD18k3RaeCTCG7JmGWzuYeJFM6-LcQvcS-oEyoGRIcb_eR2_3gJ5j-AN0WFazA_J--NApvQ4lxgZFWPb7Rml8sFuuT2--w"
            alt="Barista"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
        </div>
      </section>

      {/* Quick Add User Modal Dialog */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs animate-fade-in">
          <div className="bg-surface-container-lowest max-w-md w-full rounded-2xl shadow-xl overflow-hidden border border-outline-variant/30">
            <div className="p-6 bg-primary text-on-primary flex justify-between items-center">
              <h3 className="font-headline font-bold text-lg text-white">Registrar Nuevo Miembro</h3>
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
                  Nombre Completo
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Por ej. Carlos Gómez"
                  className="w-full px-3 py-2.5 bg-background border border-outline-variant rounded-xl focus:ring-1 focus:ring-secondary text-primary font-sans outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-outline mb-1">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  required
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  placeholder="usuario@premiumroasters.com"
                  className="w-full px-3 py-2.5 bg-background border border-outline-variant rounded-xl focus:ring-1 focus:ring-secondary text-primary font-sans outline-none"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-outline mb-1">
                  Clasificación de Perfil / Rol
                </label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value as any)}
                  className="w-full px-3 py-2.5 bg-background border border-outline-variant rounded-xl focus:ring-1 focus:ring-secondary text-primary font-sans outline-none"
                >
                  <option value="Barista">☕ Barista (Equipo)</option>
                  <option value="Admin">🛠️ Administrador</option>
                  <option value="VIP">💎 Cliente VIP</option>
                </select>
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
                  Crear Miembro
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ProfileInfo } from '../types';

interface ProfileViewProps {
  profile: ProfileInfo;
  onUpdateProfile: (updated: ProfileInfo) => void;
}

export default function ProfileView({ profile, onUpdateProfile }: ProfileViewProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(profile.name);
  const [editedBio, setEditedBio] = useState(profile.bio);
  const [editedEmail, setEditedEmail] = useState(profile.email);
  const [editedPhone, setEditedPhone] = useState(profile.phone);
  const [editedLoc, setEditedLoc] = useState(profile.location);

  const [notifSuccessToast, setNotifSuccessToast] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...profile,
      name: editedName,
      bio: editedBio,
      email: editedEmail,
      phone: editedPhone,
      location: editedLoc,
    });
    setIsEditing(false);
    triggerToast('¡Perfil actualizado con éxito!');
  };

  const handleToggleNotif = () => {
    const nextVal = !profile.notificationsEnabled;
    onUpdateProfile({
      ...profile,
      notificationsEnabled: nextVal,
    });
    triggerToast(`Notificaciones ${nextVal ? 'activadas' : 'desactivadas'}`);
  };

  const handleLangChange = (lang: ProfileInfo['language']) => {
    onUpdateProfile({
      ...profile,
      language: lang,
    });
    triggerToast(`Idioma cambiado a ${lang === 'es' ? 'Español' : lang === 'en' ? 'Inglés' : 'Francés'}`);
  };

  const triggerToast = (msg: string) => {
    setNotifSuccessToast(msg);
    setTimeout(() => {
      setNotifSuccessToast(null);
    }, 3000);
  };

  return (
    <div className="space-y-lg animate-fade-in max-w-4xl mx-auto pb-12">
      {/* Toast Notification */}
      {notifSuccessToast && (
        <div className="fixed top-20 right-6 z-50 bg-[#cce8cd] text-green-900 px-6 py-3.5 rounded-xl block shadow-lg font-bold text-xs uppercase tracking-wider animate-bounce flex items-center gap-xs">
          <span className="material-symbols-outlined">check_circle</span>
          {notifSuccessToast}
        </div>
      )}

      {/* Bento Profile Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Avatar & Hero Info Card */}
        <div className="md:col-span-12 bg-surface-container-lowest p-6 md:p-12 rounded-xl card-shadow border-t-4 border-secondary flex flex-col items-center text-center relative">
          <div className="relative mb-6">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-secondary-container shadow-lg">
              <img
                alt="Alex Coffee Profile"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuyUIPaMZn8Sq6KspBnBb5JC-AKQ_l1LBM0BtMYYbX0KVpfG9Xv1QBqBK7d6pb9zWvTu4NFMiNNNEeC-onEQp2drriWLe-fZiJvAloiaP1_w4WvGIf3rVTspXP92Y6hWPxe51NvN3W4NbKmlM4Eo6rzizRFkIuDOsOSp9o_5t2yCGcxNPSOye4klc8JszuhrD8ykf52Z-DO-T53Di2IsuF9eCuAtwbSCQ6ENj9s9oG26EedTN0H7ZceU6RYwJKLefzWdKiBULbQPIy"
              />
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="absolute bottom-2 right-2 bg-primary text-on-primary p-2 rounded-full shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer"
              title="Editar Perfil"
            >
              <span className="material-symbols-outlined text-sm font-bold">edit</span>
            </button>
          </div>

          {isEditing ? (
            <form onSubmit={handleSave} className="w-full max-w-md space-y-4 text-left">
              <div>
                <label className="block text-[10px] uppercase font-bold text-outline">Nombre</label>
                <input
                  type="text"
                  required
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-outline-variant rounded-xl focus:ring-1 focus:ring-secondary text-primary font-sans outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-outline">Presentación / Bio</label>
                <textarea
                  rows={2}
                  value={editedBio}
                  onChange={(e) => setEditedBio(e.target.value)}
                  className="w-full px-3 py-2 bg-background border border-outline-variant rounded-xl focus:ring-1 focus:ring-secondary text-primary font-sans outline-none text-sm resize-none"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 py-2 border border-outline-variant text-[#5c4128] rounded-xl text-xs font-bold uppercase transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-primary text-on-primary rounded-xl text-xs font-bold uppercase hover:bg-primary/95 transition-colors"
                >
                  Guardar
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-2 max-w-lg">
              <h3 className="font-headline text-headline-lg font-bold text-primary mb-1">{profile.name}</h3>
              <p className="font-sans text-xs text-secondary tracking-widest uppercase font-bold">{profile.role}</p>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                {profile.bio}
              </p>
            </div>
          )}
        </div>

        {/* Personal Info Box */}
        <div className="md:col-span-7 bg-surface-container-lowest p-md rounded-xl card-shadow flex flex-col gap-md border border-outline-variant/10">
          <div className="flex items-center justify-between border-b border-surface-variant pb-3">
            <h4 className="font-headline text-headline-md font-bold text-primary">Información Personal</h4>
            <span className="material-symbols-outlined text-secondary font-semibold">badge</span>
          </div>

          {isEditing ? (
            <div className="space-y-3">
              <div>
                <label className="block text-[10px] uppercase font-bold text-outline">Correo Electrónico</label>
                <input
                  type="email"
                  value={editedEmail}
                  onChange={(e) => setEditedEmail(e.target.value)}
                  className="w-full px-3 py-1.5 bg-background border border-outline-variant rounded-lg text-xs font-sans text-primary"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-outline">Teléfono</label>
                <input
                  type="text"
                  value={editedPhone}
                  onChange={(e) => setEditedPhone(e.target.value)}
                  className="w-full px-3 py-1.5 bg-background border border-outline-variant rounded-lg text-xs font-sans text-primary"
                />
              </div>
              <div>
                <label className="block text-[10px] uppercase font-bold text-outline">Ubicación</label>
                <input
                  type="text"
                  value={editedLoc}
                  onChange={(e) => setEditedLoc(e.target.value)}
                  className="w-full px-3 py-1.5 bg-background border border-outline-variant rounded-lg text-xs font-sans text-primary"
                />
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-col">
                <span className="font-sans text-[10px] font-bold text-outline uppercase tracking-wider">Correo Electrónico</span>
                <span className="font-sans font-medium text-sm text-on-background mt-1">{profile.email}</span>
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-[10px] font-bold text-outline uppercase tracking-wider">Teléfono</span>
                <span className="font-sans font-medium text-sm text-on-background mt-1">{profile.phone}</span>
              </div>
              <div className="flex flex-col">
                <span className="font-sans text-[10px] font-bold text-outline uppercase tracking-wider">Ubicación</span>
                <span className="font-sans font-medium text-sm text-on-background mt-1">{profile.location}</span>
              </div>
            </div>
          )}
        </div>

        {/* Account Toggles Settings */}
        <div className="md:col-span-5 bg-surface-container-lowest p-md rounded-xl card-shadow flex flex-col gap-md border border-outline-variant/10">
          <div className="flex items-center justify-between border-b border-surface-variant pb-3">
            <h4 className="font-headline text-headline-md font-bold text-primary">Ajustes</h4>
            <span className="material-symbols-outlined text-secondary">settings</span>
          </div>

          <div className="space-y-6">
            {/* Notifications toggle switch */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-on-surface-variant">notifications</span>
                <span className="font-sans font-bold text-xs text-primary uppercase">Notificaciones</span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={profile.notificationsEnabled}
                  onChange={handleToggleNotif}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary" />
              </label>
            </div>

            {/* Language Select dropdown */}
            <div className="flex flex-col gap-2">
              <label className="font-sans text-[10px] font-bold text-outline uppercase tracking-wider">Idioma</label>
              <select
                value={profile.language}
                onChange={(e) => handleLangChange(e.target.value as any)}
                className="w-full bg-surface-container border border-outline-variant/80 rounded-xl p-3 font-sans text-xs font-bold text-on-background focus:ring-1 focus:ring-secondary focus:border-secondary outline-none transition-all cursor-pointer"
              >
                <option value="es">Español (ES)</option>
                <option value="en">English (EN)</option>
                <option value="fr">Français (FR)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Actions Button Bar */}
        <div className="md:col-span-12 grid grid-cols-1 md:grid-cols-3 gap-sm pt-4">
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center justify-center gap-sm bg-primary text-on-primary py-3.5 px-6 rounded-xl font-bold text-xs uppercase tracking-wider card-shadow hover:bg-primary-container transition-all active:scale-95 duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined">edit_note</span>
            {isEditing ? 'Cancelar Edición' : 'Editar Información'}
          </button>

          <button
            onClick={() => triggerToast('¡Enlace de cambio de contraseña enviado!')}
            className="flex items-center justify-center gap-sm bg-transparent border-2 border-secondary text-secondary py-3.5 px-6 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-secondary-container/25 transition-all active:scale-95 duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined">lock_reset</span>
            Cambiar Contraseña
          </button>

          <button
            onClick={() => alert('Sesión cerrada. En un entorno real se redirigiría al login.')}
            className="flex items-center justify-center gap-sm bg-error-container text-on-error-container py-3.5 px-6 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-error/10 transition-all active:scale-95 duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined">logout</span>
            Cerrar Sesión
          </button>
        </div>
      </div>

      {/* Decorative bar metrics at the bottom */}
      <section className="pt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-sm">
          <div className="bg-surface-container p-4 rounded-xl text-center border border-outline-variant/30 card-shadow transition-transform hover:-translate-y-0.5">
            <span className="font-headline text-lg font-bold block text-primary">450</span>
            <span className="font-sans text-[10px] font-bold text-outline uppercase tracking-wider mt-1 block">Pedidos</span>
          </div>
          <div className="bg-surface-container p-4 rounded-xl text-center border border-outline-variant/30 card-shadow transition-transform hover:-translate-y-0.5">
            <span className="font-headline text-lg font-bold block text-primary">12</span>
            <span className="font-sans text-[10px] font-bold text-outline uppercase tracking-wider mt-1 block">Equipos</span>
          </div>
          <div className="bg-surface-container p-4 rounded-xl text-center border border-outline-variant/30 card-shadow transition-transform hover:-translate-y-0.5">
            <span className="font-headline text-lg font-bold block text-primary">98%</span>
            <span className="font-sans text-[10px] font-bold text-outline uppercase tracking-wider mt-1 block">Calidad</span>
          </div>
          <div className="bg-surface-container p-4 rounded-xl text-center border border-outline-variant/30 card-shadow transition-transform hover:-translate-y-0.5">
            <span className="font-headline text-lg font-bold block text-primary">2.4k</span>
            <span className="font-sans text-[10px] font-bold text-outline uppercase tracking-wider mt-1 block">Grano (kg)</span>
          </div>
        </div>
      </section>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface BottomNavProps {
  currentTab: string;
  setTab: (tab: string) => void;
}

export default function BottomNav({ currentTab, setTab }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 bg-surface-container-highest dark:bg-surface-container-low shadow-lg md:hidden rounded-t-3xl">
      <button
        onClick={() => setTab('dashboard')}
        className={`flex flex-col items-center gap-xs p-2 rounded-full transition-colors cursor-pointer ${
          currentTab === 'dashboard'
            ? 'bg-secondary-container text-on-secondary-container px-4 py-1.5 scale-95'
            : 'text-on-surface-variant'
        }`}
      >
        <span className="material-symbols-outlined">dashboard</span>
        <span className="text-[10px] font-semibold">Home</span>
      </button>

      <button
        onClick={() => setTab('crm')}
        className={`flex flex-col items-center gap-xs p-2 rounded-full transition-colors cursor-pointer ${
          currentTab === 'crm'
            ? 'bg-secondary-container text-on-secondary-container px-4 py-1.5 scale-95'
            : 'text-on-surface-variant'
        }`}
      >
        <span className="material-symbols-outlined">group</span>
        <span className="text-[10px] font-semibold">CRM</span>
      </button>

      <button
        onClick={() => setTab('inventory')}
        className={`flex flex-col items-center gap-xs p-2 rounded-full transition-colors cursor-pointer ${
          currentTab === 'inventory'
            ? 'bg-secondary-container text-on-secondary-container px-4 py-1.5 scale-95'
            : 'text-on-surface-variant'
        }`}
      >
        <span className="material-symbols-outlined">inventory</span>
        <span className="text-[10px] font-semibold">Stock</span>
      </button>

      <button
        onClick={() => setTab('marketing')}
        className={`flex flex-col items-center gap-xs p-2 rounded-full transition-colors cursor-pointer ${
          currentTab === 'marketing'
            ? 'bg-secondary-container text-on-secondary-container px-4 py-1.5 scale-95'
            : 'text-on-surface-variant'
        }`}
      >
        <span className="material-symbols-outlined">campaign</span>
        <span className="text-[10px] font-semibold">Ads</span>
      </button>

      <button
        onClick={() => setTab('profile')}
        className={`flex flex-col items-center gap-xs p-2 rounded-full transition-colors cursor-pointer ${
          currentTab === 'profile'
            ? 'bg-secondary-container text-on-secondary-container px-4 py-1.5 scale-95'
            : 'text-on-surface-variant'
        }`}
      >
        <span className="material-symbols-outlined">person</span>
        <span className="text-[10px] font-semibold">Me</span>
      </button>
    </nav>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface SidebarProps {
  currentTab: string;
  setTab: (tab: string) => void;
  baristasCount: number;
}

export default function Sidebar({ currentTab, setTab, baristasCount }: SidebarProps) {
  return (
    <aside className="h-full w-[280px] fixed left-0 top-0 hidden md:flex flex-col bg-primary text-secondary-fixed shadow-md py-md z-30 pt-24">
      <div className="px-md mb-lg">
        <div className="flex items-center gap-sm mb-md">
          <div className="w-12 h-12 rounded-xl bg-secondary-fixed flex items-center justify-center">
            <span className="material-symbols-outlined text-on-secondary-fixed text-2xl">coffee</span>
          </div>
          <div>
            <p className="font-headline text-headline-md font-bold text-secondary-fixed">Barista Manager</p>
            <p className="text-xs text-secondary-fixed-dim opacity-80">Premium Roasters Inc.</p>
          </div>
        </div>
      </div>
      <nav className="flex flex-col gap-xs flex-1">
        <button
          onClick={() => setTab('dashboard')}
          className={`flex items-center gap-md px-md py-sm rounded-r-full mr-sm transition-all duration-200 ease-in-out text-left cursor-pointer ${
            currentTab === 'dashboard'
              ? 'bg-secondary-container text-on-secondary-container border-l-4 border-on-secondary-fixed'
              : 'text-secondary-fixed hover:bg-on-primary-fixed-variant hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-sans font-medium text-sm">Dashboard</span>
        </button>

        <button
          onClick={() => setTab('crm')}
          className={`flex items-center gap-md px-md py-sm rounded-r-full mr-sm transition-all duration-200 ease-in-out text-left cursor-pointer ${
            currentTab === 'crm'
              ? 'bg-secondary-container text-on-secondary-container border-l-4 border-on-secondary-fixed'
              : 'text-secondary-fixed hover:bg-on-primary-fixed-variant hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined">group</span>
          <span className="font-sans font-medium text-sm">Users & CRM</span>
        </button>

        <button
          onClick={() => setTab('inventory')}
          className={`flex items-center gap-md px-md py-sm rounded-r-full mr-sm transition-all duration-200 ease-in-out text-left cursor-pointer ${
            currentTab === 'inventory'
              ? 'bg-secondary-container text-on-secondary-container border-l-4 border-on-secondary-fixed'
              : 'text-secondary-fixed hover:bg-on-primary-fixed-variant hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined">inventory_2</span>
          <span className="font-sans font-medium text-sm">Inventory</span>
        </button>

        <button
          onClick={() => setTab('marketing')}
          className={`flex items-center gap-md px-md py-sm rounded-r-full mr-sm transition-all duration-200 ease-in-out text-left cursor-pointer ${
            currentTab === 'marketing'
              ? 'bg-secondary-container text-on-secondary-container border-l-4 border-on-secondary-fixed'
              : 'text-secondary-fixed hover:bg-on-primary-fixed-variant hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined">campaign</span>
          <span className="font-sans font-medium text-sm">Marketing (Ads)</span>
        </button>

        <button
          onClick={() => setTab('profile')}
          className={`flex items-center gap-md px-md py-sm rounded-r-full mr-sm transition-all duration-200 ease-in-out text-left cursor-pointer ${
            currentTab === 'profile'
              ? 'bg-secondary-container text-on-secondary-container border-l-4 border-on-secondary-fixed'
              : 'text-secondary-fixed hover:bg-on-primary-fixed-variant hover:text-white'
          }`}
        >
          <span className="material-symbols-outlined">account_circle</span>
          <span className="font-sans font-medium text-sm">Profile</span>
        </button>
      </nav>

      <div className="px-md mt-auto pt-md border-t border-on-primary-fixed-variant">
        <button
          onClick={() => setTab('profile')}
          className="flex items-center gap-md px-sm py-sm text-secondary-fixed hover:text-white transition-colors text-left w-full cursor-pointer"
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="font-sans text-sm font-medium">Configuración</span>
        </button>
      </div>
    </aside>
  );
}

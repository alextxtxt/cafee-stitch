/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Order {
  id: string; // e.g., "#9832"
  clientName: string;
  products: string; // e.g. "2x Cappuccino, 1x Muffin"
  status: 'Completado' | 'Preparando' | 'Pendiente';
  total: number;
  date: string;
}

export interface UserCRM {
  id: string;
  name: string;
  email: string;
  role: 'Barista' | 'Admin' | 'VIP';
  registrationDate: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'Grano' | 'Lácteos' | 'Dulces' | 'Accesorios' | 'Otros';
  description: string;
  stock: string; // e.g., "50kg", "5L", "12 units"
  priceUnit: number;
  status: 'High' | 'Medium' | 'Low';
}

export interface AdCampaign {
  id: string;
  name: string;
  platform: 'Instagram' | 'Email' | 'Facebook' | 'Google' | 'TikTok';
  budget: number;
  active: boolean;
  endDate: string; // e.g. "30 Oct" or "Recurrente" or "Pausada: 12 Oct"
  reach?: string;
  avatarIds: string[]; // List of avatar image indices
}

export interface ProfileInfo {
  name: string;
  role: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  notificationsEnabled: boolean;
  language: 'es' | 'en' | 'fr';
}

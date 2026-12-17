import type { Localized } from './localized';

export type Category = 'laptop' | 'storage' | 'ram' | 'camera' | 'accessory';

export type Condition = 'new' | 'like-new' | 'good' | 'fair';

export type PassportSource = 'technician' | 'seller';

export interface Passport {
  source: PassportSource;
  checkedAt: string;
  technician?: string;
  health?: number;
  powerOnHours?: number;
  reallocatedSectors?: number;
  batteryHealth?: number;
  batteryCycles?: number;
  memoryTest?: 'passed' | 'failed';
  shutterCount?: number;
  serialCheck: 'clean' | 'reported' | 'unknown';
  notes: Localized[];
}

export interface Seller {
  id: string;
  name: Localized;
  type: 'individual' | 'shop';
  rating: number;
  sales: number;
  city: Localized;
}

export interface Spec {
  labelKey: string;
  value: string | Localized;
}

export interface Listing {
  id: string;
  title: Localized;
  brand: string;
  category: Category;
  condition: Condition;
  price: number;
  marketAverage: number;
  city: Localized;
  tint: string;
  specs: Spec[];
  passport: Passport;
  sellerId: string;
  description: Localized;
  createdAt: string;
}

export type PaymentMethodId = 'vodafone-cash' | 'instapay' | 'fawry' | 'cod';

export type OrderStatus = 'held' | 'inspection' | 'released' | 'disputed';

export interface Order {
  id: string;
  listingId: string;
  title: Localized;
  price: number;
  total: number;
  tradeInCredit: number;
  category: Category;
  payment: PaymentMethodId;
  status: OrderStatus;
  createdAt: string;
  releaseAt: string;
  city: string;
}

export interface ChatMessage {
  id: string;
  from: 'me' | 'seller';
  text: Localized;
  at: string;
}

export interface Conversation {
  id: string;
  sellerId: string;
  listingId: string;
  messages: ChatMessage[];
}

export interface LaptopModel {
  id: string;
  name: string;
  ramType: Localized;
  maxRam: string;
  slots: Localized;
  storage: string;
  note: Localized;
}

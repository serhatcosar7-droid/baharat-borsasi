export type Role = "ALICI" | "TEDARIKCI" | "ADMIN";
export type UserStatus = "AKTIF" | "PASIF" | "ASKIDA";
export type RequestStatus = "ACIK" | "KAPALI" | "SONUCLANDI" | "IPTAL";
export type OfferStatus = "BEKLEMEDE" | "KABUL_EDILDI" | "REDDEDILDI" | "SURESI_DOLDU";

export interface User {
  id: string;
  role: Role;
  fullName: string;
  companyName?: string | null;
  phone: string;
  email?: string | null;
  isPhoneVerified: boolean;
  status: UserStatus;
  createdAt: Date;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  isActive: boolean;
  order: number;
}

export interface ProductRequest {
  id: string;
  buyerId: string;
  categoryId: string;
  productName: string;
  productForm: string;
  quantity: number;
  unit: string;
  qualityNotes?: string | null;
  originPreference?: string | null;
  deliveryLocation: string;
  deliveryTerms?: string | null;
  paymentTerms?: string | null;
  offerDeadline: Date;
  description?: string | null;
  companyName: string;
  status: RequestStatus;
  isPublic: boolean;
  viewCount: number;
  createdAt: Date;
  category?: Category;
  _count?: { offers: number };
}

export interface Offer {
  id: string;
  requestId: string;
  supplierId: string;
  unitPrice: number;
  currency: string;
  minOrderQty?: number | null;
  leadTime: string;
  stockStatus: string;
  origin?: string | null;
  note?: string | null;
  validityDate: Date;
  status: OfferStatus;
  createdAt: Date;
}

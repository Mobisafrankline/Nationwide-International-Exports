/**
 * Shared Type Definitions – Nationwide International Exports
 * ─────────────────────────────────────────────────────────────────────────────
 * These types are the single source of truth shared between the client
 * (src/) and any code that mirrors server contracts from the edge functions
 * in /supabase/functions/server/.
 */

// ─── Users & Auth ─────────────────────────────────────────────────────────────

export type UserRole = "farmer" | "buyer" | "exporter" | "admin";

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  company: string;
  role: UserRole;
}

// ─── Products ─────────────────────────────────────────────────────────────────

export type ProductCategory = "coffee" | "tea";

export type CoffeeGrade = "AA" | "AB" | "C" | "PB" | "Specialty";
export type TeaGrade = "BOPF" | "BOP" | "BP" | "Dust" | "Fannings" | "Specialty";

export interface Product {
  id: string;
  title: string;
  category: ProductCategory;
  origin: string;
  region: string;
  grade: string;
  pricePerKg: number;
  currency: "USD" | "KES" | "EUR";
  availableKg: number;
  description: string;
  farmerId: string;
  farmerName: string;
  certifications: string[];
  flavorNotes: string[];
  harvestDate: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Auctions ─────────────────────────────────────────────────────────────────

export type AuctionStatus = "upcoming" | "live" | "ended" | "sold";

export interface Auction {
  id: string;
  productId: string;
  productTitle: string;
  origin: string;
  grade: string;
  lotSizeKg: number;
  startingBidUSD: number;
  currentBidUSD: number;
  reservePriceUSD: number;
  bidCount: number;
  highestBidderId?: string;
  startTime: string;
  endTime: string;
  status: AuctionStatus;
}

export interface Bid {
  id: string;
  auctionId: string;
  bidderId: string;
  bidderName: string;
  amountUSD: number;
  placedAt: string;
}

// ─── Orders ───────────────────────────────────────────────────────────────────

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "in_transit"
  | "customs"
  | "delivered"
  | "cancelled";

export interface Order {
  id: string;
  productId: string;
  productTitle: string;
  buyerId: string;
  farmerId: string;
  exporterId?: string;
  quantityKg: number;
  pricePerKgUSD: number;
  totalUSD: number;
  status: OrderStatus;
  trackingNumber?: string;
  estimatedDelivery?: string;
  createdAt: string;
  updatedAt: string;
}

// ─── Market Intelligence ──────────────────────────────────────────────────────

export interface PricePoint {
  date: string;         // ISO date string
  priceUSD: number;
  priceKES: number;
  volume: number;
}

export interface MarketSummary {
  commodity: string;
  currentPriceUSD: number;
  weeklyChangePct: number;
  monthlyHighUSD: number;
  monthlyLowUSD: number;
  priceHistory: PricePoint[];
}

// ─── Export Services ──────────────────────────────────────────────────────────

export type ShipmentStatus =
  | "booking"
  | "packed"
  | "shipped"
  | "in_transit"
  | "port_of_entry"
  | "customs_clearance"
  | "delivered";

export interface Shipment {
  id: string;
  orderId: string;
  exporterId: string;
  containerId: string;
  originPort: string;
  destinationPort: string;
  status: ShipmentStatus;
  departureDate: string;
  estimatedArrival: string;
  actualArrival?: string;
  documents: ShipmentDocument[];
}

export interface ShipmentDocument {
  id: string;
  name: string;
  type:
    | "phytosanitary"
    | "certificate_of_origin"
    | "bill_of_lading"
    | "invoice"
    | "packing_list"
    | "inspection_report"
    | "other";
  url?: string;
  uploadedAt: string;
  verified: boolean;
}

// ─── Contact / Support ────────────────────────────────────────────────────────

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  role?: UserRole;
  createdAt: string;
}

// ─── API responses ────────────────────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T = unknown> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

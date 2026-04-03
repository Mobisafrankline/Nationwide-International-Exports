/**
 * API Service Layer – Nationwide International Exports
 * ─────────────────────────────────────────────────────────────────────────────
 * Centralised thin-client that wraps all HTTP calls to the Hono edge-function
 * server running at /supabase/functions/server/index.tsx.
 *
 * All methods:
 *  • Accept typed request payloads
 *  • Return typed ApiResponse<T>
 *  • Log errors in development
 *  • Automatically attach the Authorization header when an access-token is available
 *
 * Client code should import from here rather than calling fetch() directly.
 */

import { serverBaseUrl, supabaseAnonKey } from "../config/supabase";
import type {
  ApiResponse,
  ContactSubmission,
  UserProfile,
} from "../types/index";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function authHeaders(accessToken?: string): HeadersInit {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${accessToken ?? supabaseAnonKey}`,
  };
}

async function handleResponse<T>(res: Response): Promise<ApiResponse<T>> {
  let body: unknown;
  try {
    body = await res.json();
  } catch {
    body = { error: "Invalid JSON response from server" };
  }

  if (!res.ok) {
    const errMsg =
      (body as { error?: string })?.error ||
      `Server responded with status ${res.status}`;
    console.error(`[API] ${res.url} → ${res.status}: ${errMsg}`);
    return { error: errMsg };
  }

  return { data: body as T, message: (body as { message?: string })?.message };
}

// ─── Health ───────────────────────────────────────────────────────────────────

export async function checkHealth(): Promise<ApiResponse<{ status: string }>> {
  try {
    const res = await fetch(`${serverBaseUrl}/health`);
    return handleResponse<{ status: string }>(res);
  } catch (err) {
    console.error("[API] Health check failed:", err);
    return { error: `Network error: ${err}` };
  }
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export interface RegisterPayload {
  email: string;
  password: string;
  name: string;
  company?: string;
  role: string;
}

export async function registerUser(
  payload: RegisterPayload
): Promise<ApiResponse<{ user: UserProfile; message: string }>> {
  try {
    const res = await fetch(`${serverBaseUrl}/auth/register`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  } catch (err) {
    console.error("[API] registerUser failed:", err);
    return { error: `Network error during registration: ${err}` };
  }
}

export async function getMyProfile(
  accessToken: string
): Promise<ApiResponse<UserProfile>> {
  try {
    const res = await fetch(`${serverBaseUrl}/auth/me`, {
      headers: authHeaders(accessToken),
    });
    return handleResponse<UserProfile>(res);
  } catch (err) {
    console.error("[API] getMyProfile failed:", err);
    return { error: `Network error fetching profile: ${err}` };
  }
}

// ─── Contact ──────────────────────────────────────────────────────────────────

export interface ContactPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
  role?: string;
}

export async function submitContact(
  payload: ContactPayload
): Promise<ApiResponse<{ success: boolean; message: string }>> {
  try {
    const res = await fetch(`${serverBaseUrl}/contact`, {
      method: "POST",
      headers: authHeaders(),
      body: JSON.stringify(payload),
    });
    return handleResponse(res);
  } catch (err) {
    console.error("[API] submitContact failed:", err);
    return { error: `Network error submitting contact form: ${err}` };
  }
}

// ─── Products (stubs – ready to connect to server routes) ─────────────────────

/** Fetch a paginated list of products (server route to be implemented). */
export async function getProducts(params?: {
  category?: string;
  page?: number;
  pageSize?: number;
  accessToken?: string;
}): Promise<ApiResponse<unknown>> {
  const qs = new URLSearchParams();
  if (params?.category) qs.set("category", params.category);
  if (params?.page) qs.set("page", String(params.page));
  if (params?.pageSize) qs.set("pageSize", String(params.pageSize));

  try {
    const res = await fetch(
      `${serverBaseUrl}/products?${qs.toString()}`,
      { headers: authHeaders(params?.accessToken) }
    );
    return handleResponse(res);
  } catch (err) {
    console.error("[API] getProducts failed:", err);
    return { error: `Network error fetching products: ${err}` };
  }
}

// ─── Auctions (stubs) ─────────────────────────────────────────────────────────

export async function getAuctions(params?: {
  status?: string;
  accessToken?: string;
}): Promise<ApiResponse<unknown>> {
  const qs = new URLSearchParams();
  if (params?.status) qs.set("status", params.status);

  try {
    const res = await fetch(
      `${serverBaseUrl}/auctions?${qs.toString()}`,
      { headers: authHeaders(params?.accessToken) }
    );
    return handleResponse(res);
  } catch (err) {
    console.error("[API] getAuctions failed:", err);
    return { error: `Network error fetching auctions: ${err}` };
  }
}

export async function placeBid(
  auctionId: string,
  amountUSD: number,
  accessToken: string
): Promise<ApiResponse<unknown>> {
  try {
    const res = await fetch(`${serverBaseUrl}/auctions/${auctionId}/bid`, {
      method: "POST",
      headers: authHeaders(accessToken),
      body: JSON.stringify({ amountUSD }),
    });
    return handleResponse(res);
  } catch (err) {
    console.error("[API] placeBid failed:", err);
    return { error: `Network error placing bid: ${err}` };
  }
}

// ─── Dashboard / Orders (stubs) ───────────────────────────────────────────────

export async function getOrders(
  accessToken: string,
  role?: string
): Promise<ApiResponse<unknown>> {
  const qs = role ? `?role=${role}` : "";
  try {
    const res = await fetch(`${serverBaseUrl}/orders${qs}`, {
      headers: authHeaders(accessToken),
    });
    return handleResponse(res);
  } catch (err) {
    console.error("[API] getOrders failed:", err);
    return { error: `Network error fetching orders: ${err}` };
  }
}

export async function getShipments(
  accessToken: string
): Promise<ApiResponse<unknown>> {
  try {
    const res = await fetch(`${serverBaseUrl}/shipments`, {
      headers: authHeaders(accessToken),
    });
    return handleResponse(res);
  } catch (err) {
    console.error("[API] getShipments failed:", err);
    return { error: `Network error fetching shipments: ${err}` };
  }
}

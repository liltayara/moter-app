import type {
  LoginInput,
  RegisterInput,
  LoginResponse,
  AuthUserDTO,
  CreateOrderInput,
  OrderDTO,
  UpdateOrderStatusInput,
  UpdateLocationInput,
  DriverLocationDTO,
} from "./api-types";

// ---------------------------------------------------------------------------
// Base configuration
//
// Every app (customer-app, driver-app, admin-dashboard) calls setBaseUrl()
// once at startup with the URL of the deployed api-server. When wrapped as a
// native app with Capacitor, relative "/api/..." paths would otherwise try
// to hit the device filesystem instead of your server - setBaseUrl fixes
// that by making every request absolute.
// ---------------------------------------------------------------------------

let _baseUrl = "";
let _token: string | null = null;

export function setBaseUrl(url: string): void {
  _baseUrl = url.replace(/\/+$/, "");
}

export function setToken(token: string | null): void {
  _token = token;
}

export function getToken(): string | null {
  return _token;
}

class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set("Content-Type", "application/json");
  if (_token) headers.set("Authorization", `Bearer ${_token}`);

  const res = await fetch(`${_baseUrl}${path}`, { ...options, headers });

  const contentType = res.headers.get("content-type") || "";
  const body = contentType.includes("application/json")
    ? await res.json().catch(() => null)
    : null;

  if (!res.ok) {
    const message =
      (body && (body.error || body.message)) ||
      `${res.status} ${res.statusText}`;
    throw new ApiError(res.status, message);
  }

  return body as T;
}

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

export function register(input: RegisterInput): Promise<LoginResponse> {
  return request<LoginResponse>("/api/auth/register", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function login(input: LoginInput): Promise<LoginResponse> {
  return request<LoginResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function me(): Promise<AuthUserDTO> {
  return request<AuthUserDTO>("/api/auth/me");
}

// ---------------------------------------------------------------------------
// Orders
// ---------------------------------------------------------------------------

export function createOrder(input: CreateOrderInput): Promise<OrderDTO> {
  return request<OrderDTO>("/api/orders", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function listOrders(): Promise<OrderDTO[]> {
  return request<OrderDTO[]>("/api/orders");
}

export function getOrder(id: number): Promise<OrderDTO> {
  return request<OrderDTO>(`/api/orders/${id}`);
}

export function acceptOrder(id: number): Promise<OrderDTO> {
  return request<OrderDTO>(`/api/orders/${id}/accept`, { method: "PATCH" });
}

export function updateOrderStatus(
  id: number,
  input: UpdateOrderStatusInput,
): Promise<OrderDTO> {
  return request<OrderDTO>(`/api/orders/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

export function getOrderDriverLocation(
  id: number,
): Promise<DriverLocationDTO> {
  return request<DriverLocationDTO>(`/api/orders/${id}/driver-location`);
}

// ---------------------------------------------------------------------------
// Driver
// ---------------------------------------------------------------------------

export function updateMyLocation(
  input: UpdateLocationInput,
): Promise<{ ok: true }> {
  return request<{ ok: true }>("/api/driver/location", {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

// ---------------------------------------------------------------------------
// Admin
// ---------------------------------------------------------------------------

export function adminListUsers(): Promise<AuthUserDTO[]> {
  return request<AuthUserDTO[]>("/api/admin/users");
}

export { ApiError };

import { setBaseUrl, setToken } from "@delivery/shared";

const apiUrl = import.meta.env.VITE_API_URL as string | undefined;
if (!apiUrl) {
  // eslint-disable-next-line no-console
  console.warn(
    "VITE_API_URL is not set - copy .env.example to .env and set it to your api-server URL.",
  );
}
setBaseUrl(apiUrl ?? "");

const STORAGE_KEY = "wasel_customer_token";

const savedToken = localStorage.getItem(STORAGE_KEY);
if (savedToken) setToken(savedToken);

export function persistToken(token: string | null) {
  setToken(token);
  if (token) localStorage.setItem(STORAGE_KEY, token);
  else localStorage.removeItem(STORAGE_KEY);
}

export * from "@delivery/shared";

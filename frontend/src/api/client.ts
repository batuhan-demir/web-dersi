import axios, { isAxiosError } from "axios";

export const client = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL });

client.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export function getErrorStatus(error: unknown): number | undefined {
  return isAxiosError(error) ? error.response?.status : undefined;
}

export function getErrorMessage(error: unknown): string {
  if (!isAxiosError(error)) {
    return "Beklenmeyen bir hata oluştu.";
  }

  if (!error.response) {
    return "Sunucuya ulaşılamadı.";
  }

  const { status, data } = error.response;

  if (status === 401) {
    return "Giriş yapmalısınız.";
  }

  if (status === 403) {
    return "Bu etkinlik size ait değil.";
  }

  if (status === 404) {
    return "Kayıt bulunamadı.";
  }

  const message = (data as { error?: { message?: string } } | undefined)?.error?.message;

  return message ?? "Beklenmeyen bir hata oluştu.";
}

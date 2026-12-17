const API_BASE_URL: string =
  (import.meta as any).env?.VITE_API_URL || 'http://localhost:5000/api';

const USER_KEY = 'citybeat_user';

export class ApiError extends Error {
  status: number;
  data: any;

  constructor(message: string, status: number, data: any = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

export const getAuthToken = (): string | null => {
  try {
    const userStr = localStorage.getItem(USER_KEY);
    if (!userStr) return null;
    const user = JSON.parse(userStr);
    return user?.token ?? null;
  } catch {
    // corrupted localStorage value -> clear it so app doesn't crash
    localStorage.removeItem(USER_KEY);
    return null;
  }
};

export const apiFetch = async <T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = `${API_BASE_URL}${path}`;

  // Headers object handles plain objects, arrays and Headers instances safely
  const headers = new Headers(options.headers);

  // FormData ke saath Content-Type mat set karo (browser boundary khud lagata hai)
  const isFormData = options.body instanceof FormData;
  if (!isFormData && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const token = getAuthToken();
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  let response: Response;
  try {
    response = await fetch(url, { ...options, headers });
  } catch {
    throw new ApiError('Network error: server se connect nahi ho paya', 0);
  }

  // 204 No Content ya empty body handle karo
  const text = await response.text();
  let data: any = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!response.ok) {
    if (response.status === 401 && token) {
      // token expired / invalid
      localStorage.removeItem(USER_KEY);
    }
    const message =
      (data && typeof data === 'object' && data.message) ||
      (typeof data === 'string' && data) ||
      `Request failed with status ${response.status}`;
    throw new ApiError(message, response.status, data);
  }

  return data as T;
};

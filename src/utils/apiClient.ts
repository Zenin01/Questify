const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:4001/api';

function getCsrfTokenFromCookie(): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(/(?:^|; )csrf_token=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : null;
}

export type ApiMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface ApiOptions extends RequestInit {
  method?: ApiMethod;
  body?: any;
}

export async function apiFetch<T = unknown>(path: string, options: ApiOptions = {}): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  const method = (options.method || 'GET').toUpperCase() as ApiMethod;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string> | undefined),
  };

  // Attach CSRF token for state-changing methods when cookie is present
  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    const csrfToken = getCsrfTokenFromCookie();
    if (csrfToken) {
      headers['x-csrf-token'] = csrfToken;
    }
  }

  const fetchOptions: RequestInit = {
    ...options,
    method,
    credentials: 'include',
    headers,
  };

  if (options.body && typeof options.body !== 'string') {
    fetchOptions.body = JSON.stringify(options.body);
  }

  const res = await fetch(url, fetchOptions);

  if (!res.ok) {
    let message = `Request failed with status ${res.status}`;
    try {
      const data = await res.json();
      if (data && (data.error || data.message)) {
        message = data.error || data.message;
      }
    } catch {
      // ignore JSON parse errors
    }
    throw new Error(message);
  }

  // Handle empty body (204 etc.)
  if (res.status === 204) return undefined as T;

  return (await res.json()) as T;
}

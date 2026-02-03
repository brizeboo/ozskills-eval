
const API_BASE_URL = 'http://localhost:5000/api';

type RequestOptions = RequestInit & {
  token?: string;
};

async function fetchApi<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { token, headers, ...rest } = options;
  
  const defaultHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  // Allow overriding Content-Type (e.g. for FormData)
  if (headers && (headers as any)['Content-Type'] === 'multipart/form-data') {
      delete defaultHeaders['Content-Type'];
      // Also remove from the headers passed to fetch so browser sets it with boundary
      const { 'Content-Type': _, ...restHeaders } = headers as any;
      headers = restHeaders;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: { ...defaultHeaders, ...(headers as any) },
    ...rest,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

export const api = {
  auth: {
    login: (credentials: any) => fetchApi<any>('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
    logout: () => fetchApi<any>('/auth/logout', { method: 'POST' }),
  },
  dashboard: {
    stats: () => fetchApi<any>('/dashboard/stats'),
    status: () => fetchApi<any>('/system/status'),
  },
  skills: {
    list: () => fetchApi<any[]>('/skills'),
    upload: (formData: FormData) => fetchApi<any>('/skills', { 
        method: 'POST', 
        body: formData,
        headers: { 'Content-Type': 'multipart/form-data' } 
    }),
    delete: (id: string) => fetchApi<any>(`/skills/${id}`, { method: 'DELETE' }),
    files: (id: string) => fetchApi<any[]>(`/skills/${id}/files`),
    fileContent: (id: string, path: string) => fetchApi<{content: string}>(`/skills/${id}/files/content?path=${encodeURIComponent(path)}`),
    saveFile: (id: string, path: string, content: string) => fetchApi<any>(`/skills/${id}/files/content`, { 
        method: 'PUT', 
        body: JSON.stringify({ path, content }) 
    }),
  },
  tests: {
    list: () => fetchApi<any[]>('/tests'),
    create: (data: any) => fetchApi<any>('/tests', { method: 'POST', body: JSON.stringify(data) }),
    get: (id: string) => fetchApi<any>(`/tests/${id}`),
    cancel: (id: string) => fetchApi<any>(`/tests/${id}/cancel`, { method: 'POST' }),
  },
  reports: {
    aggregate: () => fetchApi<any>('/reports/aggregate'),
    get: (id: string) => fetchApi<any>(`/reports/${id}`),
  },
  config: {
    get: () => fetchApi<any>('/config/models'),
    updateKeys: (keys: any) => fetchApi<any>('/config/models/keys', { method: 'PUT', body: JSON.stringify(keys) }),
    updateCustom: (config: any) => fetchApi<any>('/config/models/custom', { method: 'PUT', body: JSON.stringify(config) }),
  }
};

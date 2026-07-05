const TOKEN_KEY = 'auth_token'

function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function setToken(token: string | null) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token)
  } else {
    localStorage.removeItem(TOKEN_KEY)
  }
}

function getBaseUrl() {
  return import.meta.env.VITE_API_URL || '/api'
}

class ApiError extends Error {
  status: number
  data: unknown

  constructor(message: string, status: number, data?: unknown) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

async function request<T>(
  method: string,
  endpoint: string,
  body?: unknown,
  params?: Record<string, string>
): Promise<T> {
  const url = new URL(`${getBaseUrl()}${endpoint}`, window.location.origin)
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value)
    })
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }

  const token = getToken()
  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const config: RequestInit = {
    method,
    headers,
  }

  if (body && method !== 'GET') {
    config.body = JSON.stringify(body)
  }

  const response = await fetch(url.toString(), config)

  if (!response.ok) {
    const errorData = await response.json().catch(() => null)
    throw new ApiError(
      errorData?.message || `Request failed with status ${response.status}`,
      response.status,
      errorData
    )
  }

  return response.json()
}

export const api = {
  get<T>(endpoint: string, params?: Record<string, string>) {
    return request<T>('GET', endpoint, undefined, params)
  },
  post<T>(endpoint: string, data?: unknown) {
    return request<T>('POST', endpoint, data)
  },
  patch<T>(endpoint: string, data?: unknown) {
    return request<T>('PATCH', endpoint, data)
  },
  delete<T>(endpoint: string) {
    return request<T>('DELETE', endpoint)
  },
}

export { ApiError }
export default api

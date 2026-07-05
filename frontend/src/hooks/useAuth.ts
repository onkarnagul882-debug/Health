import { create } from 'zustand'
import type { User } from '@/types'
import { api, setToken } from '@/lib/api'

interface AuthState {
  user: User | null
  token: string | null
  isLoading: boolean
  isAuthenticated: boolean
  error: string | null

  login: (email: string, password: string) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => void
  loadUser: () => Promise<void>
  clearError: () => void
}

export interface RegisterData {
  name: string
  email: string
  phone: string
  password: string
  role: string
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: localStorage.getItem('auth_token'),
  isLoading: false,
  isAuthenticated: !!localStorage.getItem('auth_token'),
  error: null,

  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null })
    try {
      const data = await api.post<{ user: User; token: string }>('/auth/login', { email, password })
      setToken(data.token)
      set({
        user: data.user,
        token: data.token,
        isAuthenticated: true,
        isLoading: false,
      })
    } catch (err: unknown) {
      const error = err as { message?: string }
      set({ error: error.message || 'Login failed', isLoading: false })
      throw err
    }
  },

  register: async (registerData: RegisterData) => {
    set({ isLoading: true, error: null })
    try {
      const data = await api.post<{ user: User; token: string }>('/auth/register', registerData)
      setToken(data.token)
      set({
        user: data.user,
        token: data.token,
        isAuthenticated: true,
        isLoading: false,
      })
    } catch (err: unknown) {
      const error = err as { message?: string }
      set({ error: error.message || 'Registration failed', isLoading: false })
      throw err
    }
  },

  logout: () => {
    setToken(null)
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
    })
  },

  loadUser: async () => {
    const token = get().token
    if (!token) {
      set({ isLoading: false, isAuthenticated: false })
      return
    }
    set({ isLoading: true })
    try {
      const data = await api.get<{ user: User }>('/auth/me')
      set({ user: data.user, isAuthenticated: true, isLoading: false })
    } catch {
      setToken(null)
      set({ user: null, token: null, isAuthenticated: false, isLoading: false })
    }
  },

  clearError: () => set({ error: null }),
}))

import { create } from 'zustand'
import type { User, AuthResponse } from '@/types/auth'

interface AuthStore {
  user: User | null
  token: string | null
  isLoggedIn: boolean
  setAuth: (data: AuthResponse) => void
  logout: () => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: null,
  isLoggedIn: false,
  setAuth: (data: AuthResponse) =>
    set({
      user: data.user,
      token: data.token,
      isLoggedIn: true,
    }),
  logout: () =>
    set({
      user: null,
      token: null,
      isLoggedIn: false,
    }),
}))

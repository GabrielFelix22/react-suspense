import axios from 'axios'
import type { LoginRequest, AuthResponse } from '@/types/auth'
import type { DashboardCard, ChartData, User } from '@/types/dashboard'

// Mock user
const MOCK_USER = {
  id: '1',
  email: 'dev@dev.com',
  password: '123123',
  name: 'Gabriel Felix',
  avatar: 'https://i.pravatar.cc/150?img=1',
}

// Simular delay de rede
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const api = {
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    await delay(800) // Simular latência de rede

    if (
      credentials.email === MOCK_USER.email &&
      credentials.password === MOCK_USER.password
    ) {
      return {
        user: {
          id: MOCK_USER.id,
          email: MOCK_USER.email,
          name: MOCK_USER.name,
          avatar: MOCK_USER.avatar,
        },
        token: 'mock-token-' + Date.now(),
      }
    }

    throw new Error('Email ou senha inválidos')
  },

  async getDashboardCards(): Promise<DashboardCard[]> {
    await delay(3000)

    return [
      {
        id: '1',
        title: 'Receita Total',
        value: '$45,231.89',
        icon: 'TrendingUp',
        trend: 12,
        description: '+20.1% em relação ao mês passado',
      },
      {
        id: '2',
        title: 'Novos Usuários',
        value: '2,345',
        icon: 'Users',
        trend: 8,
        description: '+180 em relação à última semana',
      },
      {
        id: '3',
        title: 'Taxa de Conversão',
        value: '3.24%',
        icon: 'Target',
        trend: -2,
        description: '-0.5% em relação ao período anterior',
      },
      {
        id: '4',
        title: 'Ativo Agora',
        value: '573',
        icon: 'Activity',
        trend: 15,
        description: '+201 em relação a ontem',
      },
    ]
  },

  async getChartData(): Promise<ChartData[]> {
    await delay(3000)

    return [
      { date: 'Jan 1', revenue: 4000, users: 240 },
      { date: 'Jan 8', revenue: 3000, users: 221 },
      { date: 'Jan 15', revenue: 2000, users: 229 },
      { date: 'Jan 22', revenue: 2780, users: 200 },
      { date: 'Jan 29', revenue: 1890, users: 218 },
      { date: 'Feb 5', revenue: 2390, users: 250 },
      { date: 'Feb 12', revenue: 3490, users: 210 },
    ]
  },

  async getRecentUsers(): Promise<User[]> {
    await delay(3000)

    return [
      {
        id: '1',
        name: 'Alice Johnson',
        email: 'alice@example.com',
        avatar: 'https://i.pravatar.cc/150?img=2',
        role: 'Admin',
      },
      {
        id: '2',
        name: 'Bob Smith',
        email: 'bob@example.com',
        avatar: 'https://i.pravatar.cc/150?img=3',
        role: 'User',
      },
      {
        id: '3',
        name: 'Carol White',
        email: 'carol@example.com',
        avatar: 'https://i.pravatar.cc/150?img=4',
        role: 'User',
      },
      {
        id: '4',
        name: 'David Brown',
        email: 'david@example.com',
        avatar: 'https://i.pravatar.cc/150?img=5',
        role: 'Moderator',
      },
      {
        id: '5',
        name: 'Eve Davis',
        email: 'eve@example.com',
        avatar: 'https://i.pravatar.cc/150?img=6',
        role: 'User',
      },
    ]
  },
}

export interface DashboardCard {
  id: string
  title: string
  value: number | string
  icon: string
  trend?: number
  description?: string
}

export interface ChartData {
  date: string
  revenue: number
  users: number
}

export interface User {
  id: string
  name: string
  email: string
  avatar: string
  role: string
}

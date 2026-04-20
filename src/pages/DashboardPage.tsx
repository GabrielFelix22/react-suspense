import { Suspense } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DashboardLoadingSkeleton } from '@/components/ui/skeleton'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import { DashboardCards } from '@/components/dashboard/DashboardCards'
import { DashboardChart } from '@/components/dashboard/DashboardChart'
import { DashboardRecentUsers } from '@/components/dashboard/DashboardRecentUsers'
import { useAuthStore } from '@/stores/auth'

export function DashboardPage() {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()

  const handleLogout = () => {
    logout()
    navigate({ to: '/login' })
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 border-b bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Bem-vindo, {user?.name}
            </p>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="gap-2"
          >
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Suspense fallback={<DashboardLoadingSkeleton />}>
          <ErrorBoundary
            fallback={
              <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-6">
                <h2 className="font-semibold text-destructive">
                  Erro ao carregar dashboard
                </h2>
                <p className="text-sm text-destructive/80 mt-2">
                  Tente recarregar a página
                </p>
              </div>
            }
          >
            <div className="space-y-6">
              {/* Cards Section */}
              <DashboardCards />

              {/* Chart and Users Grid */}
              <div className="grid gap-6 md:grid-cols-3">
                <div className="md:col-span-2">
                  <DashboardChart />
                </div>
                <div>
                  <DashboardRecentUsers />
                </div>
              </div>
            </div>
          </ErrorBoundary>
        </Suspense>
      </main>
    </div>
  )
}

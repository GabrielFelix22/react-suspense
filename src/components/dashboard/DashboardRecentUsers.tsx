import { useSuspenseQuery } from '@/hooks/useSuspenseQuery'
import { api } from '@/api/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function DashboardRecentUsers() {
  const { data: users } = useSuspenseQuery({
    queryKey: ['dashboard', 'users'],
    queryFn: () => api.getRecentUsers(),
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Usuários Recentes</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {users.map((user) => (
            <div
              key={user.id}
              className="flex items-center gap-4 pb-4 border-b last:border-0"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="h-10 w-10 rounded-full"
              />
              <div className="flex-1">
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>
              <div className="text-sm font-medium bg-slate-100 px-3 py-1 rounded-full">
                {user.role}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

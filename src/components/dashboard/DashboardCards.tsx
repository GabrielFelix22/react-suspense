import { useSuspenseQuery } from '@/hooks/useSuspenseQuery'
import { api } from '@/api/client'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { TrendingUp, Users, Target, Activity } from 'lucide-react'

const iconMap: Record<string, React.ReactNode> = {
  TrendingUp: <TrendingUp className="h-4 w-4 text-blue-500" />,
  Users: <Users className="h-4 w-4 text-green-500" />,
  Target: <Target className="h-4 w-4 text-orange-500" />,
  Activity: <Activity className="h-4 w-4 text-purple-500" />,
}

export function DashboardCards() {
  const { data: cards } = useSuspenseQuery({
    queryKey: ['dashboard', 'cards'],
    queryFn: () => api.getDashboardCards(),
  })

  return (
    <div className="grid gap-4 md:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.id}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="text-sm font-medium text-muted-foreground">
              {card.title}
            </h3>
            <div>{iconMap[card.icon]}</div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value}</div>
            {card.description && (
              <p className="text-xs text-muted-foreground mt-1">
                {card.description}
              </p>
            )}
            {card.trend && (
              <div
                className={`text-xs font-medium mt-1 ${
                  card.trend > 0 ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {card.trend > 0 ? '+' : ''}{card.trend}% em relação ao período anterior
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

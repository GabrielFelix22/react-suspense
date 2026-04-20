import { useSuspenseQuery } from '@/hooks/useSuspenseQuery'
import { api } from '@/api/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function DashboardChart() {
  const { data: chartData } = useSuspenseQuery({
    queryKey: ['dashboard', 'chart'],
    queryFn: () => api.getChartData(),
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle>Receita vs Usuários (últimas 6 semanas)</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 flex items-end gap-4 bg-slate-50 p-4 rounded-lg">
          {chartData.map((item) => (
            <div
              key={item.date}
              className="flex-1 flex flex-col items-center gap-2 group"
            >
              <div className="relative h-full w-full flex items-end justify-center">
                <div
                  className="w-full bg-blue-500 rounded-t-sm transition-all hover:bg-blue-600"
                  style={{
                    height: `${(item.revenue / 5000) * 100}%`,
                  }}
                  title={`Receita: $${item.revenue}`}
                />
              </div>
              <span className="text-xs text-slate-600 text-center whitespace-nowrap">
                {item.date}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Receita Total</p>
            <p className="text-lg font-semibold">
              ${chartData.reduce((sum, item) => sum + item.revenue, 0).toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-muted-foreground">Total de Usuários</p>
            <p className="text-lg font-semibold">
              {chartData.reduce((sum, item) => sum + item.users, 0).toLocaleString()}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

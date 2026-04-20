import { useCustomToast } from '@/hooks/useCustomToast'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function ToastExamples() {
  const { success, error, info, warning } = useCustomToast()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Exemplos de Toast</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <Button
            onClick={() => success('Operação realizada com sucesso!')}
            variant="outline"
            className="w-full"
          >
            Toast Success
          </Button>

          <Button
            onClick={() => error('Ocorreu um erro ao processar', {
              description: 'Tente novamente mais tarde'
            })}
            variant="outline"
            className="w-full"
          >
            Toast Error com Descrição
          </Button>

          <Button
            onClick={() => info('Esta é uma informação importante')}
            variant="outline"
            className="w-full"
          >
            Toast Info
          </Button>

          <Button
            onClick={() => warning('Tenha cuidado com esta ação', {
              duration: 5000,
              action: {
                label: 'Desfazer',
                onClick: () => console.log('Ação desfeita')
              }
            })}
            variant="outline"
            className="w-full"
          >
            Toast Warning com Ação
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

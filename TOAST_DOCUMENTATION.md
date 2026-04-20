# Componente Toast Customizado

## Instalação

O componente já está incluído no projeto em `src/hooks/useCustomToast.ts`

## Como Usar

### Importar

```typescript
import { useCustomToast } from '@/hooks/useCustomToast'
```

### Exemplos Básicos

```typescript
export function MeuComponente() {
  const { success, error, info, warning } = useCustomToast()

  const handleSuccess = () => {
    success('Operação realizada com sucesso!')
  }

  const handleError = () => {
    error('Ocorreu um erro ao processar a requisição')
  }

  const handleInfo = () => {
    info('Esta é uma informação importante')
  }

  const handleWarning = () => {
    warning('Tenha cuidado com esta ação')
  }

  return (
    <div className="space-y-2">
      <button onClick={handleSuccess}>Success</button>
      <button onClick={handleError}>Error</button>
      <button onClick={handleInfo}>Info</button>
      <button onClick={handleWarning}>Warning</button>
    </div>
  )
}
```

### Com Descrição

```typescript
const { success } = useCustomToast()

success('Perfil atualizado', {
  description: 'Suas alterações foram salvas com sucesso'
})
```

### Com Duração Customizada

```typescript
const { warning } = useCustomToast()

warning('Sessão vai expirar', {
  duration: 5000 // 5 segundos
})
```

### Com Ação

```typescript
const { error } = useCustomToast()

error('Falha ao carregar dados', {
  description: 'Clique em "Tentar Novamente" para recarregar',
  action: {
    label: 'Tentar Novamente',
    onClick: () => {
      // Sua ação aqui
      console.log('Tentando novamente...')
    }
  }
})
```

### Todos os Parâmetros

```typescript
interface ToastOptions {
  duration?: number          // Duração em ms (default: 4000)
  description?: string       // Mensagem secundária
  action?: {
    label: string           // Texto do botão de ação
    onClick: () => void     // Função a executar
  }
}
```

## Tipos de Toast

- **success** - Para operações bem-sucedidas (verde)
- **error** - Para erros (vermelho)
- **info** - Para informações gerais (azul)
- **warning** - Para avisos (amarelo)

## Exemplo Real no Projeto

No arquivo `src/pages/LoginPage.tsx` já está usando assim:

```typescript
const { success, error } = useCustomToast()

async function onSubmit(values: LoginFormData) {
  try {
    const response = await api.login(values)
    setAuth(response)
    success('Login realizado com sucesso!')
    navigate({ to: '/dashboard' })
  } catch (error) {
    error(error instanceof Error ? error.message : 'Erro ao fazer login')
  }
}
```

## Customizações

Se quiser customizar as cores, edite o objeto `toastConfig` no arquivo `useCustomToast.ts`:

```typescript
const toastConfig = {
  success: {
    icon: CheckCircle,
    bgColor: 'bg-green-50',          // Cor de fundo
    borderColor: 'border-green-200', // Cor da borda
    textColor: 'text-green-900',     // Cor do texto
    iconColor: 'text-green-600',     // Cor do ícone
  },
  // ... outros tipos
}
```

## Disponível Globalmente

O componente usa Sonner que já está configurado no `App.tsx`, então você pode usar `useCustomToast` em qualquer componente!

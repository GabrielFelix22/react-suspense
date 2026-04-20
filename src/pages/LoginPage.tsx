import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { LoginSchema, type LoginFormData } from '@/lib/schemas'
import { api } from '@/api/client'
import { useAuthStore } from '@/stores/auth'
import { useCustomToast } from '@/hooks/useCustomToast'
import { Spinner } from '@/components/ui/skeleton'

export function LoginPage() {
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)
  const { success, error } = useCustomToast()
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<LoginFormData>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: 'dev@dev.com',
      password: '123123',
    },
  })

  async function onSubmit(values: LoginFormData) {
    setIsLoading(true)
    try {
      const response = await api.login(values)
      setAuth(response)
      success('Login realizado com sucesso!', {
        description: 'Bem-vindo ao dashboard!'
      })
      navigate({ to: '/dashboard' })
    } catch (err) {
      error(err instanceof Error ? err.message : 'Erro ao fazer login', {
        description: 'Verifique suas credenciais e tente novamente'
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl">Bem-vindo</CardTitle>
          <CardDescription>
            Faça login com suas credenciais para continuar
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="gabriel@example.com"
                        type="email"
                        disabled={isLoading}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Senha</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="••••••••"
                        type="password"
                        disabled={isLoading}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? <Spinner /> : 'Entrar'}
              </Button>
            </form>
          </Form>

          <div className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
            <p className="font-semibold mb-2">Credenciais de teste:</p>
            <p>Email: dev@dev.com</p>
            <p>Senha: 123123</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

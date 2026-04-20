import React from 'react'
import { AlertCircle } from 'lucide-react'
import { Button } from './ui/button'

interface Props {
  children: React.ReactNode
  fallback?: React.ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="flex min-h-screen items-center justify-center p-4">
            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-6 max-w-md">
              <div className="flex gap-4">
                <AlertCircle className="h-6 w-6 text-destructive flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h2 className="font-semibold text-destructive">Algo deu errado</h2>
                  <p className="text-sm text-destructive/80 mt-1">
                    {this.state.error?.message || 'Ocorreu um erro inesperado'}
                  </p>
                  <Button
                    onClick={() => this.setState({ hasError: false })}
                    variant="outline"
                    className="mt-4 w-full"
                  >
                    Tentar novamente
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )
      )
    }

    return this.props.children
  }
}

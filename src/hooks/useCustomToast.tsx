import { toast } from 'sonner'
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react'

type ToastType = 'success' | 'error' | 'info' | 'warning'

interface ToastOptions {
  duration?: number
  description?: string
  action?: {
    label: string
    onClick: () => void
  }
}

const toastConfig = {
  success: {
    icon: CheckCircle,
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    textColor: 'text-green-900',
    iconColor: 'text-green-600',
  },
  error: {
    icon: AlertCircle,
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    textColor: 'text-red-900',
    iconColor: 'text-red-600',
  },
  info: {
    icon: Info,
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    textColor: 'text-blue-900',
    iconColor: 'text-blue-600',
  },
  warning: {
    icon: AlertTriangle,
    bgColor: 'bg-yellow-50',
    borderColor: 'border-yellow-200',
    textColor: 'text-yellow-900',
    iconColor: 'text-yellow-600',
  },
}

/**
 * Hook customizado para Toast com Sonner
 * 
 * Exemplo de uso:
 * const { success, error, info, warning } = useCustomToast()
 * 
 * success('Operação realizada com sucesso!')
 * error('Ocorreu um erro', { description: 'Tente novamente' })
 * info('Informação importante')
 * warning('Atenção!', { duration: 5000 })
 */
export function useCustomToast() {
  const showToast = (
    message: string,
    type: ToastType = 'info',
    options?: ToastOptions
  ) => {
    const config = toastConfig[type]
    const Icon = config.icon

    toast.custom(
      (id) => (
        <div
          className={`flex items-start gap-3 rounded-lg border ${config.borderColor} ${config.bgColor} p-4 max-w-md shadow-lg`}
        >
          <Icon className={`h-5 w-5 ${config.iconColor} flex-shrink-0 mt-0.5`} />
          
          <div className="flex-1">
            <p className={`font-semibold ${config.textColor}`}>
              {message}
            </p>
            {options?.description && (
              <p className={`text-sm ${config.textColor} opacity-90 mt-1`}>
                {options.description}
              </p>
            )}
            {options?.action && (
              <button
                onClick={() => {
                  options.action!.onClick()
                  toast.dismiss(id)
                }}
                className={`text-sm font-medium mt-2 ${config.textColor} hover:opacity-75 transition-opacity`}
              >
                {options.action.label}
              </button>
            )}
          </div>

          <button
            onClick={() => toast.dismiss(id)}
            className={`${config.textColor} hover:opacity-75 transition-opacity flex-shrink-0`}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      ),
      {
        duration: options?.duration || 4000,
      }
    )
  }

  return {
    success: (message: string, options?: ToastOptions) =>
      showToast(message, 'success', options),
    error: (message: string, options?: ToastOptions) =>
      showToast(message, 'error', options),
    info: (message: string, options?: ToastOptions) =>
      showToast(message, 'info', options),
    warning: (message: string, options?: ToastOptions) =>
      showToast(message, 'warning', options),
  }
}

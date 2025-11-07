import { Button } from '@/components/ui/button'
import { Warning, File, FunnelSimple, ArrowClockwise } from '@phosphor-icons/react'

interface EmptyStateProps {
  icon: 'error' | 'empty' | 'filter'
  title: string
  description: string
  action?: {
    label: string
    onClick: () => void
  }
}

const iconMap = {
  error: Warning,
  empty: File,
  filter: FunnelSimple,
}

const iconColorMap = {
  error: 'text-red-600',
  empty: 'text-gray-400',
  filter: 'text-gray-400',
}

const bgColorMap = {
  error: 'bg-red-50',
  empty: 'bg-gray-100',
  filter: 'bg-gray-100',
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  const Icon = iconMap[icon]
  const iconColor = iconColorMap[icon]
  const bgColor = bgColorMap[icon]

  return (
    <div className="flex flex-col items-center justify-center py-16 space-y-4">
      <div className={`w-16 h-16 rounded-full ${bgColor} flex items-center justify-center`}>
        <Icon size={32} weight="duotone" className={iconColor} />
      </div>
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="text-sm text-gray-600 max-w-md text-center">{description}</p>
      {action && (
        <Button onClick={action.onClick} className="gap-2 cursor-pointer">
          <ArrowClockwise size={16} />
          {action.label}
        </Button>
      )}
    </div>
  )
}

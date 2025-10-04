import React from 'react'
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'
import { cn } from '../../lib/utils'
import Button from './Button'

const Toast = ({ type = 'info', title, message, onClose }) => {
  const icons = {
    success: CheckCircle,
    error: AlertCircle,
    info: Info
  }

  const Icon = icons[type]

  const styles = {
    success: 'border-green-500/20 bg-green-500/10 text-green-400',
    error: 'border-red-500/20 bg-red-500/10 text-red-400',
    info: 'border-blue-500/20 bg-blue-500/10 text-blue-400'
  }

  return (
    <div className={cn(
      "flex items-start space-x-3 p-4 rounded-lg border backdrop-blur-sm animate-slide-up",
      styles[type]
    )}>
      <Icon className="w-5 h-5 mt-0.5 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        {title && <p className="font-medium text-sm">{title}</p>}
        {message && <p className="text-sm opacity-90">{message}</p>}
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={onClose}
        className="h-6 w-6 opacity-70 hover:opacity-100"
      >
        <X className="w-3 h-3" />
      </Button>
    </div>
  )
}

export default Toast
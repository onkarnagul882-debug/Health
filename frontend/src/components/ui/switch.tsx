import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string
}

const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, label, id, ...props }, ref) => {
    const switchId = id || label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <label htmlFor={switchId} className="inline-flex items-center gap-2 cursor-pointer">
        <div className="relative">
          <input
            ref={ref}
            id={switchId}
            type="checkbox"
            className="sr-only peer"
            {...props}
          />
          <div className={cn(
            'h-6 w-11 rounded-full border-2 border-input bg-background transition-colors',
            'peer-checked:bg-primary peer-checked:border-primary',
            'peer-focus-visible:outline-none peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2',
            'peer-disabled:cursor-not-allowed peer-disabled:opacity-50',
            className
          )}>
            <div className={cn(
              'h-5 w-5 rounded-full bg-background shadow-sm border border-input transition-transform',
              'peer-checked:translate-x-5 peer-checked:border-primary'
            )} />
          </div>
        </div>
        {label && <span className="text-sm font-medium">{label}</span>}
      </label>
    )
  }
)
Switch.displayName = 'Switch'

export { Switch }

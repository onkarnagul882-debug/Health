import { createContext, useContext, forwardRef, type HTMLAttributes, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface FormFieldContextValue {
  name: string
  error?: string
}

const FormFieldContext = createContext<FormFieldContextValue | null>(null)

export function useFormField() {
  const context = useContext(FormFieldContext)
  if (!context) {
    throw new Error('FormField components must be used within FormField')
  }
  return context
}

interface FormFieldProps {
  name: string
  error?: string
  children: ReactNode
}

export function FormField({ name, error, children }: FormFieldProps) {
  return (
    <FormFieldContext.Provider value={{ name, error }}>
      <div className="space-y-1">
        {children}
      </div>
    </FormFieldContext.Provider>
  )
}

const FormItem = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('space-y-2', className)} {...props} />
  )
)
FormItem.displayName = 'FormItem'

const FormLabel = forwardRef<HTMLLabelElement, HTMLAttributes<HTMLLabelElement>>(
  ({ className, ...props }, ref) => {
    const { error } = useFormField()
    return (
      <label
        ref={ref}
        className={cn(
          'text-sm font-medium',
          error && 'text-destructive',
          className
        )}
        {...props}
      />
    )
  }
)
FormLabel.displayName = 'FormLabel'

const FormMessage = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(
  ({ className, children, ...props }, ref) => {
    const { error } = useFormField()
    const message = error || children

    if (!message) return null

    return (
      <p
        ref={ref}
        className={cn('text-xs text-destructive', className)}
        role="alert"
        {...props}
      >
        {message}
      </p>
    )
  }
)
FormMessage.displayName = 'FormMessage'

export { FormItem, FormLabel, FormMessage }

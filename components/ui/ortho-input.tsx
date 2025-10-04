import * as React from "react"
import { cn } from "@/lib/utils"

export interface OrthoInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
}

const OrthoInput = React.forwardRef<HTMLInputElement, OrthoInputProps>(
  ({ className, type, label, error, helperText, ...props }, ref) => {
    const inputId = React.useId()

    return (
      <div className="space-y-2">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-trust-navy-900 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            {label}
          </label>
        )}
        <input
          type={type}
          id={inputId}
          className={cn(
            "flex h-10 w-full rounded-lg border border-warm-gray-300 bg-pure-white px-3 py-2 text-sm text-trust-navy-900 placeholder:text-warm-gray-500 focus:border-medical-blue-500 focus:outline-none focus:ring-2 focus:ring-medical-blue-500/20 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 ease-gentle",
            error && "border-destructive focus:border-destructive focus:ring-destructive/20",
            className,
          )}
          ref={ref}
          {...props}
        />
        {error && (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && <p className="text-sm text-warm-gray-600">{helperText}</p>}
      </div>
    )
  },
)
OrthoInput.displayName = "OrthoInput"

export { OrthoInput }

import * as React from "react"
import { cn } from "../../lib/utils"

const Input = React.forwardRef(({ className, type, rtl, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-10 w-full rounded-md border border-dash-border bg-dash-input px-3 py-2 text-sm text-dash-primary ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-dash-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        rtl && "text-right font-cairo",
        className
      )}
      dir={rtl ? "rtl" : "ltr"}
      ref={ref}
      {...props}
    />
  )
})
Input.displayName = "Input"

export { Input }

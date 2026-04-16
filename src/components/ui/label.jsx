import * as React from "react"
import { cn } from "../../lib/utils"

const Label = React.forwardRef(({ className, rtl, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      "text-sm tracking-wide font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-dash-secondary mb-2 block",
      rtl && "text-right font-cairo",
      className
    )}
    dir={rtl ? "rtl" : "ltr"}
    {...props}
  />
))
Label.displayName = "Label"

export { Label }

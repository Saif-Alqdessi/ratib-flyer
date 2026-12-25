import * as React from "react"
import { Check } from "lucide-react"
import { cn } from "../../lib/utils"

/* A row of toggle chips for short fixed option lists.
   Single mode: `value` is a string, picking a chip replaces it.
   Multiple mode: `value` is an array, each chip toggles independently. */
const ChoiceChips = ({ options, value, onChange, multiple = false, label }) => {
  const isOn = (opt) => (multiple ? (value || []).includes(opt) : value === opt)

  const pick = (opt) => {
    if (!multiple) return onChange(opt)
    const current = value || []
    onChange(isOn(opt) ? current.filter((v) => v !== opt) : [...current, opt])
  }

  return (
    <div role="group" aria-label={label} dir="rtl" className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const on = isOn(opt)
        return (
          <button
            key={opt}
            type="button"
            aria-pressed={on}
            onClick={() => pick(opt)}
            className={cn(
              "inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md border text-sm font-cairo transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal",
              on
                ? "bg-brand-teal/15 border-brand-teal text-dash-primary"
                : "bg-dash-input border-dash-border text-dash-secondary hover:text-dash-primary hover:border-dash-secondary"
            )}
          >
            {multiple && (
              <Check className={cn("h-3.5 w-3.5 transition-opacity", on ? "opacity-100 text-brand-teal" : "opacity-0")} />
            )}
            {opt}
          </button>
        )
      })}
    </div>
  )
}

export { ChoiceChips }

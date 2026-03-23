'use client'

import { Check } from 'lucide-react'

interface CheckboxItemProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export function CheckboxItem({ label, checked, onChange }: CheckboxItemProps) {
  return (
    <label className="flex items-start gap-3 py-3 px-4 cursor-pointer group hover:bg-secondary/50 rounded-xl transition-colors">
      <div className="relative flex-shrink-0 mt-0.5">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only peer"
        />
        <div className="w-5 h-5 border border-border rounded-md bg-background peer-checked:bg-foreground peer-checked:border-foreground transition-all duration-150 flex items-center justify-center">
          {checked && <Check className="w-3.5 h-3.5 text-background" strokeWidth={3} />}
        </div>
      </div>
      <span className={`text-base leading-relaxed transition-colors ${checked ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
        {label}
      </span>
    </label>
  )
}

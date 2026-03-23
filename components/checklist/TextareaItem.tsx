'use client'

interface TextareaItemProps {
  label: string
  value: string
  placeholder?: string
  onChange: (value: string) => void
}

export function TextareaItem({ label, value, placeholder, onChange }: TextareaItemProps) {
  return (
    <div className="py-3 px-4">
      <label className="block">
        <span className="text-base text-foreground mb-2 block">{label}</span>
        <textarea
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all text-base resize-vertical"
        />
      </label>
    </div>
  )
}
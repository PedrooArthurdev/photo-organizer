'use client'
import type { ComponentType } from 'react'
import { LayoutGrid, Rows3, Clock } from 'lucide-react'
import type { ViewMode } from '@/types'
import { cn } from '@/lib/utils'

interface ViewToggleProps {
  mode: ViewMode
  onChange: (mode: ViewMode) => void
}

interface ModeItem {
  value: ViewMode
  label: string
  icon: ComponentType<{ className?: string }>
}

const MODES: ModeItem[] = [
  { value: 'grid', label: 'Grade', icon: LayoutGrid },
  { value: 'masonry', label: 'Masonry', icon: Rows3 },
  { value: 'timeline', label: 'Timeline', icon: Clock },
]

export default function ViewToggle({ mode, onChange }: ViewToggleProps) {
  return (
    <div className="flex items-center gap-1 bg-secondary rounded-lg p-1">
      {MODES.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          title={label}
          className={cn(
            'w-8 h-8 rounded flex items-center justify-center transition-colors',
            mode === value
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <Icon className="w-4 h-4" />
        </button>
      ))}
    </div>
  )
}

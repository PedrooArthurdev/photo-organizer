'use client'
import { Badge } from '@/components/ui/badge'
import type { Tag } from '@/types'
import { cn } from '@/lib/utils'

interface TagFilterProps {
  tags: Tag[]
  selected: string[]
  onChange: (selected: string[]) => void
}

export default function TagFilter({ tags, selected, onChange }: TagFilterProps) {
  function toggle(tagName: string) {
    onChange(
      selected.includes(tagName) ? selected.filter(t => t !== tagName) : [...selected, tagName]
    )
  }

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map(tag => (
        <Badge
          key={tag.id}
          variant={selected.includes(tag.name) ? 'default' : 'outline'}
          className="cursor-pointer transition-colors"
          onClick={() => toggle(tag.name)}
        >
          #{tag.name}
        </Badge>
      ))}
    </div>
  )
}

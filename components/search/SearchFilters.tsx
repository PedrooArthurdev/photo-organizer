'use client'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import TagFilter from '@/components/tags/TagFilter'
import type { Tag, SearchFilters as Filters } from '@/types'
import { getLocationLabel } from '@/lib/image-utils'
import { X } from 'lucide-react'

const LOCATION_TYPES = ['beach', 'mountain', 'urban', 'indoor', 'forest', 'restaurant']

interface SearchFiltersProps {
  filters: Filters
  tags: Tag[]
  onChange: (filters: Filters) => void
}

export default function SearchFilters({ filters, tags, onChange }: SearchFiltersProps) {
  function toggleLocation(type: string) {
    const current = filters.locationTypes
    onChange({
      ...filters,
      locationTypes: current.includes(type) ? current.filter(l => l !== type) : [...current, type],
    })
  }

  const hasActiveFilters = filters.tags.length > 0 || filters.locationTypes.length > 0

  return (
    <div className="space-y-4 p-4 bg-card rounded-xl border border-border">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">Filtros</p>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onChange({ ...filters, tags: [], locationTypes: [] })}
            className="text-xs h-7 px-2"
          >
            <X className="w-3 h-3 mr-1" />
            Limpar
          </Button>
        )}
      </div>

      <div>
        <Label className="text-xs text-muted-foreground mb-2 block">Tags</Label>
        <TagFilter tags={tags} selected={filters.tags} onChange={t => onChange({ ...filters, tags: t })} />
      </div>

      <div>
        <Label className="text-xs text-muted-foreground mb-2 block">Tipo de local</Label>
        <div className="flex flex-wrap gap-2">
          {LOCATION_TYPES.map(type => (
            <Badge
              key={type}
              variant={filters.locationTypes.includes(type) ? 'default' : 'outline'}
              className="cursor-pointer"
              onClick={() => toggleLocation(type)}
            >
              {getLocationLabel(type)}
            </Badge>
          ))}
        </div>
      </div>

      <div>
        <Label className="text-xs text-muted-foreground mb-2 block">Ordenar por</Label>
        <div className="flex gap-2">
          {(['newest', 'oldest', 'name'] as const).map(sort => (
            <Badge
              key={sort}
              variant={filters.sortBy === sort ? 'default' : 'outline'}
              className="cursor-pointer"
              onClick={() => onChange({ ...filters, sortBy: sort })}
            >
              {{ newest: 'Mais recente', oldest: 'Mais antiga', name: 'Nome' }[sort]}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  )
}

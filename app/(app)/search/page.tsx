'use client'
import { useState, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import TopBar from '@/components/layout/TopBar'
import GalleryGrid from '@/components/gallery/GalleryGrid'
import SearchFilters from '@/components/search/SearchFilters'
import PhotoViewer from '@/components/photo/PhotoViewer'
import type { Photo, SearchFilters as Filters } from '@/types'
import { MOCK_PHOTOS, MOCK_TAGS } from '@/lib/mock-data'

const DEFAULT_FILTERS: Filters = {
  query: '',
  tags: [],
  albumId: null,
  personId: null,
  locationTypes: [],
  dateFrom: null,
  dateTo: null,
  sortBy: 'newest',
}

function SearchContent() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get('q') ?? ''

  const [filters, setFilters] = useState<Filters>({ ...DEFAULT_FILTERS, query: initialQuery })
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)

  const results = useMemo(() => {
    let photos = [...MOCK_PHOTOS]

    if (filters.query) {
      const q = filters.query.toLowerCase()
      photos = photos.filter(p =>
        p.filename.toLowerCase().includes(q) ||
        p.ai_description?.toLowerCase().includes(q) ||
        p.tags.some(t => t.name.includes(q))
      )
    }

    if (filters.tags.length > 0) {
      photos = photos.filter(p => filters.tags.every(t => p.tags.some(pt => pt.name === t)))
    }

    if (filters.locationTypes.length > 0) {
      photos = photos.filter(p => p.ai_location_type && filters.locationTypes.includes(p.ai_location_type))
    }

    photos.sort((a, b) => {
      if (filters.sortBy === 'newest') return b.taken_at.localeCompare(a.taken_at)
      if (filters.sortBy === 'oldest') return a.taken_at.localeCompare(b.taken_at)
      return a.filename.localeCompare(b.filename)
    })

    return photos
  }, [filters])

  return (
    <div className="flex flex-col h-screen">
      <TopBar title="Busca" />
      <div className="flex flex-1 overflow-hidden">
        <aside className="w-72 flex-shrink-0 overflow-y-auto p-4 border-r border-border">
          <SearchFilters filters={filters} tags={MOCK_TAGS} onChange={setFilters} />
        </aside>
        <div className="flex-1 overflow-y-auto p-4">
          <p className="text-sm text-muted-foreground mb-4">{results.length} resultado{results.length !== 1 ? 's' : ''}</p>
          <GalleryGrid photos={results} onPhotoClick={setSelectedPhoto} />
        </div>
      </div>
      {selectedPhoto && (
        <PhotoViewer
          photo={selectedPhoto}
          photos={results}
          onClose={() => setSelectedPhoto(null)}
          onNavigate={setSelectedPhoto}
        />
      )}
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense>
      <SearchContent />
    </Suspense>
  )
}

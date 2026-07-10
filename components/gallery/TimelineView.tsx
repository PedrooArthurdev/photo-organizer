'use client'
import type { Photo } from '@/types'
import PhotoCard from './PhotoCard'
import { groupPhotosByMonth, formatMonthYear } from '@/lib/image-utils'
import { Separator } from '@/components/ui/separator'

interface TimelineViewProps {
  photos: Photo[]
  onPhotoClick?: (photo: Photo) => void
}

export default function TimelineView({ photos, onPhotoClick }: TimelineViewProps) {
  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-muted-foreground">
        <p className="text-lg">Nenhuma foto encontrada</p>
      </div>
    )
  }

  const sorted = [...photos].sort((a, b) => b.taken_at.localeCompare(a.taken_at))
  const groups = groupPhotosByMonth(sorted)

  return (
    <div className="space-y-8">
      {Object.entries(groups).sort(([a], [b]) => b.localeCompare(a)).map(([month, monthPhotos]) => (
        <section key={month}>
          <div className="flex items-center gap-3 mb-3">
            <h2 className="text-sm font-medium text-muted-foreground capitalize">
              {formatMonthYear(month)}
            </h2>
            <Separator className="flex-1" />
            <span className="text-xs text-muted-foreground">{monthPhotos.length} foto{monthPhotos.length > 1 ? 's' : ''}</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {(monthPhotos as Photo[]).map(photo => (
              <PhotoCard key={photo.id} photo={photo} onClick={onPhotoClick} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

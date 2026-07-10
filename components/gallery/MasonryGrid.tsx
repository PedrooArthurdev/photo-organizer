import type { Photo } from '@/types'
import PhotoCard from './PhotoCard'

interface MasonryGridProps {
  photos: Photo[]
  onPhotoClick?: (photo: Photo) => void
  columns?: number
}

export default function MasonryGrid({ photos, onPhotoClick, columns = 3 }: MasonryGridProps) {
  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-muted-foreground">
        <p className="text-lg">Nenhuma foto encontrada</p>
        <p className="text-sm mt-1">Faça upload de fotos para começar</p>
      </div>
    )
  }

  const cols: Photo[][] = Array.from({ length: columns }, () => [])
  photos.forEach((photo, i) => cols[i % columns].push(photo))

  return (
    <div className="flex gap-2">
      {cols.map((col, ci) => (
        <div key={ci} className="flex-1 flex flex-col gap-2">
          {col.map(photo => (
            <PhotoCard key={photo.id} photo={photo} onClick={onPhotoClick} className="w-full" />
          ))}
        </div>
      ))}
    </div>
  )
}

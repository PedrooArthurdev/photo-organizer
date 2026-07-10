import type { Photo } from '@/types'
import PhotoCard from './PhotoCard'

interface GalleryGridProps {
  photos: Photo[]
  onPhotoClick?: (photo: Photo) => void
}

export default function GalleryGrid({ photos, onPhotoClick }: GalleryGridProps) {
  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-muted-foreground">
        <p className="text-lg">Nenhuma foto encontrada</p>
        <p className="text-sm mt-1">Faça upload de fotos para começar</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
      {photos.map(photo => (
        <PhotoCard key={photo.id} photo={photo} onClick={onPhotoClick} />
      ))}
    </div>
  )
}

'use client'
import { useState, useMemo } from 'react'
import { Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import TopBar from '@/components/layout/TopBar'
import GalleryGrid from '@/components/gallery/GalleryGrid'
import MasonryGrid from '@/components/gallery/MasonryGrid'
import TimelineView from '@/components/gallery/TimelineView'
import ViewToggle from '@/components/gallery/ViewToggle'
import PhotoViewer from '@/components/photo/PhotoViewer'
import DropZone from '@/components/upload/DropZone'
import type { Photo, ViewMode } from '@/types'
import { MOCK_PHOTOS } from '@/lib/mock-data'

export default function GalleryPage() {
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [photos, setPhotos] = useState<Photo[]>(MOCK_PHOTOS)
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)
  const [showUpload, setShowUpload] = useState(false)

  function handleUploadComplete(newPhotos: Photo[]) {
    setPhotos(prev => [...newPhotos, ...prev])
    setShowUpload(false)
  }

  const galleryProps = useMemo(() => ({
    photos,
    onPhotoClick: setSelectedPhoto,
  }), [photos])

  return (
    <div className="flex flex-col h-screen">
      <TopBar title="Galeria" />

      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <p className="text-sm text-muted-foreground">{photos.length} fotos</p>
        <div className="flex items-center gap-3">
          <ViewToggle mode={viewMode} onChange={setViewMode} />
          <Button size="sm" onClick={() => setShowUpload(true)}>
            <Upload className="w-4 h-4 mr-2" />
            Upload
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {viewMode === 'grid' && <GalleryGrid {...galleryProps} />}
        {viewMode === 'masonry' && <MasonryGrid {...galleryProps} />}
        {viewMode === 'timeline' && <TimelineView {...galleryProps} />}
      </div>

      {selectedPhoto && (
        <PhotoViewer
          photo={selectedPhoto}
          photos={photos}
          onClose={() => setSelectedPhoto(null)}
          onNavigate={setSelectedPhoto}
        />
      )}

      {showUpload && (
        <DropZone
          onClose={() => setShowUpload(false)}
          onUploadComplete={handleUploadComplete}
        />
      )}
    </div>
  )
}

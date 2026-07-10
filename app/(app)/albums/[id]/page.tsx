'use client'
import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, Pencil } from 'lucide-react'
import { Button } from '@/components/ui/button'
import TopBar from '@/components/layout/TopBar'
import GalleryGrid from '@/components/gallery/GalleryGrid'
import PhotoViewer from '@/components/photo/PhotoViewer'
import AlbumModal from '@/components/albums/AlbumModal'
import type { Photo } from '@/types'
import { MOCK_ALBUMS, MOCK_PHOTOS } from '@/lib/mock-data'
import { toast } from 'sonner'

export default function AlbumPage() {
  const params = useParams()
  const router = useRouter()
  const albumId = params.id as string

  const album = MOCK_ALBUMS.find(a => a.id === albumId)
  const albumPhotos = MOCK_PHOTOS.filter(p => p.albums.some(a => a.id === albumId))

  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)
  const [showEdit, setShowEdit] = useState(false)
  const [albumName, setAlbumName] = useState(album?.name ?? '')

  useEffect(() => {
    if (album?.name) setAlbumName(album.name)
  }, [album?.name])

  if (!album) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-muted-foreground">Álbum não encontrado</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen">
      <TopBar title={albumName} />
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <p className="text-sm text-muted-foreground flex-1">{albumPhotos.length} fotos</p>
        <Button variant="ghost" size="icon" onClick={() => setShowEdit(true)}>
          <Pencil className="w-4 h-4" />
        </Button>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <GalleryGrid photos={albumPhotos} onPhotoClick={setSelectedPhoto} />
      </div>
      {selectedPhoto && (
        <PhotoViewer
          photo={selectedPhoto}
          photos={albumPhotos}
          onClose={() => setSelectedPhoto(null)}
          onNavigate={setSelectedPhoto}
        />
      )}
      <AlbumModal
        open={showEdit}
        onClose={() => setShowEdit(false)}
        onSave={(name) => { setAlbumName(name); toast.success('Álbum renomeado!') }}
        initialName={albumName}
        title="Renomear álbum"
      />
    </div>
  )
}

'use client'
import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import TopBar from '@/components/layout/TopBar'
import AlbumCard from '@/components/albums/AlbumCard'
import AlbumModal from '@/components/albums/AlbumModal'
import type { Album } from '@/types'
import { MOCK_ALBUMS } from '@/lib/mock-data'
import { toast } from 'sonner'

export default function AlbumsPage() {
  const [albums, setAlbums] = useState<Album[]>(MOCK_ALBUMS)
  const [showModal, setShowModal] = useState(false)

  function handleCreate(name: string) {
    const newAlbum: Album = {
      id: `album-${Date.now()}`,
      user_id: 'u1',
      name,
      cover_photo_id: null,
      created_at: new Date().toISOString(),
      photo_count: 0,
    }
    setAlbums(prev => [newAlbum, ...prev])
    toast.success(`Álbum "${name}" criado!`)
  }

  return (
    <div className="flex flex-col h-screen">
      <TopBar title="Álbuns" />
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <p className="text-sm text-muted-foreground">{albums.length} álbuns</p>
        <Button size="sm" onClick={() => setShowModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Novo álbum
        </Button>
      </div>
      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {albums.map(album => <AlbumCard key={album.id} album={album} />)}
        </div>
      </div>
      <AlbumModal open={showModal} onClose={() => setShowModal(false)} onSave={handleCreate} />
    </div>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import type { Album } from '@/types'
import { Images } from 'lucide-react'

interface AlbumCardProps {
  album: Album
}

export default function AlbumCard({ album }: AlbumCardProps) {
  return (
    <Link href={`/albums/${album.id}`} className="group block">
      <div className="relative aspect-square rounded-xl overflow-hidden bg-secondary">
        {album.cover_photo ? (
          <Image
            src={album.cover_photo.thumbnail_path}
            alt={album.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <Images className="w-12 h-12 text-muted-foreground" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <p className="text-white font-medium text-sm truncate">{album.name}</p>
          <p className="text-white/60 text-xs">{album.photo_count ?? 0} fotos</p>
        </div>
      </div>
    </Link>
  )
}

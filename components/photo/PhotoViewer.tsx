'use client'
import { useEffect, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, MapPin, Tag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { Photo } from '@/types'
import { getLocationLabel, formatFileSize } from '@/lib/image-utils'

interface PhotoViewerProps {
  photo: Photo
  photos: Photo[]
  onClose: () => void
  onNavigate: (photo: Photo) => void
}

export default function PhotoViewer({ photo, photos, onClose, onNavigate }: PhotoViewerProps) {
  const currentIndex = photos.findIndex(p => p.id === photo.id)

  const goNext = useCallback(() => {
    if (currentIndex < photos.length - 1) onNavigate(photos[currentIndex + 1])
  }, [currentIndex, photos, onNavigate])

  const goPrev = useCallback(() => {
    if (currentIndex > 0) onNavigate(photos[currentIndex - 1])
  }, [currentIndex, photos, onNavigate])

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') goNext()
      if (e.key === 'ArrowLeft') goPrev()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose, goNext, goPrev])

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] bg-black/95 flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Info panel */}
        <div className="w-72 flex-shrink-0 border-r border-white/10 flex flex-col p-4 gap-4 overflow-y-auto">
          <div>
            <p className="text-sm font-medium text-white truncate">{photo.filename}</p>
            <p className="text-xs text-white/50 mt-1">{formatFileSize(photo.size_bytes)}</p>
            <p className="text-xs text-white/50">{photo.width} × {photo.height}px</p>
          </div>

          {photo.ai_description && (
            <div>
              <p className="text-xs text-white/40 mb-1 uppercase tracking-wide">Descrição IA</p>
              <p className="text-sm text-white/80 leading-relaxed">{photo.ai_description}</p>
            </div>
          )}

          {photo.ai_location_type && (
            <div>
              <p className="text-xs text-white/40 mb-1 uppercase tracking-wide">Local</p>
              <Badge variant="secondary" className="flex items-center gap-1 w-fit">
                <MapPin className="w-3 h-3" />
                {getLocationLabel(photo.ai_location_type)}
              </Badge>
            </div>
          )}

          {photo.tags.length > 0 && (
            <div>
              <p className="text-xs text-white/40 mb-2 uppercase tracking-wide">Tags</p>
              <div className="flex flex-wrap gap-1">
                {photo.tags.map(tag => (
                  <Badge key={tag.id} variant="outline" className="text-xs">
                    <Tag className="w-3 h-3 mr-1" />
                    {tag.name}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {photo.people.length > 0 && (
            <div>
              <p className="text-xs text-white/40 mb-2 uppercase tracking-wide">Pessoas</p>
              <div className="flex gap-2 flex-wrap">
                {photo.people.map(person => (
                  <div key={person.id} className="flex items-center gap-2">
                    <Image src={person.thumbnail_path} alt={person.label} width={32} height={32} className="rounded-full object-cover" />
                    <span className="text-xs text-white/70">{person.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Image area */}
        <div className="flex-1 relative flex items-center justify-center">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 text-white hover:bg-white/10 z-10"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </Button>

          {currentIndex > 0 && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10"
              onClick={goPrev}
            >
              <ChevronLeft className="w-6 h-6" />
            </Button>
          )}

          {currentIndex < photos.length - 1 && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/10"
              onClick={goNext}
            >
              <ChevronRight className="w-6 h-6" />
            </Button>
          )}

          <div
            className="relative max-w-[calc(100%-6rem)] max-h-[calc(100vh-4rem)]"
            style={{ aspectRatio: `${photo.width > 0 ? photo.width : 4}/${photo.height > 0 ? photo.height : 3}` }}
          >
            <Image
              src={photo.storage_path}
              alt={photo.filename}
              fill
              sizes="(max-width: 1200px) 100vw, 80vw"
              className="object-contain"
              priority
            />
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-white/40">
            {currentIndex + 1} / {photos.length}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

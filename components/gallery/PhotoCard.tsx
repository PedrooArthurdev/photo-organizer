'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import type { Photo } from '@/types'
import { getLocationLabel } from '@/lib/image-utils'
import { MapPin } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PhotoCardProps {
  photo: Photo
  onClick?: (photo: Photo) => void
  className?: string
}

export default function PhotoCard({ photo, onClick, className }: PhotoCardProps) {
  return (
    <motion.div
      className={cn('relative group cursor-pointer overflow-hidden rounded-lg bg-secondary', className)}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      onClick={() => onClick?.(photo)}
    >
      <div className="relative w-full" style={{ paddingBottom: photo.width > 0 ? `${(photo.height / photo.width) * 100}%` : '75%' }}>
        <Image
          src={photo.thumbnail_path}
          alt={photo.filename}
          fill
          sizes="(max-width: 768px) 50vw, 33vw"
          className="object-cover transition-opacity"
        />
      </div>

      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2">
        {photo.ai_location_type && (
          <span className="inline-flex items-center gap-1 text-xs text-white bg-black/50 rounded-full px-2 py-0.5 w-fit">
            <MapPin className="w-3 h-3" />
            {getLocationLabel(photo.ai_location_type)}
          </span>
        )}
        {photo.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-1">
            {photo.tags.slice(0, 2).map(tag => (
              <span key={tag.id} className="text-xs text-white bg-primary/60 rounded-full px-2 py-0.5">
                #{tag.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

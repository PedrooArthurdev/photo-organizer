'use client'
import type { Photo } from '@/types'

interface DropZoneProps {
  onClose: () => void
  onUploadComplete: (photos: Photo[]) => void
}

export default function DropZone({ onClose }: DropZoneProps) {
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center">
      <div className="bg-card p-8 rounded-xl">
        <p>Upload em breve...</p>
        <button onClick={onClose}>Fechar</button>
      </div>
    </div>
  )
}

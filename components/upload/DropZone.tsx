'use client'
import { useState, useCallback, useRef, useEffect } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import UploadProgress from './UploadProgress'
import type { Photo, UploadItem } from '@/types'
import { toast } from 'sonner'

interface DropZoneProps {
  onClose: () => void
  onUploadComplete: (photos: Photo[]) => void
}

const ACCEPTED = { 'image/jpeg': [], 'image/png': [], 'image/webp': [], 'image/heic': [] }
const MAX_SIZE = 20 * 1024 * 1024

export default function DropZone({ onClose, onUploadComplete }: DropZoneProps) {
  const [items, setItems] = useState<UploadItem[]>([])
  const [uploading, setUploading] = useState(false)
  const blobUrlsRef = useRef<string[]>([])

  useEffect(() => {
    const urls = blobUrlsRef.current
    return () => {
      urls.forEach(url => URL.revokeObjectURL(url))
    }
  }, [])

  const onDrop = useCallback((accepted: File[]) => {
    setItems(accepted.map(file => ({ file, progress: 0, status: 'pending' as const })))
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED,
    maxSize: MAX_SIZE,
    onDropRejected: (rejections) => {
      rejections.forEach(r => toast.error(`${r.file.name}: ${r.errors[0].message}`))
    },
  })

  async function handleUpload() {
    if (items.length === 0) return
    setUploading(true)

    const newPhotos: Photo[] = []

    for (let i = 0; i < items.length; i++) {
      setItems(prev => prev.map((it, idx) => idx === i ? { ...it, status: 'uploading' } : it))

      for (let p = 0; p <= 100; p += 20) {
        await new Promise(r => setTimeout(r, 80))
        setItems(prev => prev.map((it, idx) => idx === i ? { ...it, progress: p } : it))
      }

      const preview = URL.createObjectURL(items[i].file)
      blobUrlsRef.current.push(preview)
      newPhotos.push({
        id: `upload-${Date.now()}-${i}`,
        user_id: 'u1',
        storage_path: preview,
        thumbnail_path: preview,
        filename: items[i].file.name,
        size_bytes: items[i].file.size,
        width: 1200,
        height: 800,
        taken_at: new Date().toISOString(),
        created_at: new Date().toISOString(),
        ai_description: null,
        ai_location_type: null,
        ai_processed_at: null,
        tags: [],
        albums: [],
        people: [],
      })

      setItems(prev => prev.map((it, idx) => idx === i ? { ...it, status: 'done', progress: 100 } : it))
    }

    toast.success(`${newPhotos.length} foto${newPhotos.length > 1 ? 's' : ''} adicionada${newPhotos.length > 1 ? 's' : ''}!`)
    setUploading(false)
    onUploadComplete(newPhotos)
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Upload de Fotos</DialogTitle>
        </DialogHeader>

        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors ${
            isDragActive ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
          }`}
        >
          <input {...getInputProps()} />
          <Upload className="w-10 h-10 mx-auto mb-3 text-muted-foreground" />
          <p className="text-sm font-medium">Arraste e solte suas fotos aqui</p>
          <p className="text-xs text-muted-foreground mt-1">JPG, PNG, WEBP, HEIC · Máx. 20 MB por arquivo</p>
          <Button variant="outline" size="sm" className="mt-4">Selecionar arquivos</Button>
        </div>

        {items.length > 0 && (
          <div className="mt-2">
            <p className="text-sm text-muted-foreground mb-2">{items.length} arquivo{items.length > 1 ? 's' : ''} selecionado{items.length > 1 ? 's' : ''}</p>
            <UploadProgress items={items} />
          </div>
        )}

        <div className="flex gap-2 justify-end mt-2">
          <Button variant="outline" onClick={onClose} disabled={uploading}>Cancelar</Button>
          <Button onClick={handleUpload} disabled={items.length === 0 || uploading}>
            {uploading ? 'Enviando...' : 'Fazer upload'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

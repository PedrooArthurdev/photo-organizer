'use client'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'

interface AlbumModalProps {
  open: boolean
  onClose: () => void
  onSave: (name: string) => void
  initialName?: string
  title?: string
}

export default function AlbumModal({ open, onClose, onSave, initialName = '', title = 'Novo Álbum' }: AlbumModalProps) {
  const [name, setName] = useState(initialName)

  useEffect(() => {
    if (open) setName(initialName)
  }, [open, initialName])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    onSave(name.trim())
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-sm">
        <DialogHeader><DialogTitle>{title}</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="album-name">Nome do álbum</Label>
            <Input
              id="album-name"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Ex: Férias 2024"
              autoFocus
            />
          </div>
          <div className="flex gap-2 justify-end">
            <Button variant="outline" type="button" onClick={onClose}>Cancelar</Button>
            <Button type="submit" disabled={!name.trim()}>Salvar</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}

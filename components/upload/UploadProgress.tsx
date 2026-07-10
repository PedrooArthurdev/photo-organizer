import type { UploadItem } from '@/types'
import { Progress } from '@/components/ui/progress'
import { CheckCircle, XCircle, Loader2 } from 'lucide-react'

interface UploadProgressProps {
  items: UploadItem[]
}

export default function UploadProgress({ items }: UploadProgressProps) {
  return (
    <div className="space-y-2 max-h-48 overflow-y-auto">
      {items.map((item, i) => (
        <div key={`${item.file.name}-${item.file.size}-${i}`} className="flex items-center gap-3">
          {item.status === 'done' && <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />}
          {item.status === 'error' && <XCircle className="w-4 h-4 text-destructive flex-shrink-0" />}
          {(item.status === 'uploading' || item.status === 'pending') && (
            <Loader2 className="w-4 h-4 text-primary animate-spin flex-shrink-0" />
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm truncate">{item.file.name}</p>
            {item.status === 'uploading' && <Progress value={item.progress} className="h-1 mt-1" />}
            {item.status === 'error' && <p className="text-xs text-destructive">{item.error}</p>}
          </div>
        </div>
      ))}
    </div>
  )
}

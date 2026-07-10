const LOCATION_LABELS: Record<string, string> = {
  beach: 'Praia',
  mountain: 'Montanha',
  urban: 'Cidade',
  indoor: 'Interior',
  forest: 'Floresta',
  restaurant: 'Restaurante',
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function getAspectRatio(width: number, height: number): 'landscape' | 'portrait' | 'square' {
  if (width > height) return 'landscape'
  if (height > width) return 'portrait'
  return 'square'
}

export function getLocationLabel(type: string | null): string {
  if (!type) return 'Local desconhecido'
  return LOCATION_LABELS[type] ?? 'Local desconhecido'
}

export function groupPhotosByMonth(photos: { taken_at: string; [key: string]: unknown }[]) {
  return photos.reduce<Record<string, typeof photos>>((acc, photo) => {
    const key = photo.taken_at.slice(0, 7) // "YYYY-MM"
    if (!acc[key]) acc[key] = []
    acc[key].push(photo)
    return acc
  }, {})
}

export function formatMonthYear(yearMonth: string): string {
  const [year, month] = yearMonth.split('-')
  const date = new Date(Number(year), Number(month) - 1)
  return date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
}

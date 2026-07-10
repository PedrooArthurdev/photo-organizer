import { formatFileSize, getAspectRatio, getLocationLabel, groupPhotosByMonth, formatMonthYear } from '@/lib/image-utils'

test('formatFileSize converte bytes para string legível', () => {
  expect(formatFileSize(500)).toBe('500 B')
  expect(formatFileSize(1024)).toBe('1.0 KB')
  expect(formatFileSize(1_500_000)).toBe('1.4 MB')
})

test('getAspectRatio classifica a orientação da foto', () => {
  expect(getAspectRatio(1200, 800)).toBe('landscape')
  expect(getAspectRatio(800, 1200)).toBe('portrait')
  expect(getAspectRatio(800, 800)).toBe('square')
})

test('getLocationLabel retorna rótulo legível', () => {
  expect(getLocationLabel('beach')).toBe('Praia')
  expect(getLocationLabel('mountain')).toBe('Montanha')
  expect(getLocationLabel('urban')).toBe('Cidade')
  expect(getLocationLabel('unknown')).toBe('Local desconhecido')
})

test('groupPhotosByMonth agrupa fotos por mês', () => {
  const photos = [
    { taken_at: '2024-01-15T10:00:00Z', id: '1' },
    { taken_at: '2024-01-20T10:00:00Z', id: '2' },
    { taken_at: '2024-03-05T10:00:00Z', id: '3' },
  ]
  const groups = groupPhotosByMonth(photos)
  expect(Object.keys(groups)).toHaveLength(2)
  expect(groups['2024-01']).toHaveLength(2)
  expect(groups['2024-03']).toHaveLength(1)
})

test('formatMonthYear formata YYYY-MM para string legível', () => {
  const result = formatMonthYear('2024-01')
  expect(result).toMatch(/janeiro/i)
  expect(result).toMatch(/2024/)
})

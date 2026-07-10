import { formatFileSize, getAspectRatio, getLocationLabel } from '@/lib/image-utils'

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

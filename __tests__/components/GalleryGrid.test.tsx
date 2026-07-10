import { render, screen } from '@testing-library/react'
import GalleryGrid from '@/components/gallery/GalleryGrid'
import { MOCK_PHOTOS } from '@/lib/mock-data'

test('renderiza o número correto de fotos', () => {
  render(<GalleryGrid photos={MOCK_PHOTOS.slice(0, 6)} />)
  const images = screen.getAllByRole('img')
  expect(images).toHaveLength(6)
})

test('renderiza mensagem quando não há fotos', () => {
  render(<GalleryGrid photos={[]} />)
  expect(screen.getByText(/nenhuma foto/i)).toBeInTheDocument()
})

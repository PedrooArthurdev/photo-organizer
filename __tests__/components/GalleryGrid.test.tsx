import { render, screen, fireEvent } from '@testing-library/react'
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

test('chama onPhotoClick quando uma foto é clicada', () => {
  const onPhotoClick = jest.fn()
  render(<GalleryGrid photos={MOCK_PHOTOS.slice(0, 1)} onPhotoClick={onPhotoClick} />)
  const container = screen.getByRole('img').closest('div')!
  fireEvent.click(container)
  expect(onPhotoClick).toHaveBeenCalledWith(MOCK_PHOTOS[0])
})

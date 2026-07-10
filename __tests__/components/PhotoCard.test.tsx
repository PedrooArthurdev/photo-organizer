import { render, screen, fireEvent } from '@testing-library/react'
import PhotoCard from '@/components/gallery/PhotoCard'
import { MOCK_PHOTOS } from '@/lib/mock-data'

const photo = MOCK_PHOTOS[0]

test('renderiza o filename da foto', () => {
  render(<PhotoCard photo={photo} />)
  expect(screen.getByRole('img')).toHaveAttribute('src', expect.stringContaining('picsum'))
})

test('chama onClick quando clicado', () => {
  const onClick = jest.fn()
  render(<PhotoCard photo={photo} onClick={onClick} />)
  const container = screen.getByRole('img').closest('div')!
  fireEvent.click(container)
  expect(onClick).toHaveBeenCalledWith(photo)
})

test('renderiza badge de localização quando ai_location_type existe', () => {
  render(<PhotoCard photo={photo} />)
  expect(screen.getByText('Praia')).toBeInTheDocument()
})

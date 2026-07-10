import { render, screen, fireEvent } from '@testing-library/react'
import TagInput from '@/components/tags/TagInput'

const suggestions = ['viagem', 'família', 'natureza']

test('renderiza as tags existentes', () => {
  render(<TagInput value={['viagem']} suggestions={suggestions} onChange={jest.fn()} />)
  expect(screen.getByText('viagem')).toBeInTheDocument()
})

test('chama onChange ao adicionar uma tag', () => {
  const onChange = jest.fn()
  render(<TagInput value={[]} suggestions={suggestions} onChange={onChange} />)
  const input = screen.getByPlaceholderText(/adicionar tag/i)
  fireEvent.change(input, { target: { value: 'família' } })
  fireEvent.keyDown(input, { key: 'Enter' })
  expect(onChange).toHaveBeenCalledWith(['família'])
})

test('chama onChange ao remover uma tag', () => {
  const onChange = jest.fn()
  render(<TagInput value={['viagem']} suggestions={suggestions} onChange={onChange} />)
  fireEvent.click(screen.getByLabelText('Remover viagem'))
  expect(onChange).toHaveBeenCalledWith([])
})

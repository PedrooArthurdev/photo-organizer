import { render, screen, fireEvent } from '@testing-library/react'

jest.mock('react-dropzone', () => ({
  useDropzone: () => ({
    getRootProps: () => ({}),
    getInputProps: () => ({}),
    isDragActive: false,
  }),
}))

jest.mock('@/components/ui/dialog', () => ({
  Dialog: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  DialogContent: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  DialogHeader: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  DialogTitle: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}))

jest.mock('@/components/ui/progress', () => ({
  Progress: ({ value }: { value: number }) => <div role="progressbar" aria-valuenow={value} />,
}))

jest.mock('sonner', () => ({
  toast: { success: jest.fn(), error: jest.fn() },
}))

import DropZone from '@/components/upload/DropZone'

test('renderiza a área de drop', () => {
  render(<DropZone onClose={jest.fn()} onUploadComplete={jest.fn()} />)
  expect(screen.getByText(/arraste e solte/i)).toBeInTheDocument()
})

test('chama onClose ao clicar em cancelar', () => {
  const onClose = jest.fn()
  render(<DropZone onClose={onClose} onUploadComplete={jest.fn()} />)
  fireEvent.click(screen.getByRole('button', { name: /cancelar/i }))
  expect(onClose).toHaveBeenCalled()
})

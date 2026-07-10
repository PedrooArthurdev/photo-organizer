import '@testing-library/jest-dom'
import React from 'react'

jest.mock('next/image', () => ({
  __esModule: true,
  default: (props: { src: string; alt: string; [key: string]: unknown }) =>
    React.createElement('img', { src: props.src, alt: props.alt }),
}))

jest.mock('framer-motion', () => ({
  motion: {
    div: (props: React.HTMLAttributes<HTMLDivElement>) =>
      React.createElement('div', { className: props.className, onClick: props.onClick }, props.children),
  },
  AnimatePresence: (props: { children: React.ReactNode }) => React.createElement(React.Fragment, null, props.children),
}))

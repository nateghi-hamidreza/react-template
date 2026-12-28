import { render, screen } from '@testing-library/react'
import App from './App.tsx'

test('renders the heading', () => {
  render(<App />)

  expect(screen.getByRole('heading', { name: 'React template' })).toBeInTheDocument()
})

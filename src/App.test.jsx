import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'

describe('App Component', () => {
  it('should render with Generate tab as default active view', () => {
    render(<App />)
    
    // Check that Generate tab is active (has active styling)
    const generateTab = screen.getByRole('tab', { name: /generate/i })
    expect(generateTab).toHaveAttribute('aria-selected', 'true')
    
    // Check that Generator component is rendered
    expect(screen.getByText(/generate qr code/i)).toBeInTheDocument()
  })

  it('should switch to Scan tab when clicked', () => {
    render(<App />)
    
    // Click on Scan tab
    const scanTab = screen.getByRole('tab', { name: /scan/i })
    fireEvent.click(scanTab)
    
    // Check that Scan tab is now active
    expect(scanTab).toHaveAttribute('aria-selected', 'true')
    
    // Check that Scanner component is rendered (use heading role for specificity)
    expect(screen.getByRole('heading', { name: /scan qr code/i })).toBeInTheDocument()
  })

  it('should switch back to Generate tab when clicked', () => {
    render(<App />)
    
    // First switch to Scan tab
    const scanTab = screen.getByRole('tab', { name: /scan/i })
    fireEvent.click(scanTab)
    
    // Then switch back to Generate tab
    const generateTab = screen.getByRole('tab', { name: /generate/i })
    fireEvent.click(generateTab)
    
    // Check that Generate tab is active again
    expect(generateTab).toHaveAttribute('aria-selected', 'true')
    
    // Check that Generator component is rendered
    expect(screen.getByText(/generate qr code/i)).toBeInTheDocument()
  })

  it('should render header with logo', () => {
    render(<App />)
    
    expect(screen.getByText(/qr-genie/i)).toBeInTheDocument()
  })
})

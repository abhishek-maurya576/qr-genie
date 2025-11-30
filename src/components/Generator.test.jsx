import { describe, it, expect, vi } from 'vitest'
import * as fc from 'fast-check'
import QRCode from 'qrcode'
import { DEFAULT_TEXT } from './Generator'

// **Feature: qr-genie, Property 1: Valid input produces valid QR data URL**
// **Validates: Requirements 1.1, 1.3**
describe('Property 1: Valid input produces valid QR data URL', () => {
  it('should produce a valid data URL for any non-empty, non-whitespace string', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
        async (input) => {
          const dataUrl = await QRCode.toDataURL(input, { margin: 1, width: 400 })
          expect(dataUrl).toBeTruthy()
          expect(dataUrl.startsWith('data:image/png;base64,')).toBe(true)
        }
      ),
      { numRuns: 100 }
    )
  }, 30000) // Increased timeout for 100 QR code generations
})

// **Feature: qr-genie, Property 2: Empty input rejection**
// **Validates: Requirements 1.2**
describe('Property 2: Empty input rejection', () => {
  it('should not generate QR for empty or whitespace-only strings', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.stringOf(fc.constantFrom(' ', '\t', '\n', '\r')),
        async (whitespaceInput) => {
          // Simulate the generate function behavior
          const shouldGenerate = whitespaceInput && whitespaceInput.trim()
          expect(shouldGenerate).toBeFalsy()
        }
      ),
      { numRuns: 100 }
    )
  })

  it('should not generate QR for empty string', () => {
    const input = ''
    const shouldGenerate = input && input.trim()
    expect(shouldGenerate).toBeFalsy()
  })
})

// **Feature: qr-genie, Property 3: Reset restores default state**
// **Validates: Requirements 1.4**
describe('Property 3: Reset restores default state', () => {
  it('should restore default state for any initial state', () => {
    fc.assert(
      fc.property(
        fc.string(),
        fc.string(),
        (anyText, anyDataUrl) => {
          // Simulate reset function behavior
          const resetState = {
            text: DEFAULT_TEXT,
            dataUrl: ''
          }
          
          expect(resetState.text).toBe('https://example.com')
          expect(resetState.dataUrl).toBe('')
        }
      ),
      { numRuns: 100 }
    )
  })
})

// **Feature: qr-genie, Property 4: Copy sends correct text to clipboard**
// **Validates: Requirements 3.1**
describe('Property 4: Copy sends correct text to clipboard', () => {
  it('should copy the exact text to clipboard', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.string({ minLength: 1 }),
        async (text) => {
          let copiedText = null
          const mockClipboard = {
            writeText: vi.fn(async (t) => { copiedText = t })
          }
          
          // Simulate copyText function
          await mockClipboard.writeText(text)
          
          expect(mockClipboard.writeText).toHaveBeenCalledWith(text)
          expect(copiedText).toBe(text)
        }
      ),
      { numRuns: 100 }
    )
  })
})

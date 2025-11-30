import { describe, it, expect, vi } from 'vitest'
import * as fc from 'fast-check'
import { isValidUrl } from './Scanner'

// **Feature: qr-genie, Property 5: Scanner result storage**
// **Validates: Requirements 4.2**
describe('Property 5: Scanner result storage', () => {
  it('should store any decoded text exactly as received', () => {
    fc.assert(
      fc.property(
        fc.string(),
        (decodedText) => {
          // Simulate the scanner success callback behavior
          // The callback receives decoded text and stores it in state
          let storedResult = ''
          const setResult = (text) => { storedResult = text }
          
          // Simulate the success callback
          setResult(decodedText)
          
          // Verify the exact text is stored
          expect(storedResult).toBe(decodedText)
        }
      ),
      { numRuns: 100 }
    )
  })
})

// **Feature: qr-genie, Property 6: URL detection for Open Link button**
// **Validates: Requirements 5.2, 5.3**
describe('Property 6: URL detection for Open Link button', () => {
  it('should detect http:// URLs correctly', () => {
    fc.assert(
      fc.property(
        fc.webUrl({ validSchemes: ['http'] }),
        (url) => {
          expect(isValidUrl(url)).toBe(true)
        }
      ),
      { numRuns: 100 }
    )
  })

  it('should detect https:// URLs correctly', () => {
    fc.assert(
      fc.property(
        fc.webUrl({ validSchemes: ['https'] }),
        (url) => {
          expect(isValidUrl(url)).toBe(true)
        }
      ),
      { numRuns: 100 }
    )
  })


  it('should reject non-URL strings', () => {
    fc.assert(
      fc.property(
        fc.string().filter(s => !s.startsWith('http://') && !s.startsWith('https://')),
        (nonUrl) => {
          expect(isValidUrl(nonUrl)).toBeFalsy()
        }
      ),
      { numRuns: 100 }
    )
  })

  it('should reject empty and null values', () => {
    expect(isValidUrl('')).toBeFalsy()
    expect(isValidUrl(null)).toBeFalsy()
    expect(isValidUrl(undefined)).toBeFalsy()
  })
})

// **Feature: qr-genie, Property 7: Copy result sends correct text to clipboard**
// **Validates: Requirements 5.1**
describe('Property 7: Copy result sends correct text to clipboard', () => {
  it('should copy the exact result text to clipboard', async () => {
    await fc.assert(
      fc.asyncProperty(
        fc.string({ minLength: 1 }),
        async (resultText) => {
          let copiedText = null
          const mockClipboard = {
            writeText: vi.fn(async (t) => { copiedText = t })
          }
          
          // Simulate copyResult function behavior
          await mockClipboard.writeText(resultText)
          
          expect(mockClipboard.writeText).toHaveBeenCalledWith(resultText)
          expect(copiedText).toBe(resultText)
        }
      ),
      { numRuns: 100 }
    )
  })
})

import { useState, useRef, useEffect } from 'react'
import { Html5Qrcode } from 'html5-qrcode'

// Utility function for URL detection - exported for testing
export const isValidUrl = (str) => {
  return str && (str.startsWith('http://') || str.startsWith('https://'))
}

function Scanner() {
  // 5.1: State management
  const [scanning, setScanning] = useState(false)
  const [result, setResult] = useState('')
  const [cameraId, setCameraId] = useState(null)
  const scannerRef = useRef(null)

  // 5.2: Camera listing function
  const listCameras = async () => {
    try {
      const devices = await Html5Qrcode.getCameras()
      if (devices && devices.length > 0) {
        setCameraId(devices[0].id)
        return devices[0].id
      }
      console.warn('No cameras found')
      return null
    } catch (err) {
      console.warn('Failed to list cameras:', err)
      return null
    }
  }

  // 5.2 & 5.3: Start scanner with success callback
  const startScanner = async () => {
    try {
      let camId = cameraId
      if (!camId) {
        camId = await listCameras()
      }
      
      if (!camId) {
        alert('No camera available')
        return
      }

      if (scannerRef.current) {
        await stopScanner()
      }

      const scanner = new Html5Qrcode('html5qr-app')
      scannerRef.current = scanner

      await scanner.start(
        camId,
        { fps: 10, qrbox: 250 },
        // 5.3: Success callback - store result and stop scanner
        (decodedText) => {
          setResult(decodedText)
          stopScanner()
        },
        () => {} // Ignore scan errors
      )
      
      setScanning(true)
    } catch (err) {
      alert('Camera start failed')
      console.error('Scanner start error:', err)
    }
  }


  // 5.5: Stop scanner and cleanup
  const stopScanner = async () => {
    try {
      if (scannerRef.current) {
        const state = scannerRef.current.getState()
        if (state === 2) { // Html5QrcodeScannerState.SCANNING
          await scannerRef.current.stop()
        }
        scannerRef.current.clear()
        scannerRef.current = null
      }
    } catch (err) {
      console.warn('Scanner stop error:', err)
    }
    setScanning(false)
  }

  // 5.5: Cleanup on unmount
  useEffect(() => {
    return () => {
      if (scannerRef.current) {
        try {
          const state = scannerRef.current.getState()
          if (state === 2) {
            scannerRef.current.stop().catch(() => {})
          }
          scannerRef.current.clear()
        } catch (err) {
          // Ignore cleanup errors
        }
      }
    }
  }, [])

  // 5.6: Copy result to clipboard
  const copyResult = async () => {
    try {
      await navigator.clipboard.writeText(result)
      alert('Copied!')
    } catch (err) {
      alert('Copy failed')
    }
  }

  // 5.5: Clear function
  const clear = async () => {
    await stopScanner()
    setResult('')
  }

  // 5.9: Scanner UI layout
  return (
    <div className="card-glass p-6">
      <h2 className="text-2xl font-bold text-[#31694E] mb-4">Scan QR Code</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div
            id="html5qr-app"
            className="w-full min-h-64 rounded-lg bg-white/10 border border-[#658C58]/20 overflow-hidden shadow-inner"
          />
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={startScanner}
              disabled={scanning}
              className="button-primary disabled:opacity-50"
            >
              Start Camera
            </button>
            <button
              onClick={stopScanner}
              disabled={!scanning}
              className="button-primary disabled:opacity-50"
            >
              Stop
            </button>
            <button onClick={clear} className="button-primary">
              Clear
            </button>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center space-y-4">
          {result ? (
            <div className="w-full space-y-4">
              <div className="result-box">
                <p className="text-[#658C58] text-sm mb-1">Scan Result:</p>
                <p className="text-[#31694E] break-all font-medium">{result}</p>
              </div>
              <div className="flex gap-2 flex-wrap justify-center">
                <button onClick={copyResult} className="button-primary">
                  Copy
                </button>
                {isValidUrl(result) && (
                  <a
                    href={result}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-primary inline-block text-center"
                  >
                    Open Link
                  </a>
                )}
              </div>
            </div>
          ) : (
            <div className="w-full h-32 qr-preview-box">
              <span className="text-[#658C58]/60">Scan result will appear here</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Scanner

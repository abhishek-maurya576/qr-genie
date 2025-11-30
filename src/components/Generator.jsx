import { useState } from 'react'
import QRCode from 'qrcode'

const DEFAULT_TEXT = 'https://example.com'

function Generator() {
  const [text, setText] = useState(DEFAULT_TEXT)
  const [dataUrl, setDataUrl] = useState('')

  const generate = async () => {
    if (!text || !text.trim()) {
      return
    }
    try {
      const url = await QRCode.toDataURL(text, { margin: 1, width: 400 })
      setDataUrl(url)
    } catch (err) {
      alert('Failed to generate QR')
    }
  }

  const download = () => {
    if (!dataUrl) return
    const a = document.createElement('a')
    a.href = dataUrl
    a.download = 'qr-genie.png'
    a.click()
  }

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(text)
      alert('Copied!')
    } catch (err) {
      alert('Copy failed')
    }
  }

  const reset = () => {
    setText(DEFAULT_TEXT)
    setDataUrl('')
  }

  return (
    <div className="card-glass p-6">
      <h2 className="text-2xl font-bold text-[#31694E] mb-4">Generate QR Code</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text or URL"
            className="w-full h-32 p-3 rounded-lg bg-white/15 text-[#31694E] placeholder-[#658C58]/50 border border-[#658C58]/25 focus:outline-none focus:border-[#658C58]/50 focus:bg-white/25 resize-none transition-all duration-200"
          />
          <div className="flex gap-2 flex-wrap">
            <button onClick={generate} className="button-primary">
              Generate
            </button>
            <button onClick={copyText} className="button-primary">
              Copy
            </button>
            <button onClick={reset} className="button-primary">
              Reset
            </button>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center space-y-4">
          {dataUrl ? (
            <>
              <img src={dataUrl} alt="QR Code" className="rounded-lg" />
              <div className="flex gap-2 flex-wrap justify-center">
                <button onClick={download} className="button-primary">
                  Download PNG
                </button>
                <a
                  href={dataUrl}
                  download="qr-genie.png"
                  className="button-primary inline-block text-center"
                >
                  Direct Download
                </a>
              </div>
            </>
          ) : (
            <div className="w-64 h-64 qr-preview-box">
              <span className="text-[#658C58]/60">QR Preview</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export { DEFAULT_TEXT }
export default Generator

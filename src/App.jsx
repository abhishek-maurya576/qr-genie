import { useState } from 'react'
import Generator from './components/Generator'
import Scanner from './components/Scanner'

function App() {
  const [tab, setTab] = useState('generate')

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header with logo and navigation */}
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-[#31694E] mb-2 drop-shadow-lg">
            ✨ QR-Genie
          </h1>
          <p className="text-[#658C58] text-lg">
            Generate & Scan QR codes instantly
          </p>
        </header>

        {/* Tab Navigation */}
        <nav className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setTab('generate')}
            className={`tab-button ${
              tab === 'generate' ? 'tab-button-active' : 'tab-button-inactive'
            }`}
            aria-selected={tab === 'generate'}
            role="tab"
          >
            Generate
          </button>
          <button
            onClick={() => setTab('scan')}
            className={`tab-button ${
              tab === 'scan' ? 'tab-button-active' : 'tab-button-inactive'
            }`}
            aria-selected={tab === 'scan'}
            role="tab"
          >
            Scan
          </button>
        </nav>

        {/* Content Area */}
        <main role="tabpanel">
          {tab === 'generate' ? <Generator /> : <Scanner />}
        </main>
      </div>
    </div>
  )
}

export default App

import { useState } from 'react'
import Converter from './components/Converter.jsx'
import AddonToAPRTable from './components/AddonToAPRTable.jsx'
import APRToAddonTable from './components/APRToAddonTable.jsx'

const TABS = [
  { id: 'converter',     label: '⇄  Converter' },
  { id: 'addon-to-apr',  label: 'Add-on → APR Table' },
  { id: 'apr-to-addon',  label: 'APR → Add-on Table' },
]

export default function App() {
  const [tab, setTab] = useState('converter')

  return (
    <div>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #1a3a6b 0%, #2563eb 100%)',
        borderRadius: 16,
        padding: '28px 32px 20px',
        marginBottom: 24,
        color: '#fff',
      }}>
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 2, opacity: 0.7, textTransform: 'uppercase', marginBottom: 6 }}>
          Tonik Bank · Loans Product
        </div>
        <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 6 }}>
          APR ↔ Monthly Add-on Rate Converter
        </h1>
        <p style={{ fontSize: 13, opacity: 0.8 }}>
          EMI = Principal × (1 + Add-on × n) / n &nbsp;|&nbsp; APR = RATE(n, −EMI, Principal) × 12
        </p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 20 }}>
        {TABS.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              padding: '9px 20px',
              borderRadius: 8,
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'inherit',
              fontSize: 13,
              fontWeight: 600,
              background: tab === t.id ? '#2563eb' : '#fff',
              color: tab === t.id ? '#fff' : '#4a5568',
              boxShadow: tab === t.id ? '0 2px 8px rgba(37,99,235,0.3)' : '0 1px 3px rgba(0,0,0,0.08)',
              transition: 'all 0.15s',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {tab === 'converter'    && <Converter />}
      {tab === 'addon-to-apr' && <AddonToAPRTable />}
      {tab === 'apr-to-addon' && <APRToAddonTable />}

      <p style={{ textAlign: 'center', fontSize: 11, color: '#a0aec0', marginTop: 32 }}>
        Tonik Bank · Internal Tool · {new Date().getFullYear()}
      </p>
    </div>
  )
}

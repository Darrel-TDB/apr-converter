import { addonToAPR } from './calc.js'

const TENORS = [3, 4, 5, 6, 8, 10, 12, 13, 14, 15, 16, 17, 18, 24, 30, 36, 48, 60]
const ADDON_RATES = [
  0.005, 0.0075, 0.01, 0.0125, 0.015, 0.0175, 0.02,
  0.0225, 0.025, 0.0275, 0.03, 0.035, 0.04, 0.045, 0.05, 0.055, 0.06, 0.065, 0.07
]

const PRINCIPAL = 10000

function heatColor(apr) {
  // Low APR (0.2) → green, High APR (1.5+) → red
  const t = Math.min(Math.max((apr - 0.2) / 1.3, 0), 1)
  const r = Math.round(240 * t + 220 * (1 - t))
  const g = Math.round(100 * t + 240 * (1 - t))
  const b = Math.round(80 * t + 200 * (1 - t))
  return `rgb(${r},${g},${b})`
}

export default function AddonToAPRTable() {
  return (
    <div>
      <div style={{
        background: '#fff',
        borderRadius: 14,
        padding: '20px 24px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
        marginBottom: 16,
      }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>Monthly Add-on Rate → APR</h2>
        <p style={{ fontSize: 12, color: '#718096' }}>
          Principal = ₱10,000 &nbsp;|&nbsp; Formula: EMI = Principal × (1 + Add-on × n) / n &nbsp;|&nbsp; APR = RATE(n, −EMI, Principal) × 12
        </p>
      </div>

      <div style={{ overflowX: 'auto', borderRadius: 12, boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%', background: '#fff', fontSize: 12 }}>
          <thead>
            <tr>
              <th style={{
                background: '#1a3a6b', color: '#fff', padding: '10px 14px',
                textAlign: 'left', fontWeight: 700, whiteSpace: 'nowrap',
                position: 'sticky', left: 0, zIndex: 2,
              }}>
                Monthly Add-on
              </th>
              {TENORS.map(t => (
                <th key={t} style={{
                  background: '#2563eb', color: '#fff', padding: '10px 12px',
                  textAlign: 'center', fontWeight: 600, whiteSpace: 'nowrap', minWidth: 70,
                }}>
                  {t}M
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ADDON_RATES.map((addon, ri) => {
              const isAlt = ri % 2 === 1
              return (
                <tr key={addon}>
                  <td style={{
                    padding: '8px 14px', fontWeight: 700, color: '#1d4ed8',
                    background: '#fffdf0', whiteSpace: 'nowrap',
                    position: 'sticky', left: 0, zIndex: 1,
                    borderBottom: '1px solid #e2e8f0',
                  }}>
                    {(addon * 100).toFixed(3)}%
                  </td>
                  {TENORS.map(tenor => {
                    const { apr } = addonToAPR(PRINCIPAL, tenor, addon)
                    const bg = heatColor(apr)
                    return (
                      <td key={tenor} style={{
                        padding: '8px 10px', textAlign: 'center',
                        background: bg, fontWeight: 600, color: '#1a202c',
                        borderBottom: '1px solid rgba(0,0,0,0.05)',
                      }}>
                        {(apr * 100).toFixed(2)}%
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 12, fontSize: 11, color: '#718096' }}>
        <div style={{ width: 40, height: 12, background: 'linear-gradient(to right, rgb(220,240,200), rgb(240,100,80))', borderRadius: 4 }} />
        <span>Lower APR → Higher APR</span>
      </div>
    </div>
  )
}

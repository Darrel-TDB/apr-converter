import { aprToAddon } from './calc.js'

const TENORS = [3, 4, 5, 6, 8, 10, 12, 13, 14, 15, 16, 17, 18, 24, 30, 36, 48, 60]
const APR_RATES = [
  0.20, 0.25, 0.30, 0.35, 0.40, 0.45, 0.50,
  0.55, 0.60, 0.65, 0.70, 0.75, 0.80, 0.85,
  0.90, 0.95, 1.00, 1.10, 1.20, 1.30, 1.40, 1.50
]

const PRINCIPAL = 10000

function heatColor(addon) {
  // Low add-on → green, high → red
  const t = Math.min(Math.max((addon - 0.005) / 0.065, 0), 1)
  const r = Math.round(240 * t + 220 * (1 - t))
  const g = Math.round(100 * t + 240 * (1 - t))
  const b = Math.round(80 * t + 200 * (1 - t))
  return `rgb(${r},${g},${b})`
}

export default function APRToAddonTable() {
  return (
    <div>
      <div style={{
        background: '#fff',
        borderRadius: 14,
        padding: '20px 24px',
        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
        marginBottom: 16,
      }}>
        <h2 style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>APR → Monthly Add-on Rate</h2>
        <p style={{ fontSize: 12, color: '#718096' }}>
          Principal = ₱10,000 &nbsp;|&nbsp; Formula: EMI = PMT(APR/12, n, −Principal) &nbsp;|&nbsp; Add-on = (EMI × n / Principal − 1) / n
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
                APR / Contractual Rate
              </th>
              {TENORS.map(t => (
                <th key={t} style={{
                  background: '#0f766e', color: '#fff', padding: '10px 12px',
                  textAlign: 'center', fontWeight: 600, whiteSpace: 'nowrap', minWidth: 70,
                }}>
                  {t}M
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {APR_RATES.map((apr, ri) => (
              <tr key={apr}>
                <td style={{
                  padding: '8px 14px', fontWeight: 700, color: '#0f766e',
                  background: '#f0fdfa', whiteSpace: 'nowrap',
                  position: 'sticky', left: 0, zIndex: 1,
                  borderBottom: '1px solid #e2e8f0',
                }}>
                  {(apr * 100).toFixed(2)}%
                </td>
                {TENORS.map(tenor => {
                  const { addonRate } = aprToAddon(PRINCIPAL, tenor, apr)
                  const bg = heatColor(addonRate)
                  return (
                    <td key={tenor} style={{
                      padding: '8px 10px', textAlign: 'center',
                      background: bg, fontWeight: 600, color: '#1a202c',
                      borderBottom: '1px solid rgba(0,0,0,0.05)',
                    }}>
                      {(addonRate * 100).toFixed(3)}%
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 12, fontSize: 11, color: '#718096' }}>
        <div style={{ width: 40, height: 12, background: 'linear-gradient(to right, rgb(220,240,200), rgb(240,100,80))', borderRadius: 4 }} />
        <span>Lower Add-on Rate → Higher Add-on Rate</span>
      </div>
    </div>
  )
}

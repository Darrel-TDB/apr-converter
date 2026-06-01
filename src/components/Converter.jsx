import { useState } from 'react'
import { addonToAPR, aprToAddon } from './calc.js'

const card = {
  background: '#fff',
  borderRadius: 14,
  padding: '24px 28px',
  boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
  flex: 1,
  minWidth: 300,
}

const labelStyle = {
  display: 'block',
  fontSize: 12,
  fontWeight: 600,
  color: '#4a5568',
  marginBottom: 6,
  textTransform: 'uppercase',
  letterSpacing: 0.5,
}

const inputStyle = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: 8,
  border: '1.5px solid #e2e8f0',
  fontSize: 15,
  fontFamily: 'inherit',
  outline: 'none',
  color: '#2563eb',
  fontWeight: 700,
  background: '#fffdf0',
  transition: 'border 0.15s',
}

const resultBox = (label, value, sub) => (
  <div style={{
    background: '#f0fdf4',
    border: '1.5px solid #bbf7d0',
    borderRadius: 10,
    padding: '12px 16px',
    marginBottom: 10,
  }}>
    <div style={{ fontSize: 11, fontWeight: 600, color: '#16a34a', textTransform: 'uppercase', letterSpacing: 0.5 }}>{label}</div>
    <div style={{ fontSize: 22, fontWeight: 700, color: '#15803d', marginTop: 2 }}>{value}</div>
    {sub && <div style={{ fontSize: 11, color: '#4ade80', marginTop: 2 }}>{sub}</div>}
  </div>
)

const fmt = (n, decimals = 2) =>
  isNaN(n) || !isFinite(n) ? '—' : n.toLocaleString('en-PH', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })

const fmtPct = (n, decimals = 4) =>
  isNaN(n) || !isFinite(n) ? '—' : (n * 100).toFixed(decimals) + '%'

export default function Converter() {
  const [a, setA] = useState({ principal: 10000, tenor: 12, addon: 6 })
  const [b, setB] = useState({ principal: 10000, tenor: 12, apr: 114.24 })

  const resA = addonToAPR(a.principal, a.tenor, a.addon / 100)
  const resB = aprToAddon(b.principal, b.tenor, b.apr / 100)

  const field = (label, value, onChange, suffix = '') => (
    <div style={{ marginBottom: 16 }}>
      <label style={labelStyle}>{label}</label>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <input
          type="number"
          value={value}
          onChange={e => onChange(parseFloat(e.target.value) || 0)}
          style={inputStyle}
          onFocus={e => e.target.style.border = '1.5px solid #2563eb'}
          onBlur={e => e.target.style.border = '1.5px solid #e2e8f0'}
        />
        {suffix && <span style={{ fontSize: 13, color: '#718096', whiteSpace: 'nowrap' }}>{suffix}</span>}
      </div>
    </div>
  )

  const sectionTitle = (num, title, color) => (
    <div style={{
      background: color,
      color: '#fff',
      borderRadius: 8,
      padding: '8px 14px',
      fontWeight: 700,
      fontSize: 13,
      marginBottom: 20,
    }}>
      {num} &nbsp;{title}
    </div>
  )

  return (
    <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>

      {/* LEFT: Add-on → APR */}
      <div style={card}>
        {sectionTitle('①', 'Monthly Add-on Rate  →  APR', '#1e40af')}

        {field('Loan Principal (PHP)', a.principal, v => setA({ ...a, principal: v }))}
        {field('Loan Tenor', a.tenor, v => setA({ ...a, tenor: v }), 'months')}
        {field('Monthly Add-on Rate', a.addon, v => setA({ ...a, addon: v }), '%')}

        <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0', margin: '20px 0' }} />

        {resultBox('Monthly Payment / EMI', `₱ ${fmt(resA.emi)}`, 'per month')}
        {resultBox('MIR (Effective Monthly Rate)', fmtPct(resA.mir), `RATE(${a.tenor}, −EMI, Principal)`)}
        {resultBox('APR = MIR × 12', fmtPct(resA.apr, 2), 'Annual Percentage Rate')}

        <div style={{ fontSize: 11, color: '#a0aec0', marginTop: 12, lineHeight: 1.6 }}>
          EMI = Principal × (1 + Add-on × n) / n<br />
          APR = RATE(n, −EMI, Principal) × 12
        </div>
      </div>

      {/* RIGHT: APR → Add-on */}
      <div style={card}>
        {sectionTitle('②', 'APR  →  Monthly Add-on Rate', '#0f766e')}

        {field('Loan Principal (PHP)', b.principal, v => setB({ ...b, principal: v }))}
        {field('Loan Tenor', b.tenor, v => setB({ ...b, tenor: v }), 'months')}
        {field('APR / Contractual Rate', b.apr, v => setB({ ...b, apr: v }), '%')}

        <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0', margin: '20px 0' }} />

        {resultBox('Monthly Payment / EMI', `₱ ${fmt(resB.emi)}`, 'per month')}
        {resultBox('MIR (= APR ÷ 12)', fmtPct(resB.mir), `${(b.apr / 12).toFixed(4)}% per month`)}
        {resultBox('Monthly Add-on Rate', fmtPct(resB.addonRate, 4), 'equivalent add-on rate')}

        <div style={{ fontSize: 11, color: '#a0aec0', marginTop: 12, lineHeight: 1.6 }}>
          EMI = PMT(APR/12, n, −Principal)<br />
          Add-on = (EMI × n / Principal − 1) / n
        </div>
      </div>

    </div>
  )
}

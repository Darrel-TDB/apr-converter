/**
 * Compute monthly interest rate via Newton-Raphson (same as Excel RATE)
 * given n periods, payment pmt, present value pv.
 */
export function rate(n, pmt, pv, guess = 0.1) {
  let r = guess
  for (let i = 0; i < 200; i++) {
    const f  = pv * Math.pow(1 + r, n) + pmt * (Math.pow(1 + r, n) - 1) / r
    const df = pv * n * Math.pow(1 + r, n - 1) +
               pmt * (n * r * Math.pow(1 + r, n - 1) - (Math.pow(1 + r, n) - 1)) / (r * r)
    const rNew = r - f / df
    if (Math.abs(rNew - r) < 1e-10) return rNew
    r = rNew
  }
  return r
}

/**
 * Excel PMT equivalent: periodic payment
 */
export function pmt(r, n, pv) {
  if (r === 0) return -pv / n
  return -pv * r / (1 - Math.pow(1 + r, -n))
}

/**
 * Add-on rate → APR
 */
export function addonToAPR(principal, tenor, addonRate) {
  const emi  = principal * (1 + addonRate * tenor) / tenor
  const mir  = rate(tenor, -emi, principal)
  const apr  = mir * 12
  return { emi, mir, apr }
}

/**
 * APR → Add-on rate
 */
export function aprToAddon(principal, tenor, apr) {
  const mir        = apr / 12
  const emi        = -pmt(mir, tenor, principal)   // negate: PMT returns negative (outflow)
  const addonRate  = (emi * tenor / principal - 1) / tenor
  return { emi, mir, addonRate }
}

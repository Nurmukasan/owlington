// top-level keys of PLATES (depth-aware: keys inside nested objects/arrays/calls are skipped)
import fs from 'fs'
const s = fs.readFileSync('plates.jsx', 'utf8')
const a = s.indexOf('export const PLATES = {') + 'export const PLATES = '.length, b = s.indexOf('export const ORDER')
const m = s.slice(a, b); let d = 0; const keys = []
for (let i = 0; i < m.length; i++) {
  const ch = m[i]
  if ('{[('.includes(ch)) d++
  else if ('}])'.includes(ch)) d--
  else if (d === 1 && /[A-Za-z_]/.test(ch) && !/[\w]/.test(m[i - 1] || '')) {
    const r = /^(\w+):/.exec(m.slice(i)); if (r) { keys.push(r[1]); i += r[0].length - 1 }
    else { const w = /^\w+/.exec(m.slice(i)); i += w[0].length - 1 }
  }
}
console.log(keys.join(' '))

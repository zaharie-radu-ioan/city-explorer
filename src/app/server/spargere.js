// Cat de repede pot fi incercate parolele, in functie de algoritmul cu care au fost pastrate.
// Se ruleaza din directorul server:  node spargere.js
import crypto from 'node:crypto'
import bcrypt from 'bcryptjs'

const PAROLA = 'laborator'

const ALGORITMI = [
  { nume: 'MD5', incercari: 200000, hash: (p) => crypto.createHash('md5').update(p).digest('hex') },
  { nume: 'SHA-256', incercari: 200000, hash: (p) => crypto.createHash('sha256').update(p).digest('hex') },
  { nume: 'bcrypt, cost 8', incercari: 40, hash: (p) => bcrypt.hashSync(p, 8) },
  { nume: 'bcrypt, cost 10', incercari: 20, hash: (p) => bcrypt.hashSync(p, 10) },
  { nume: 'bcrypt, cost 12', incercari: 8, hash: (p) => bcrypt.hashSync(p, 12) },
]

const DICTIONAR = 14_000_000

function durata(secunde) {
  if (secunde < 1) return `${(secunde * 1000).toFixed(0)} ms`
  if (secunde < 90) return `${secunde.toFixed(1)} s`
  if (secunde < 5400) return `${(secunde / 60).toFixed(1)} min`
  if (secunde < 86400) return `${(secunde / 3600).toFixed(1)} ore`
  if (secunde < 63072000) return `${(secunde / 86400).toFixed(1)} zile`
  return `${(secunde / 31536000).toFixed(0)} ani`
}

function masoara(a) {
  const inceput = process.hrtime.bigint()
  for (let i = 0; i < a.incercari; i += 1) {
    a.hash(`${PAROLA}${i}`)
  }
  return a.incercari / (Number(process.hrtime.bigint() - inceput) / 1e9)
}

console.log(`Parola încercată: "${PAROLA}". Un singur nucleu, fără placă video.`)

console.log('\n1. Cât de repede se încearcă parolele\n')
console.log('Algoritm          Parole/secundă      Listă de 14 mil.   Toate parolele de 8 litere')
console.log('-'.repeat(84))

const rate = {}

for (const a of ALGORITMI) {
  const rata = masoara(a)
  rate[a.nume] = rata
  console.log(
    a.nume.padEnd(18) +
    rata.toFixed(rata < 100 ? 1 : 0).padStart(14) +
    durata(DICTIONAR / rata).padStart(22) +
    durata(26 ** 8 / rata).padStart(29),
  )
}

console.log('\n2. Aceiași doi algoritmi, parole de lungimi diferite (numai litere mici)\n')
console.log('Lungime       Combinații             MD5           bcrypt, cost 10')
console.log('-'.repeat(84))

for (const lungime of [6, 8, 10]) {
  const combinatii = 26 ** lungime
  console.log(
    `${lungime} litere`.padEnd(14) +
    combinatii.toExponential(1).padStart(12) +
    durata(combinatii / rate['MD5']).padStart(16) +
    durata(combinatii / rate['bcrypt, cost 10']).padStart(26),
  )
}
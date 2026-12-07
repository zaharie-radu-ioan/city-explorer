// Exercitiul 1: conturile si tokenul, montat la /api/auth
import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { pool } from '../db.js'

const router = Router()

const COST = 10
const ESEC = 'Email sau parolă greșite.'

router.post('/inregistrare', async (req, res) => {
  const { email, parola } = req.body ?? {}

  if (typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ eroare: 'Emailul lipsește sau nu este valid.' })
  }

  if (typeof parola !== 'string' || parola.length < 8) {
    return res.status(400).json({ eroare: 'Parola trebuie să aibă cel puțin 8 caractere.' })
  }

  const emailCurat = email.trim().toLowerCase()
  const parolaHash = await bcrypt.hash(parola, COST)

  try {
    const [rezultat] = await pool.query(
      'INSERT INTO utilizatori (email, parola_hash) VALUES (?, ?)',
      [emailCurat, parolaHash],
    )

    res.status(201).json({ id: String(rezultat.insertId), email: emailCurat })
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ eroare: 'Există deja un cont cu acest email.' })
    }
    throw error
  }
})

router.post('/autentificare', async (req, res) => {
  const { email, parola } = req.body ?? {}

  if (typeof email !== 'string' || typeof parola !== 'string') {
    return res.status(401).json({ eroare: ESEC })
  }

  const [randuri] = await pool.query(
    'SELECT id, email, parola_hash FROM utilizatori WHERE email = ?',
    [email.trim().toLowerCase()],
  )
  const utilizator = randuri[0]

  // Acelasi mesaj si acelasi cod pentru email inexistent si parola gresita.
  const corecta = utilizator ? await bcrypt.compare(parola, utilizator.parola_hash) : false

  if (!corecta) {
    return res.status(401).json({ eroare: ESEC })
  }

  const token = jwt.sign(
    { sub: String(utilizator.id), email: utilizator.email },
    process.env.JWT_SECRET,
    { expiresIn: '2h' },
  )

  res.json({ token, email: utilizator.email })
})

export default router
import { useState } from 'react'
import { autentificare, inregistrare } from '../api/auth.js'

export default function PaginaAutentificare({ onIntrare, onVizitator }) {
  const [mod, setMod] = useState('intrare')
  const [email, setEmail] = useState('')
  const [parola, setParola] = useState('')
  const [eroare, setEroare] = useState(null)
  const [seTrimite, setSeTrimite] = useState(false)

  function schimbaModul(nou) {
    setMod(nou)
    setEroare(null)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setEroare(null)
    setSeTrimite(true)

    try {
      if (mod === 'cont-nou') {
        await inregistrare(email, parola)
      }

      const raspuns = await autentificare(email, parola)
      onIntrare(raspuns.token, raspuns.email)
    } catch (error) {
      setEroare(error.message)
    } finally {
      setSeTrimite(false)
    }
  }

  return (
    <main className="poarta">
      <h1>City Explorer</h1>
      <p className="subtitlu">Lista de destinații se vede de către oricine. Pentru a o modifica este nevoie de cont.</p>

      <div className="taburi">
        <button
          type="button"
          className={mod === 'intrare' ? 'activ' : ''}
          onClick={() => schimbaModul('intrare')}
        >
          Am deja cont
        </button>
        <button
          type="button"
          className={mod === 'cont-nou' ? 'activ' : ''}
          onClick={() => schimbaModul('cont-nou')}
        >
          Cont nou
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor="parola">Parolă</label>
        <input
          id="parola"
          name="parola"
          type="password"
          value={parola}
          onChange={(event) => setParola(event.target.value)}
          required
        />
        {mod === 'cont-nou' && <p className="indiciu">Cel puțin 8 caractere.</p>}

        {eroare && <p className="eroare">{eroare}</p>}

        <button type="submit" disabled={seTrimite}>
          {seTrimite ? 'Se trimite...' : mod === 'cont-nou' ? 'Creează contul' : 'Intră în cont'}
        </button>
      </form>

      <p className="separator">sau</p>

      <button type="button" className="vizitator" onClick={onVizitator}>
        Continuă ca vizitator
      </button>
      <p className="nota">Ca vizitator vezi lista, căutarea și statisticile, dar nu poți adăuga, marca sau șterge destinații.</p>
    </main>
  )
}
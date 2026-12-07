export default function DestinatieCard({ destinatie, onToggle, onSterge, autentificat }) {
  const { id, oras, tara, zile, vizitat } = destinatie

  return (
    <article className={vizitat ? 'card vizitat' : 'card'}>
      <h3>{oras}</h3>
      <p className="tara">{tara}</p>
      <p className="zile">{zile} zile</p>

      {autentificat ? (
        <>
          <button type="button" onClick={() => onToggle(id)}>
            {vizitat ? 'Vizitat' : 'Marchează vizitat'}
          </button>
          <button type="button" className="sterge" onClick={() => onSterge(id)}>
            Șterge
          </button>
        </>
      ) : (
        <p className="eticheta">{vizitat ? 'Vizitat' : 'Nevizitat'}</p>
      )}
    </article>
  )
}
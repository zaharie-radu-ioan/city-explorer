export default function BaraCont({ sesiune, onIesire }) {
  const vizitator = sesiune.rol === 'vizitator'

  return (
    <div className="bara-cont">
      <span className={vizitator ? 'insigna vizitator' : 'insigna cont'}>
        {vizitator ? 'Vizitator' : 'Cont'}
      </span>
      <span className="cine">
        {vizitator ? 'Lista este doar de citit.' : sesiune.email}
      </span>
      <button type="button" onClick={onIesire}>
        {vizitator ? 'Intră în cont' : 'Ieși din cont'}
      </button>
    </div>
  )
}
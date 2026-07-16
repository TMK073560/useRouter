import { useState } from 'react'
import { Navigate, useNavigate, useOutletContext } from 'react-router-dom'
import './reserva.css'

export default function ReservaFechas() {
  const { reserva, setReserva } = useOutletContext()
  const navigate = useNavigate()
  const [ida, setIda] = useState(reserva.fechas?.ida ?? '')
  const [vuelta, setVuelta] = useState(reserva.fechas?.vuelta ?? '')

  if (!reserva.destino) {
    return <Navigate to="/reserva" replace />
  }

  function continuar(e) {
    e.preventDefault()
    if (!ida || !vuelta) return
    setReserva((prev) => ({ ...prev, fechas: { ida, vuelta } }))
    navigate('/reserva/pago')
  }

  return (
    <div className="panel">
      <h2 className="reserva__pregunta">Fechas para {reserva.destino}</h2>
      <form className="reserva__form" onSubmit={continuar}>
        <label className="reserva__campo">
          Fecha de ida
          <input type="date" value={ida} onChange={(e) => setIda(e.target.value)} required />
        </label>
        <label className="reserva__campo">
          Fecha de vuelta
          <input
            type="date"
            value={vuelta}
            onChange={(e) => setVuelta(e.target.value)}
            required
          />
        </label>
        <button className="btn btn--primary" type="submit">
          Continuar a pago
        </button>
      </form>
      <p className="hint-block">Paso 2 de 4 — redirige a /reserva si aún no eliges destino.</p>
    </div>
  )
}

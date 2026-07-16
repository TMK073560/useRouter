import { Navigate, useOutletContext } from 'react-router-dom'
import './reserva.css'

const METODOS = {
  credito: 'Tarjeta de crédito',
  debito: 'Tarjeta de débito',
  transferencia: 'Transferencia',
}

export default function ReservaConfirmacion() {
  const { reserva, reiniciarReserva } = useOutletContext()

  if (!reserva.destino) return <Navigate to="/reserva" replace />
  if (!reserva.fechas) return <Navigate to="/reserva/fechas" replace />
  if (!reserva.pago) return <Navigate to="/reserva/pago" replace />

  return (
    <div className="panel reserva__confirmacion">
      <span
        className="pill"
        style={{ color: 'var(--success)', background: 'var(--success-dim)' }}
      >
        reserva confirmada
      </span>
      <h2 className="reserva__pregunta">Todo listo para {reserva.destino}</h2>
      <dl className="reserva__resumen">
        <div>
          <dt>Destino</dt>
          <dd>{reserva.destino}</dd>
        </div>
        <div>
          <dt>Fechas</dt>
          <dd>
            {reserva.fechas.ida} → {reserva.fechas.vuelta}
          </dd>
        </div>
        <div>
          <dt>Pago</dt>
          <dd>{METODOS[reserva.pago.metodo]}</dd>
        </div>
      </dl>
      <button className="btn btn--primary" onClick={reiniciarReserva}>
        Hacer otra reserva
      </button>
    </div>
  )
}

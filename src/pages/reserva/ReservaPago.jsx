import { useState } from 'react'
import { Navigate, useNavigate, useOutletContext } from 'react-router-dom'
import './reserva.css'

export default function ReservaPago() {
  const { reserva, setReserva } = useOutletContext()
  const navigate = useNavigate()
  const [metodo, setMetodo] = useState(reserva.pago?.metodo ?? 'credito')

  if (!reserva.destino) return <Navigate to="/reserva" replace />
  if (!reserva.fechas) return <Navigate to="/reserva/fechas" replace />

  function confirmar(e) {
    e.preventDefault()
    setReserva((prev) => ({ ...prev, pago: { metodo } }))
    navigate('/reserva/confirmacion')
  }

  return (
    <div className="panel">
      <h2 className="reserva__pregunta">Método de pago</h2>
      <form className="reserva__form" onSubmit={confirmar}>
        {[
          { id: 'credito', label: 'Tarjeta de crédito' },
          { id: 'debito', label: 'Tarjeta de débito' },
          { id: 'transferencia', label: 'Transferencia' },
        ].map((op) => (
          <label key={op.id} className="reserva__radio">
            <input
              type="radio"
              name="metodo"
              value={op.id}
              checked={metodo === op.id}
              onChange={(e) => setMetodo(e.target.value)}
            />
            {op.label}
          </label>
        ))}
        <button className="btn btn--primary" type="submit">
          Confirmar reserva
        </button>
      </form>
      <p className="hint-block">
        Paso 3 de 4 — redirige si faltan destino o fechas en el estado guardado.
      </p>
    </div>
  )
}

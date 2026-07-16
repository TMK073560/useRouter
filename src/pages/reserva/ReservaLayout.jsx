import { useEffect, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import './reserva.css'

const CLAVE = 'routerhub:reserva'

const PASOS = [
  { path: '/reserva', label: 'Destino' },
  { path: '/reserva/fechas', label: 'Fechas' },
  { path: '/reserva/pago', label: 'Pago' },
  { path: '/reserva/confirmacion', label: 'Confirmación' },
]

function cargarEstadoInicial() {
  try {
    const guardado = window.localStorage?.getItem(CLAVE)
    return guardado ? JSON.parse(guardado) : { destino: '', fechas: null, pago: null }
  } catch {
    return { destino: '', fechas: null, pago: null }
  }
}

export default function ReservaLayout() {
  const [reserva, setReserva] = useState(cargarEstadoInicial)
  const location = useLocation()
  const navigate = useNavigate()

  // Persiste el progreso del asistente, así que refrescar la página no lo pierde.
  useEffect(() => {
    window.localStorage?.setItem(CLAVE, JSON.stringify(reserva))
  }, [reserva])

  const pasoActualIndex = PASOS.findIndex((p) => p.path === location.pathname)

  function reiniciarReserva() {
    setReserva({ destino: '', fechas: null, pago: null })
    navigate('/reserva')
  }

  return (
    <div>
      <section className="section-header">
        <p className="section-eyebrow">/reserva</p>
        <h1 className="section-title">Reserva de viaje</h1>
        <p className="section-subtitle">
          Un asistente de cuatro pasos. Cada paso guarda su avance en
          localStorage y no deja saltar al siguiente sin completar el anterior.
        </p>
      </section>

      <ol className="reserva__pasos">
        {PASOS.map((paso, i) => {
          const estado =
            i < pasoActualIndex ? 'hecho' : i === pasoActualIndex ? 'actual' : 'pendiente'
          return (
            <li key={paso.path} className={`reserva__paso reserva__paso--${estado}`}>
              <span className="reserva__paso-numero">{i < pasoActualIndex ? '✓' : i + 1}</span>
              <span>{paso.label}</span>
            </li>
          )
        })}
      </ol>

      <Outlet context={{ reserva, setReserva, reiniciarReserva }} />
    </div>
  )
}

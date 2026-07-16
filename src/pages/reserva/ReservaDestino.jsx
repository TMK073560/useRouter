import { useNavigate, useOutletContext } from 'react-router-dom'
import './reserva.css'

const DESTINOS = [
  { id: 'valparaiso', nombre: 'Valparaíso', emoji: '🎨' },
  { id: 'atacama', nombre: 'San Pedro de Atacama', emoji: '🏜️' },
  { id: 'chiloe', nombre: 'Chiloé', emoji: '🌊' },
  { id: 'patagonia', nombre: 'Patagonia', emoji: '🏔️' },
]

export default function ReservaDestino() {
  const { reserva, setReserva } = useOutletContext()
  const navigate = useNavigate()

  function elegir(destino) {
    setReserva((prev) => ({ ...prev, destino: destino.nombre }))
    navigate('/reserva/fechas')
  }

  return (
    <div className="panel">
      <h2 className="reserva__pregunta">¿A dónde quieres viajar?</h2>
      <div className="reserva__destinos">
        {DESTINOS.map((d) => (
          <button
            key={d.id}
            className={`reserva__destino ${
              reserva.destino === d.nombre ? 'reserva__destino--activo' : ''
            }`}
            onClick={() => elegir(d)}
          >
            <span className="reserva__destino-emoji">{d.emoji}</span>
            {d.nombre}
          </button>
        ))}
      </div>
      <p className="hint-block">Paso 1 de 4 — se guarda en localStorage al elegir.</p>
    </div>
  )
}

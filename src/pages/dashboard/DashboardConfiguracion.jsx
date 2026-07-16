import { useState } from 'react'
import { useSesion } from './SesionContext.jsx'
import './dashboard.css'

export default function DashboardConfiguracion() {
  const { nombre } = useSesion()
  const [notificaciones, setNotificaciones] = useState(true)

  return (
    <div>
      <h2 className="dashboard__titulo">Configuración</h2>
      <div className="panel dashboard__config">
        <div className="dashboard__config-fila">
          <span>Nombre visible</span>
          <span className="dashboard__config-valor">{nombre}</span>
        </div>
        <div className="dashboard__config-fila">
          <span>Notificaciones por correo</span>
          <button
            className={`dashboard__toggle ${notificaciones ? 'dashboard__toggle--on' : ''}`}
            onClick={() => setNotificaciones((n) => !n)}
            aria-pressed={notificaciones}
          >
            <span className="dashboard__toggle-dot" />
          </button>
        </div>
      </div>
      <p className="hint-block">/dashboard/configuracion</p>
    </div>
  )
}

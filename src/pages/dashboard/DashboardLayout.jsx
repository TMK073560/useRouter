import { NavLink, Outlet } from 'react-router-dom'
import { useSesion } from './SesionContext.jsx'
import './dashboard.css'

const ITEMS = [
  { to: '/dashboard', label: 'Resumen', icon: '🏠', end: true },
  { to: '/dashboard/estadisticas', label: 'Estadísticas', icon: '📈' },
  { to: '/dashboard/reportes', label: 'Reportes', icon: '🗒️' },
  { to: '/dashboard/configuracion', label: 'Configuración', icon: '⚙️' },
]

export default function DashboardLayout() {
  const { nombre, cerrarSesion } = useSesion()

  return (
    <div className="dashboard">
      <aside className="dashboard__sidebar">
        <div className="dashboard__usuario">
          <span className="dashboard__avatar">{nombre.charAt(0).toUpperCase()}</span>
          <div>
            <p className="dashboard__usuario-hola">Hola, {nombre}</p>
            <button className="dashboard__salir" onClick={cerrarSesion}>
              Cerrar sesión
            </button>
          </div>
        </div>
        <nav className="dashboard__menu">
          {ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `dashboard__menu-link ${isActive ? 'dashboard__menu-link--active' : ''}`
              }
            >
              <span>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="dashboard__content">
        <Outlet />
      </div>
    </div>
  )
}

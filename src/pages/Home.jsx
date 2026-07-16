import { Link } from 'react-router-dom'
import './Home.css'

const APPS = [
  {
    to: '/blog',
    icon: '✍️',
    accent: 'route',
    titulo: 'Blog personal',
    texto: 'Artículos con rutas dinámicas y una sección de administración protegida.',
    rutas: ['/blog', '/blog/articulos/:id', '/blog/admin'],
  },
  {
    to: '/tienda',
    icon: '🛍️',
    accent: 'warn',
    titulo: 'Tienda online',
    texto: 'Catálogo, detalle de producto por ID y carrito que persiste entre rutas.',
    rutas: ['/tienda/productos', '/tienda/productos/:id', '/tienda/carrito'],
  },
  {
    to: '/dashboard',
    icon: '📊',
    accent: 'success',
    titulo: 'Dashboard de usuario',
    texto: 'Layout con menú lateral y rutas anidadas detrás de un inicio de sesión.',
    rutas: ['/dashboard', '/dashboard/estadisticas', '/dashboard/reportes'],
  },
  {
    to: '/reserva',
    icon: '🧳',
    accent: 'danger',
    titulo: 'Reserva de viajes',
    texto: 'Asistente de varios pasos que no deja avanzar si falta un paso anterior.',
    rutas: ['/reserva', '/reserva/fechas', '/reserva/pago', '/reserva/confirmacion'],
  },
]

export default function Home() {
  return (
    <div>
      <section className="section-header">
        <p className="section-eyebrow">Cuatro apps, un solo router</p>
        <h1 className="section-title">Casos de uso comunes de React Router</h1>
        <p className="section-subtitle">
          Cada tarjeta abre una mini aplicación distinta: rutas dinámicas,
          rutas protegidas, rutas anidadas con layout compartido y un
          flujo guiado de varios pasos.
        </p>
      </section>

      <div className="home__grid">
        {APPS.map((app) => (
          <Link key={app.to} to={app.to} className={`home__card home__card--${app.accent}`}>
            <span className="home__card-icon">{app.icon}</span>
            <h3 className="home__card-title">{app.titulo}</h3>
            <p className="home__card-text">{app.texto}</p>
            <div className="home__card-routes">
              {app.rutas.map((r) => (
                <code key={r}>{r}</code>
              ))}
            </div>
            <span className="home__card-cta">Explorar →</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

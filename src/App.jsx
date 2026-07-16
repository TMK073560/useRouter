import { NavLink, Route, Routes } from 'react-router-dom'
import UrlBar from './components/UrlBar.jsx'
import NotFound from './components/NotFound.jsx'
import Home from './pages/Home.jsx'
import BlogLayout from './pages/blog/BlogLayout.jsx'
import BlogInicio from './pages/blog/BlogInicio.jsx'
import BlogArticulos from './pages/blog/BlogArticulos.jsx'
import BlogArticuloDetalle from './pages/blog/BlogArticuloDetalle.jsx'
import BlogAcerca from './pages/blog/BlogAcerca.jsx'
import BlogAdmin from './pages/blog/BlogAdmin.jsx'
import TiendaLayout from './pages/tienda/TiendaLayout.jsx'
import TiendaInicio from './pages/tienda/TiendaInicio.jsx'
import TiendaProductos from './pages/tienda/TiendaProductos.jsx'
import TiendaProductoDetalle from './pages/tienda/TiendaProductoDetalle.jsx'
import TiendaCarrito from './pages/tienda/TiendaCarrito.jsx'
import DashboardLayout from './pages/dashboard/DashboardLayout.jsx'
import RutaProtegida from './pages/dashboard/RutaProtegida.jsx'
import DashboardResumen from './pages/dashboard/DashboardResumen.jsx'
import DashboardEstadisticas from './pages/dashboard/DashboardEstadisticas.jsx'
import DashboardReportes from './pages/dashboard/DashboardReportes.jsx'
import DashboardConfiguracion from './pages/dashboard/DashboardConfiguracion.jsx'
import ReservaLayout from './pages/reserva/ReservaLayout.jsx'
import ReservaDestino from './pages/reserva/ReservaDestino.jsx'
import ReservaFechas from './pages/reserva/ReservaFechas.jsx'
import ReservaPago from './pages/reserva/ReservaPago.jsx'
import ReservaConfirmacion from './pages/reserva/ReservaConfirmacion.jsx'
import './App.css'

const SECCIONES = [
  { to: '/blog', label: 'Blog' },
  { to: '/tienda', label: 'Tienda' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/reserva', label: 'Reserva' },
]

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar__inner">
          <NavLink to="/" className="brand">
            <span className="brand__mark">⇢</span>
            <span className="brand__name">RouterHub</span>
          </NavLink>
          <nav className="topnav">
            {SECCIONES.map((s) => (
              <NavLink
                key={s.to}
                to={s.to}
                className={({ isActive }) =>
                  `topnav__link ${isActive ? 'topnav__link--active' : ''}`
                }
              >
                {s.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="topbar__urlbar">
          <UrlBar />
        </div>
      </header>

      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/blog" element={<BlogLayout />}>
            <Route index element={<BlogInicio />} />
            <Route path="articulos" element={<BlogArticulos />} />
            <Route path="articulos/:id" element={<BlogArticuloDetalle />} />
            <Route path="acerca" element={<BlogAcerca />} />
            <Route path="admin" element={<BlogAdmin />} />
          </Route>

          <Route path="/tienda" element={<TiendaLayout />}>
            <Route index element={<TiendaInicio />} />
            <Route path="productos" element={<TiendaProductos />} />
            <Route path="productos/:id" element={<TiendaProductoDetalle />} />
            <Route path="carrito" element={<TiendaCarrito />} />
          </Route>

          <Route
            path="/dashboard"
            element={
              <RutaProtegida>
                <DashboardLayout />
              </RutaProtegida>
            }
          >
            <Route index element={<DashboardResumen />} />
            <Route path="estadisticas" element={<DashboardEstadisticas />} />
            <Route path="reportes" element={<DashboardReportes />} />
            <Route path="configuracion" element={<DashboardConfiguracion />} />
          </Route>

          <Route path="/reserva" element={<ReservaLayout />}>
            <Route index element={<ReservaDestino />} />
            <Route path="fechas" element={<ReservaFechas />} />
            <Route path="pago" element={<ReservaPago />} />
            <Route path="confirmacion" element={<ReservaConfirmacion />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <footer className="footer">
        <span>RouterHub · rutas de práctica</span>
        <span className="footer__dot">·</span>
        <span>Datos simulados para fines de demostración</span>
      </footer>
    </div>
  )
}

import { NavLink, Outlet } from 'react-router-dom'

export default function BlogLayout() {
  return (
    <div>
      <section className="section-header">
        <p className="section-eyebrow">/blog</p>
        <h1 className="section-title">Mi Blog</h1>
        <p className="section-subtitle">
          Notas cortas sobre trabajo, herramientas y lecturas. El menú y el
          encabezado viven en el layout; solo el contenido cambia por ruta.
        </p>
      </section>

      <nav className="section-tabs">
        <NavLink to="/blog" end className={({ isActive }) => (isActive ? 'is-active' : '')}>
          Inicio
        </NavLink>
        <NavLink
          to="/blog/articulos"
          className={({ isActive }) => (isActive ? 'is-active' : '')}
        >
          Artículos
        </NavLink>
        <NavLink to="/blog/acerca" className={({ isActive }) => (isActive ? 'is-active' : '')}>
          Acerca de
        </NavLink>
        <NavLink to="/blog/admin" className={({ isActive }) => (isActive ? 'is-active' : '')}>
          Administración
        </NavLink>
      </nav>

      <Outlet />
    </div>
  )
}

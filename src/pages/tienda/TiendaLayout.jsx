import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'

export default function TiendaLayout() {
  const [carrito, setCarrito] = useState([])

  function agregarAlCarrito(producto) {
    setCarrito((prev) => {
      const existente = prev.find((p) => p.id === producto.id)
      if (existente) {
        return prev.map((p) =>
          p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p,
        )
      }
      return [...prev, { ...producto, cantidad: 1 }]
    })
  }

  function quitarDelCarrito(id) {
    setCarrito((prev) => prev.filter((p) => p.id !== id))
  }

  const totalItems = carrito.reduce((acc, p) => acc + p.cantidad, 0)

  return (
    <div>
      <section className="section-header">
        <p className="section-eyebrow">/tienda</p>
        <h1 className="section-title">Tienda Online</h1>
        <p className="section-subtitle">
          El carrito vive en el layout de la tienda, así que se mantiene
          intacto sin importar a qué producto navegues.
        </p>
      </section>

      <nav className="section-tabs">
        <NavLink to="/tienda" end className={({ isActive }) => (isActive ? 'is-active' : '')}>
          Inicio
        </NavLink>
        <NavLink
          to="/tienda/productos"
          className={({ isActive }) => (isActive ? 'is-active' : '')}
        >
          Productos
        </NavLink>
        <NavLink
          to="/tienda/carrito"
          className={({ isActive }) => (isActive ? 'is-active' : '')}
        >
          Carrito {totalItems > 0 && <span className="tienda__badge">{totalItems}</span>}
        </NavLink>
      </nav>

      <Outlet context={{ carrito, agregarAlCarrito, quitarDelCarrito }} />
    </div>
  )
}

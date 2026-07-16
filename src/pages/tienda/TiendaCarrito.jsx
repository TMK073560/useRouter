import { useState } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { formatearPrecio } from './data.js'
import './tienda.css'

export default function TiendaCarrito() {
  const { carrito, quitarDelCarrito } = useOutletContext()
  const [confirmado, setConfirmado] = useState(false)

  const total = carrito.reduce((acc, p) => acc + p.precio * p.cantidad, 0)

  if (confirmado) {
    return (
      <div className="panel tienda__confirmacion">
        <span
          className="pill"
          style={{ color: 'var(--success)', background: 'var(--success-dim)' }}
        >
          pedido confirmado
        </span>
        <h2 className="blog__destacado-titulo">Gracias por tu compra</h2>
        <p className="blog__item-resumen">
          Tu pedido por {formatearPrecio(total)} fue recibido correctamente.
        </p>
        <Link to="/tienda/productos" className="btn btn--primary">
          Seguir viendo productos
        </Link>
      </div>
    )
  }

  if (carrito.length === 0) {
    return (
      <div className="panel">
        <p>Tu carrito está vacío por ahora.</p>
        <Link to="/tienda/productos" className="btn btn--primary">
          Ver catálogo
        </Link>
      </div>
    )
  }

  return (
    <div className="panel">
      <ul className="tienda__carrito-lista">
        {carrito.map((p) => (
          <li key={p.id} className="tienda__carrito-item">
            <span className="tienda__emoji tienda__emoji--sm">{p.emoji}</span>
            <div className="tienda__carrito-info">
              <p className="tienda__nombre">{p.nombre}</p>
              <p className="tienda__categoria">Cantidad: {p.cantidad}</p>
            </div>
            <p className="tienda__precio">{formatearPrecio(p.precio * p.cantidad)}</p>
            <button
              className="tienda__quitar"
              onClick={() => quitarDelCarrito(p.id)}
              aria-label={`Quitar ${p.nombre}`}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
      <div className="tienda__carrito-total">
        <span>Total</span>
        <span>{formatearPrecio(total)}</span>
      </div>
      <button className="btn btn--success" onClick={() => setConfirmado(true)}>
        Confirmar compra
      </button>
    </div>
  )
}

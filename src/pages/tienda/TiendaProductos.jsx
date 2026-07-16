import { Link } from 'react-router-dom'
import { PRODUCTOS, formatearPrecio } from './data.js'
import './tienda.css'

export default function TiendaProductos() {
  return (
    <div className="tienda__grid">
      {PRODUCTOS.map((p) => (
        <Link key={p.id} to={`/tienda/productos/${p.id}`} className="tienda__card panel">
          <span className="tienda__emoji">{p.emoji}</span>
          <p className="tienda__nombre">{p.nombre}</p>
          <p className="tienda__categoria">{p.categoria}</p>
          <p className="tienda__precio">{formatearPrecio(p.precio)}</p>
        </Link>
      ))}
    </div>
  )
}

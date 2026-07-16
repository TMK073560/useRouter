import { Link } from 'react-router-dom'
import { PRODUCTOS } from './data.js'
import './tienda.css'

export default function TiendaInicio() {
  const destacados = PRODUCTOS.slice(0, 2)

  return (
    <div>
      <div className="panel tienda__banner">
        <div>
          <h2 className="tienda__banner-titulo">Objetos simples para el día a día</h2>
          <p className="tienda__banner-texto">
            Una selección pequeña, pensada para durar. Sin catálogo interminable.
          </p>
        </div>
        <Link to="/tienda/productos" className="btn btn--primary">
          Ver catálogo
        </Link>
      </div>

      <h3 className="tienda__seccion-titulo">Destacados</h3>
      <div className="tienda__grid">
        {destacados.map((p) => (
          <Link key={p.id} to={`/tienda/productos/${p.id}`} className="tienda__card panel">
            <span className="tienda__emoji">{p.emoji}</span>
            <p className="tienda__nombre">{p.nombre}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

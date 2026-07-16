import { Link, useNavigate, useOutletContext, useParams } from 'react-router-dom'
import { PRODUCTOS, formatearPrecio } from './data.js'
import './tienda.css'

export default function TiendaProductoDetalle() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { agregarAlCarrito } = useOutletContext()
  const producto = PRODUCTOS.find((p) => p.id === id)

  if (!producto) {
    return (
      <div className="panel">
        <p>No encontramos un producto con el id «{id}».</p>
        <Link to="/tienda/productos" className="btn btn--primary">
          Volver al catálogo
        </Link>
      </div>
    )
  }

  function agregarYVerCarrito() {
    agregarAlCarrito(producto)
    navigate('/tienda/carrito')
  }

  return (
    <div className="panel tienda__detalle">
      <Link to="/tienda/productos" className="blog__volver">
        ← Todos los productos
      </Link>
      <div className="tienda__detalle-grid">
        <div className="tienda__detalle-visual">{producto.emoji}</div>
        <div>
          <p className="tienda__categoria">{producto.categoria}</p>
          <h2 className="tienda__detalle-nombre">{producto.nombre}</h2>
          <p className="tienda__detalle-desc">{producto.descripcion}</p>
          <p className="tienda__detalle-precio">{formatearPrecio(producto.precio)}</p>
          <div className="tienda__detalle-acciones">
            <button className="btn btn--primary" onClick={() => agregarAlCarrito(producto)}>
              Agregar al carrito
            </button>
            <button className="btn" onClick={agregarYVerCarrito}>
              Comprar ahora
            </button>
          </div>
        </div>
      </div>
      <p className="hint-block">Ruta actual: /tienda/productos/{id}</p>
    </div>
  )
}

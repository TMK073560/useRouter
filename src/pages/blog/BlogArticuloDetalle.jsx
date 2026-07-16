import { Link, useParams } from 'react-router-dom'
import { ARTICULOS } from './data.js'
import './blog.css'

export default function BlogArticuloDetalle() {
  const { id } = useParams()
  const articulo = ARTICULOS.find((a) => a.id === id)

  if (!articulo) {
    return (
      <div className="panel">
        <p>No encontramos un artículo con el id «{id}».</p>
        <Link to="/blog/articulos" className="btn btn--primary">
          Volver a artículos
        </Link>
      </div>
    )
  }

  return (
    <article className="panel blog__detalle">
      <Link to="/blog/articulos" className="blog__volver">
        ← Todos los artículos
      </Link>
      <h2 className="blog__detalle-titulo">{articulo.titulo}</h2>
      <p className="blog__destacado-fecha">{articulo.fecha}</p>
      <p className="blog__detalle-cuerpo">{articulo.cuerpo}</p>
      <p className="hint-block">Ruta actual: /blog/articulos/{id}</p>
    </article>
  )
}

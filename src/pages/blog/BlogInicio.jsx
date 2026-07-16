import { Link } from 'react-router-dom'
import { ARTICULOS } from './data.js'
import './blog.css'

export default function BlogInicio() {
  const destacado = ARTICULOS[0]

  return (
    <div className="panel">
      <span className="pill" style={{ color: 'var(--route)', background: 'var(--route-dim)' }}>
        último artículo
      </span>
      <h2 className="blog__destacado-titulo">{destacado.titulo}</h2>
      <p className="blog__destacado-fecha">{destacado.fecha}</p>
      <p className="blog__destacado-resumen">{destacado.resumen}</p>
      <Link to={`/blog/articulos/${destacado.id}`} className="btn btn--primary">
        Leer artículo
      </Link>

      <p className="hint-block">
        Esta vista responde a la ruta índice de /blog (sin segmento extra).
      </p>
    </div>
  )
}

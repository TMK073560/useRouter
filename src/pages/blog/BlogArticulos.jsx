import { Link } from 'react-router-dom'
import { ARTICULOS } from './data.js'
import './blog.css'

export default function BlogArticulos() {
  return (
    <div className="blog__lista">
      {ARTICULOS.map((a) => (
        <Link key={a.id} to={`/blog/articulos/${a.id}`} className="blog__item panel">
          <h3 className="blog__item-titulo">{a.titulo}</h3>
          <p className="blog__item-fecha">{a.fecha}</p>
          <p className="blog__item-resumen">{a.resumen}</p>
          <span className="blog__item-cta">Leer más →</span>
        </Link>
      ))}
    </div>
  )
}

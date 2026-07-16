import { Link } from 'react-router-dom'
import './NotFound.css'

export default function NotFound() {
  return (
    <div className="notfound">
      <p className="notfound__code">404</p>
      <h2 className="notfound__title">Esta ruta no existe</h2>
      <p className="notfound__text">
        Revisa la dirección o vuelve al inicio para seguir navegando.
      </p>
      <Link to="/" className="btn btn--primary">
        Volver al inicio
      </Link>
    </div>
  )
}

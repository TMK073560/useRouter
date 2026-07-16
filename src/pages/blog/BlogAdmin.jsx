import { useState } from 'react'
import { ARTICULOS } from './data.js'
import './blog.css'

export default function BlogAdmin() {
  const [autenticado, setAutenticado] = useState(false)
  const [usuario, setUsuario] = useState('')

  function iniciarSesion(e) {
    e.preventDefault()
    if (usuario.trim()) setAutenticado(true)
  }

  if (!autenticado) {
    return (
      <div className="panel blog__admin-login">
        <span
          className="pill"
          style={{ color: 'var(--danger)', background: 'var(--danger-dim)' }}
        >
          ruta protegida
        </span>
        <h2 className="blog__destacado-titulo">Inicia sesión para continuar</h2>
        <p className="blog__item-resumen">
          El contenido de administración solo se muestra una vez autenticado.
        </p>
        <form className="blog__admin-form" onSubmit={iniciarSesion}>
          <input
            className="blog__admin-input"
            type="text"
            placeholder="Usuario"
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
          />
          <input className="blog__admin-input" type="password" placeholder="Contraseña" />
          <button className="btn btn--primary" type="submit">
            Entrar
          </button>
        </form>
      </div>
    )
  }

  return (
    <div className="panel">
      <div className="blog__admin-head">
        <h2 className="blog__destacado-titulo">Panel de administración</h2>
        <button className="btn" onClick={() => setAutenticado(false)}>
          Cerrar sesión
        </button>
      </div>
      <p className="blog__item-resumen">Sesión iniciada como {usuario}.</p>
      <ul className="blog__admin-lista">
        {ARTICULOS.map((a) => (
          <li key={a.id}>
            <span>{a.titulo}</span>
            <span className="blog__admin-fecha">{a.fecha}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

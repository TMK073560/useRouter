import { useState } from 'react'
import { SesionContext } from './SesionContext.jsx'

export default function RutaProtegida({ children }) {
  const [sesion, setSesion] = useState(null)
  const [nombre, setNombre] = useState('')

  if (!sesion) {
    return (
      <div className="panel dashboard__gate">
        <span
          className="pill"
          style={{ color: 'var(--danger)', background: 'var(--danger-dim)' }}
        >
          ruta protegida
        </span>
        <h2 className="blog__destacado-titulo">Inicia sesión para ver tu dashboard</h2>
        <p className="blog__item-resumen">
          Todo lo que hay dentro de /dashboard requiere una sesión activa.
        </p>
        <form
          className="blog__admin-form"
          onSubmit={(e) => {
            e.preventDefault()
            if (nombre.trim()) setSesion(nombre.trim())
          }}
        >
          <input
            className="blog__admin-input"
            type="text"
            placeholder="Tu nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
          <button className="btn btn--primary" type="submit">
            Entrar al dashboard
          </button>
        </form>
      </div>
    )
  }

  return (
    <SesionContext.Provider value={{ nombre: sesion, cerrarSesion: () => setSesion(null) }}>
      {children}
    </SesionContext.Provider>
  )
}

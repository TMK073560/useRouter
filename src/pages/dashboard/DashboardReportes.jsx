import './dashboard.css'

const REPORTES = [
  { nombre: 'Reporte de ventas — junio', fecha: '1 jul 2026' },
  { nombre: 'Reporte de soporte — junio', fecha: '1 jul 2026' },
  { nombre: 'Reporte de ventas — mayo', fecha: '1 jun 2026' },
]

export default function DashboardReportes() {
  return (
    <div>
      <h2 className="dashboard__titulo">Reportes</h2>
      <div className="panel">
        <ul className="dashboard__reportes">
          {REPORTES.map((r) => (
            <li key={r.nombre}>
              <span>{r.nombre}</span>
              <span className="dashboard__reporte-fecha">{r.fecha}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="hint-block">/dashboard/reportes</p>
    </div>
  )
}

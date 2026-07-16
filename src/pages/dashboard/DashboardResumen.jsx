import './dashboard.css'

const METRICAS = [
  { label: 'Usuarios activos', valor: '1,240', accent: 'route' },
  { label: 'Ingresos del mes', valor: '$1,250,000', accent: 'success' },
  { label: 'Tickets abiertos', valor: '18', accent: 'warn' },
]

export default function DashboardResumen() {
  return (
    <div>
      <h2 className="dashboard__titulo">Resumen</h2>
      <div className="dashboard__metricas">
        {METRICAS.map((m) => (
          <div key={m.label} className={`panel dashboard__metrica dashboard__metrica--${m.accent}`}>
            <p className="dashboard__metrica-label">{m.label}</p>
            <p className="dashboard__metrica-valor">{m.valor}</p>
          </div>
        ))}
      </div>
      <p className="hint-block">Ruta índice de /dashboard, renderizada dentro del layout.</p>
    </div>
  )
}

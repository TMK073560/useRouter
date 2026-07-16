import './dashboard.css'

const SEMANAS = [
  { label: 'S1', valor: 40 },
  { label: 'S2', valor: 65 },
  { label: 'S3', valor: 50 },
  { label: 'S4', valor: 85 },
  { label: 'S5', valor: 70 },
]

export default function DashboardEstadisticas() {
  return (
    <div>
      <h2 className="dashboard__titulo">Estadísticas</h2>
      <div className="panel dashboard__bars">
        {SEMANAS.map((s) => (
          <div key={s.label} className="dashboard__bar-col">
            <div className="dashboard__bar" style={{ height: `${s.valor}%` }} />
            <span className="dashboard__bar-label">{s.label}</span>
          </div>
        ))}
      </div>
      <p className="hint-block">/dashboard/estadisticas</p>
    </div>
  )
}

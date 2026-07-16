import { useLocation, useNavigate } from 'react-router-dom'
import './UrlBar.css'

export default function UrlBar() {
  const location = useLocation()
  const navigate = useNavigate()

  const segmentos = location.pathname.split('/').filter(Boolean)

  return (
    <div className="urlbar">
      <div className="urlbar__dots">
        <span />
        <span />
        <span />
      </div>
      <button
        className="urlbar__nav-btn"
        onClick={() => navigate(-1)}
        aria-label="Volver"
        title="Volver"
      >
        ←
      </button>
      <div className="urlbar__field">
        <span className="urlbar__lock">🔒</span>
        <span className="urlbar__host">routerhub.app</span>
        {segmentos.map((seg, i) => (
          <span key={i} className="urlbar__segment">
            <span className="urlbar__slash">/</span>
            {seg}
          </span>
        ))}
        {segmentos.length === 0 && <span className="urlbar__slash">/</span>}
      </div>
    </div>
  )
}

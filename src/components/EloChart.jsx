export default function EloChart({ data, height = 180 }) {
  const w = 600
  const h = height
  const pad = 10
  const min = Math.min(...data) - 12
  const max = Math.max(...data) + 12
  const step = (w - pad * 2) / (data.length - 1)

  const pts = data.map((v, i) => [
    pad + i * step,
    h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2),
  ])

  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ')
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)} ${h - pad} L${pts[0][0].toFixed(1)} ${h - pad} Z`
  const last = pts[pts.length - 1]

  return (
    <div className="chart">
      <div className="chart-meta">
        <span>{min}</span>
        <span>{max}</span>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="chart-svg" aria-hidden="true">
        <path d={area} fill="#efefef" />
        <path d={line} fill="none" stroke="#111111" strokeWidth="2" />
        <circle cx={last[0]} cy={last[1]} r="4" fill="#111111" />
      </svg>
      <div className="chart-foot">
        <span>Последние {data.length} игр</span>
        <span className="elo">{data[data.length - 1]}</span>
      </div>
    </div>
  )
}

import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Map as MapIcon, Clock } from 'lucide-react'
import { getMatches } from '../api'

export default function Matches() {
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(true)
  const [mode, setMode] = useState('all')

  useEffect(() => {
    getMatches().then((m) => {
      setMatches(m)
      setLoading(false)
    })
  }, [])

  const modes = useMemo(() => ['all', ...new Set(matches.map((m) => m.mode))], [matches])
  const filtered = mode === 'all' ? matches : matches.filter((m) => m.mode === mode)

  const label = (m) => (m === 'all' ? 'Все' : m)

  return (
    <div className="container">
      <div className="page-head">
        <h1>Матчи</h1>
        <p className="lead">Последние завершённые игры платформы.</p>
      </div>

      <div className="controls">
        {modes.map((m) => (
          <button
            key={m}
            className={`chip${mode === m ? ' active' : ''}`}
            onClick={() => setMode(m)}
          >
            {label(m)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading">Загрузка…</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map((m) => (
            <Link to={`/match/${m.id}`} className="match-card" key={m.id}>
              <div className="match-teams">
                <span className="match-team team-red">
                  <span className="team-dot red" style={{ marginRight: 8 }} />{m.teams[0].name}
                </span>
                <span className="match-score">{m.teams[0].score} : {m.teams[1].score}</span>
                <span className="match-team right team-blue">
                  {m.teams[1].name}<span className="team-dot blue" style={{ marginLeft: 8 }} />
                </span>
              </div>
              <div className="match-meta">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <MapIcon />{m.map}
                </span>
                <span>{m.mode}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Clock />{m.duration}
                </span>
                <span>{m.when}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

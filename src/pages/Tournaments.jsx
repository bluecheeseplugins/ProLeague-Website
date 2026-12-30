import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getTournaments } from '../api'

const STATUS_LABEL = { live: 'Live', upcoming: 'Скоро', finished: 'Завершён' }

export default function Tournaments() {
  const [tournaments, setTournaments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getTournaments().then((t) => {
      setTournaments(t)
      setLoading(false)
    })
  }, [])

  return (
    <div className="container">
      <div className="page-head">
        <h1>Турниры</h1>
        <p className="lead">Сезонные кубки, квалификации и комьюнити-ивенты.</p>
      </div>

      {loading ? (
        <div className="loading">Загрузка…</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingBottom: 56 }}>
          {tournaments.map((t) => (
            <Link to={`/tournament/${t.id}`} className="tournament-card" key={t.id}>
              <div className="tournament-info">
                <span className={`status ${t.status}`}>
                  {t.status === 'live' ? <span className="dot-live" /> : null}
                  {STATUS_LABEL[t.status]}
                </span>
                <div className="tournament-name">{t.name}</div>
                <div className="tournament-meta">
                  <span>{t.mode}</span>
                  <span>·</span>
                  <span>{t.format}</span>
                  <span>·</span>
                  <span>{t.date}</span>
                </div>
              </div>
              <div className="tournament-side">
                <div className="tournament-prize">{t.prize}</div>
                <div className="tournament-slots">{t.registered}/{t.slots} слотов</div>
                <div className="progress">
                  <span style={{ width: `${Math.round((t.registered / t.slots) * 100)}%` }} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

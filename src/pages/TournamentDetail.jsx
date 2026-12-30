import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, Calendar, Trophy, Layers, Users } from 'lucide-react'
import { getTournament } from '../api'

const STATUS_LABEL = { live: 'Live', upcoming: 'Скоро', finished: 'Завершён' }

export default function TournamentDetail() {
  const { id } = useParams()
  const [t, setT] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    setT(null)
    setError(false)
    getTournament(id).then(setT).catch(() => setError(true))
  }, [id])

  if (error) {
    return (
      <div className="container">
        <div className="page-head"><h1>Турнир не найден</h1></div>
        <Link to="/tournaments" className="back-link"><ChevronLeft />Турниры</Link>
      </div>
    )
  }
  if (!t) return <div className="loading">Загрузка…</div>

  return (
    <div className="container">
      <div className="page-head">
        <Link to="/tournaments" className="back-link"><ChevronLeft />Турниры</Link>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <span className={`status ${t.status}`}>
          {t.status === 'live' ? <span className="dot-live" /> : null}
          {STATUS_LABEL[t.status]}
        </span>
        <h1 style={{ fontFamily: 'Unbounded', fontSize: 30, fontWeight: 800, margin: '14px 0 8px' }}>
          {t.name}
        </h1>
        <p className="muted" style={{ fontSize: 15 }}>
          {t.mode} · {t.format}
        </p>
        {t.winner ? (
          <p style={{ marginTop: 14, fontSize: 15 }}>
            Победитель: <b>{t.winner}</b>
          </p>
        ) : null}
      </div>

      <div className="info-grid" style={{ marginBottom: 16 }}>
        <div className="stat">
          <div className="stat-value" style={{ fontSize: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Calendar size={17} /> {t.date}
          </div>
          <div className="stat-label">Даты</div>
        </div>
        <div className="stat">
          <div className="stat-value" style={{ fontSize: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Trophy size={17} /> {t.prize}
          </div>
          <div className="stat-label">Призовой фонд</div>
        </div>
        <div className="stat">
          <div className="stat-value" style={{ fontSize: 20 }}>{t.registered}/{t.slots}</div>
          <div className="stat-label">Слоты заняты</div>
          <div className="progress" style={{ width: '100%', marginTop: 10 }}>
            <span style={{ width: `${Math.round((t.registered / t.slots) * 100)}%` }} />
          </div>
        </div>
      </div>

      <div className="section" style={{ paddingTop: 24, paddingBottom: 0 }}>
        <div className="section-head" style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 20 }}>Расписание</h2>
        </div>
        <ul className="stage-list">
          {t.stages.map((s) => {
            const [name, date] = s.split(' · ')
            return (
              <li key={s}>
                <span className="stage-name">{name}</span>
                <span className="stage-date">{date}</span>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="section" style={{ paddingBottom: 0 }}>
        <div className="section-head" style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 20 }}>Участники</h2>
          <span className="sub" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Users size={14} />{t.registered}
          </span>
        </div>
        <div className="team-chips">
          {t.participants.map((name) => (
            <span className="team-chip" key={name}>{name}</span>
          ))}
        </div>
      </div>

      <div style={{ padding: '32px 0 56px' }}>
        {t.status === 'upcoming' ? (
          <Link to="/link" className="btn btn-lg">Подать заявку</Link>
        ) : (
          <button className="btn btn-lg" disabled>
            {t.status === 'live' ? 'Регистрация закрыта' : 'Турнир завершён'}
          </button>
        )}
      </div>
    </div>
  )
}

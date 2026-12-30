import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, Medal, Trophy, Zap } from 'lucide-react'
import { getPlayer, getMatches } from '../api'
import { formFor } from '../data'
import Avatar from '../components/Avatar'
import DivisionBadge from '../components/DivisionBadge'
import EloChart from '../components/EloChart'
import Stat from '../components/Stat'

export default function Profile() {
  const { id } = useParams()
  const [player, setPlayer] = useState(null)
  const [matches, setMatches] = useState([])
  const [error, setError] = useState(false)

  useEffect(() => {
    setPlayer(null)
    setError(false)
    getPlayer(id).then(setPlayer).catch(() => setError(true))
    getMatches().then(setMatches)
  }, [id])

  if (error) {
    return (
      <div className="container">
        <div className="page-head"><h1>Игрок не найден</h1></div>
        <Link to="/leaderboard" className="back-link"><ChevronLeft />Рейтинг</Link>
      </div>
    )
  }
  if (!player) return <div className="loading">Загрузка…</div>

  const kd = player.deaths ? (player.kills / player.deaths).toFixed(2) : '—'
  const form = formFor(player)

  const recent = matches
    .map((m) => {
      const idx = m.teams.findIndex((t) => t.players.some((pl) => pl.name === player.name))
      if (idx === -1) return null
      const own = m.teams[idx]
      const other = m.teams[1 - idx]
      const me = own.players.find((pl) => pl.name === player.name)
      return {
        id: m.id,
        map: m.map,
        color: own.color,
        win: own.score > other.score,
        score: `${own.score} : ${other.score}`,
        delta: me.delta,
      }
    })
    .filter(Boolean)
    .slice(0, 4)

  return (
    <div className="container">
      <div className="profile-head">
        <Avatar name={player.name} size={96} />
        <div>
          <div className="profile-name">{player.name}</div>
          <div className="profile-tags">
            <DivisionBadge elo={player.elo} />
            <span className="country">{player.country}</span>

            {player.premium ? <span className="badge-solid">Премиум</span> : null}
          </div>
        </div>
      </div>

      <div className="stat-grid">
        <Stat label="ELO" value={player.elo} hint={`Ранг #${player.rank}`} />
        <Stat label="Винрейт" value={`${player.winrate}%`} hint={`${player.wins}–${player.losses}`} />
        <Stat label="Победы" value={player.wins} />
        <Stat label="Поражения" value={player.losses} />
        <Stat label="K/D" value={kd} />
        <Stat label="Беды" value={player.beds} />
      </div>

      <div className="section" style={{ paddingBottom: 0 }}>
        <div className="two-col">
          <div>
            <div className="section-head" style={{ marginBottom: 16 }}>
              <h2 style={{ fontSize: 20 }}>Динамика ELO</h2>
            </div>
            <EloChart data={player.history} />
          </div>
          <div>
            <div className="section-head" style={{ marginBottom: 16 }}>
              <h2 style={{ fontSize: 20 }}>Форма</h2>
            </div>
            <div className="card" style={{ height: 'calc(100% - 56px)' }}>
              <div className="form-chips">
                {form.map((w, i) => (
                  <span key={i} className={`form-chip ${w ? 'w' : 'l'}`}>{w ? 'W' : 'L'}</span>
                ))}
              </div>
              <p className="muted" style={{ marginTop: 18, fontSize: 14 }}>
                Последние 10 игр. Серия побед: {player.streak > 0 ? player.streak : 0}.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="section" style={{ paddingBottom: 0 }}>
        <div className="section-head" style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 20 }}>Последние матчи</h2>
          <Link to="/matches" className="section-link">Все матчи</Link>
        </div>
        <div className="match-list">
          {recent.length === 0 ? (
            <p className="muted" style={{ fontSize: 15 }}>Матчей пока нет — игрок в калибровке.</p>
          ) : (
            recent.map((m) => (
              <Link to={`/match/${m.id}`} className="match-list-row" key={m.id}>
                <span className={`result ${m.win ? 'win' : 'lose'}`}>
                  <span className={`team-dot ${m.color}`} style={{ marginRight: 8 }} />
                  {m.win ? 'Победа' : 'Поражение'}
                </span>
                <span className="map">{m.map}</span>
                <span className="score">{m.score}</span>
                <span className={`delta ${m.delta > 0 ? 'positive' : m.delta < 0 ? 'negative' : 'muted'}`}>
                  {m.delta > 0 ? `+${m.delta}` : m.delta === 0 ? '0' : m.delta}
                </span>
              </Link>
            ))
          )}
        </div>
      </div>

      <div className="section">
        <div className="section-head" style={{ marginBottom: 16 }}>
          <h2 style={{ fontSize: 20 }}>Награды</h2>
        </div>
        {player.rank <= 3 ? (
          <div className="card">
            <ul className="award-list">
              <li><Trophy size={16} /> Топ-3 сезона 3</li>
              <li><Medal size={16} /> МВП недели ×2</li>
              <li><Zap size={16} /> Серия 8 побед</li>
            </ul>
          </div>
        ) : (
          <div className="card">
            <p className="muted" style={{ fontSize: 15 }}>Награды появятся после первого завершённого сезона.</p>
          </div>
        )}
      </div>

      <div style={{ paddingBottom: 48 }}>
        <Link to="/leaderboard" className="back-link"><ChevronLeft />Рейтинг</Link>
      </div>
    </div>
  )
}

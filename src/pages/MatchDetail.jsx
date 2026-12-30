import { Fragment, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, Map as MapIcon, Clock, Medal } from 'lucide-react'
import { getMatch } from '../api'
import Avatar from '../components/Avatar'

export default function MatchDetail() {
  const { id } = useParams()
  const [match, setMatch] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    setMatch(null)
    setError(false)
    getMatch(id).then(setMatch).catch(() => setError(true))
  }, [id])

  if (error) {
    return (
      <div className="container">
        <div className="page-head"><h1>Матч не найден</h1></div>
        <Link to="/matches" className="back-link"><ChevronLeft />Матчи</Link>
      </div>
    )
  }
  if (!match) return <div className="loading">Загрузка…</div>

  return (
    <div className="container">
      <div className="page-head">
        <Link to="/matches" className="back-link"><ChevronLeft />Матчи</Link>
      </div>

      <div className="match-header">
        <span className="team team-red">
          <span className="team-dot red" style={{ marginRight: 10 }} />{match.teams[0].name}
        </span>
        <span className="score">{match.teams[0].score} : {match.teams[1].score}</span>
        <span className="team right team-blue">
          {match.teams[1].name}<span className="team-dot blue" style={{ marginLeft: 10 }} />
        </span>
      </div>

      <div className="team-strip" style={{ marginTop: 12 }}>
        <span className="red" />
        <span className="blue" />
      </div>

      <div className="meta-row" style={{ marginTop: 16, padding: '0 4px' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <MapIcon size={14} />{match.map}
        </span>
        <span>{match.mode}</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Clock size={14} />{match.duration}
        </span>
        <span>{match.when}</span>
        <span className="mvp-line"><Medal size={14} />МВП: <b>{match.mvp}</b></span>
      </div>
      <div className="meta-row" style={{ marginTop: 6, padding: '0 4px' }}>
        <span>ΣELO Красные: {match.balance.eloRed}</span>
        <span>·</span>
        <span>ΣELO Синие: {match.balance.eloBlue}</span>
        <span>·</span>
        <span>Разница: {match.balance.diff}</span>
      </div>

      <div className="section" style={{ paddingBottom: 48 }}>
        <div className="table-scroll">
          <table className="table">
            <thead>
              <tr>
                <th className="th">Игрок</th>
                <th className="th">Убийства</th>
                <th className="th">Смерти</th>
                <th className="th">Беды</th>
                <th className="th">Δ ELO</th>
              </tr>
            </thead>
            <tbody>
              {match.teams.map((t) => (
                <Fragment key={t.name}>
                  <tr className="team-group">
                    <td colSpan={5}>
                      <span className={`team-dot ${t.color}`} style={{ marginRight: 8 }} />
                      <span className={`team-${t.color}`}>{t.name}</span>
                      {' · '}ΣELO {t.elo}
                    </td>
                  </tr>
                  {t.players.map((p) => (
                    <tr key={p.name}>
                      <td>
                        <span className="player-cell">
                          <Avatar name={p.name} size={30} />
                          {p.name}
                        </span>
                      </td>
                      <td className="num">{p.kills}</td>
                      <td className="num">{p.deaths}</td>
                      <td className="num">{p.beds}</td>
                      <td>
                        <span className={p.delta > 0 ? 'positive' : p.delta < 0 ? 'negative' : 'muted'}>
                          {p.delta > 0 ? `+${p.delta}` : p.delta}
                        </span>
                      </td>
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

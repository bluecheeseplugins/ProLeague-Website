import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Swords, Users, Gamepad2, ArrowUpRight, Eye, ArrowRight, Medal } from 'lucide-react'
import { getStats, getLiveMatch, getPlayers, getTournaments } from '../api'
import Avatar from '../components/Avatar'
import DivisionBadge from '../components/DivisionBadge'

const MODES = [
  { icon: Swords, title: 'Ranked 4v4', text: 'Основной ладдер. Калибровка 10 игр, дивизионы от Дерева до Незерита, сезон 8–10 недель.' },
  { icon: Users, title: 'Ranked Doubles', text: 'Рейтинговые дуо 2 на 2 с отдельным ELO и своими сезонными наградами.' },
  { icon: Gamepad2, title: 'Казуал', text: 'Без рейтинга: разогрев, новые карты, свои лобби. В любое время.' },
]

const STEPS = [
  { title: 'Привяжи аккаунт', text: 'Зайди на сервер и выполни /link — код появится на сайте.' },
  { title: 'Пройди калибровку', text: '10 рейтинговых игр определят твой стартовый дивизион.' },
  { title: 'Играй сезон', text: 'Каждый матч влияет на ELO. Топ-16 выходят в плей-офф кубка.' },
]

export default function Home() {
  const [stats, setStats] = useState(null)
  const [live, setLive] = useState(null)
  const [top, setTop] = useState([])
  const [tournaments, setTournaments] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    getStats().then(setStats)
    getLiveMatch().then(setLive)
    getPlayers().then((p) => setTop(p.slice(0, 5)))
    getTournaments().then((t) => setTournaments(t.slice(0, 3)))
  }, [])

  if (!stats || !live) return <div className="loading">Загрузка…</div>

  const leader = top[0]

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>Рейтинговый BedWars. Как FACEIT — только в Minecraft.</h1>
            <p className="hero-sub">
              Собственный сервер 1.8.8, честный матчмейкинг, сезоны и турниры.
              Пройди калибровку и поднимайся от Дерева до Незерита.
            </p>
            <div className="hero-actions">
              <Link to="/link" className="btn btn-lg">Играть</Link>
              <Link to="/leaderboard" className="btn btn-lg btn-ghost">Смотреть рейтинг</Link>
            </div>
            <div className="hero-stats">
              <div>
                <div className="stat-value">{stats.online}</div>
                <div className="stat-label">Онлайн</div>
              </div>
              <div>
                <div className="stat-value">{stats.today}</div>
                <div className="stat-label">Матчей сегодня</div>
              </div>
              <div>
                <div className="stat-value">{stats.prize}</div>
                <div className="stat-label">Призовой фонд</div>
              </div>
            </div>
          </div>

          <div className="side-stack">
            <div className="card">
              <div className="card-head">
                <span className="card-title">Сейчас в эфире</span>
                <span className="badge-live"><span className="dot-live" />LIVE</span>
              </div>
              {live.teams.map((t) => (
                <div className="team-row" key={t.name}>
                  <span className={`team-label team-${t.color}`}>
                    <span className={`team-dot ${t.color}`} />
                    {t.name}
                  </span>
                  <span className="team-score">{t.score}</span>
                </div>
              ))}
              <div className="team-strip" aria-hidden="true">
                <span className="red" />
                <span className="blue" />
              </div>
              <div className="meta-row">
                <span>{live.map}</span>
                <span>·</span>
                <span>{live.mode}</span>
                <span>·</span>
                <span>{live.time}</span>
                <span className="viewers"><Eye />{live.viewers}</span>
              </div>
              <div className="meta-row" style={{ marginTop: 6 }}>
                <span>ΣELO {live.balance.eloRed} : {live.balance.eloBlue}</span>
                <span>·</span>
                <span>Δ {live.balance.diff}</span>
              </div>
            </div>

            {leader ? (
              <Link to={`/player/${leader.id}`} className="card card-hover">
                <div className="card-head">
                  <span className="card-title">Игрок недели</span>
                  <ArrowUpRight size={16} />
                </div>
                <div className="mini-player">
                  <Avatar name={leader.name} size={52} />
                  <div className="info">
                    <div className="name">{leader.name}</div>
                    <div className="sub"><DivisionBadge elo={leader.elo} /> · {leader.country}</div>
                  </div>
                  <span className="elo">{leader.elo}</span>
                </div>
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <h2>Режимы</h2>
          </div>
          <div className="grid-3">
            {MODES.map((m) => (
              <div className="card mode-card" key={m.title}>
                <div className="icon-box"><m.icon /></div>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <h2>Топ ладдера</h2>
            <Link to="/leaderboard" className="section-link">Весь рейтинг <ArrowUpRight /></Link>
          </div>
          <div className="table-scroll">
            <table className="table">
              <thead>
                <tr>
                  <th className="th">#</th>
                  <th className="th">Игрок</th>
                  <th className="th">Дивизион</th>
                  <th className="th">ELO</th>
                  <th className="th">Винрейт</th>
                </tr>
              </thead>
              <tbody>
                {top.map((p) => (
                  <tr key={p.id} className="row" onClick={() => navigate(`/player/${p.id}`)}>
                    <td className="rank">{p.rank}</td>
                    <td>
                      <span className="player-cell">
                        <Avatar name={p.name} size={30} />
                        <span>
                          {p.name}
                          <span className="sub">{p.country}</span>
                        </span>
                      </span>
                    </td>
                    <td><DivisionBadge elo={p.elo} /></td>
                    <td className="elo">{p.elo}</td>
                    <td className="num">{p.winrate}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <h2>Турниры</h2>
            <Link to="/tournaments" className="section-link">Все турниры <ArrowUpRight /></Link>
          </div>
          <div className="grid-3">
            {tournaments.map((t) => (
              <Link to={`/tournament/${t.id}`} className="card card-hover" key={t.id}>
                <span className={`status ${t.status}`}>
                  {t.status === 'live' ? <span className="dot-live" /> : null}
                  {t.status === 'live' ? 'Live' : t.status === 'upcoming' ? 'Скоро' : 'Завершён'}
                </span>
                <h3 style={{ marginTop: 12, fontSize: 17, fontWeight: 700 }}>{t.name}</h3>
                <p style={{ marginTop: 6, fontSize: 14, color: '#5f5f5f' }}>{t.date} · {t.format}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 16, alignItems: 'baseline' }}>
                  <span className="elo">{t.prize}</span>
                  <span className="sub">{t.registered}/{t.slots} слотов</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <h2>Как начать</h2>
          </div>
          <div className="grid-3">
            {STEPS.map((s, i) => (
              <div className="card" key={s.title}>
                <div className="display" style={{ fontSize: 22, fontWeight: 700, color: '#c5c5c5' }}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <h3 style={{ marginTop: 14, fontSize: 17, fontWeight: 700 }}>{s.title}</h3>
                <p style={{ marginTop: 6, fontSize: 14, color: '#5f5f5f' }}>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="banner">
        <div className="container">
          <h2>Готов войти в ладдер?</h2>
          <p>Привяжи аккаунт и начни с калибровки. Первый сезон — уже идёт.</p>
          <div className="banner-actions">
            <Link to="/link" className="btn btn-lg btn-white">Привязать аккаунт</Link>
            <Link to="/rules" className="btn btn-lg btn-dark-ghost">Правила</Link>
          </div>
        </div>
      </section>
    </>
  )
}

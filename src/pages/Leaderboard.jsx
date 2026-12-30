import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { getPlayers } from '../api'
import Avatar from '../components/Avatar'
import DivisionBadge from '../components/DivisionBadge'
import { divisions } from '../data'

const PER_PAGE = 10

export default function Leaderboard() {
  const [players, setPlayers] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [div, setDiv] = useState('all')
  const [page, setPage] = useState(1)
  const navigate = useNavigate()

  useEffect(() => {
    getPlayers().then((p) => {
      setPlayers(p)
      setLoading(false)
    })
  }, [])

  const filtered = useMemo(() => {
    return players.filter((p) => {
      const q = query.trim().toLowerCase()
      const matchQ = !q || p.name.toLowerCase().includes(q) || p.country.toLowerCase().includes(q)
      if (div !== 'all') {
        const i = divisions.findIndex((d) => d.id === div)
        const min = divisions[i].min
        const max = i > 0 ? divisions[i - 1].min : Infinity
        if (p.elo < min || p.elo >= max) return false
      }
      return matchQ
    })
  }, [players, query, div])

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const current = Math.min(page, pages)
  const slice = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE)

  const onFilter = (fn) => {
    fn()
    setPage(1)
  }

  return (
    <div className="container">
      <div className="page-head">
        <h1>Рейтинг сезона 4</h1>
        <p className="lead">Обновляется после каждого завершённого матча.</p>
      </div>

      <div className="controls">
        <div className="search">
          <Search />
          <input
            type="text"
            placeholder="Ник или страна"
            value={query}
            onChange={(e) => onFilter(() => setQuery(e.target.value))}
          />
        </div>
        <div className="spacer" />
        {[{ id: 'all', name: 'Все' }, ...divisions].map((d) => (
          <button
            key={d.id}
            className={`chip${div === d.id ? ' active' : ''}`}
            onClick={() => onFilter(() => setDiv(d.id))}
          >
            {d.name}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading">Загрузка…</div>
      ) : (
        <>
          <div className="table-scroll">
            <table className="table">
              <thead>
                <tr>
                  <th className="th">#</th>
                  <th className="th">Игрок</th>
                  <th className="th">Дивизион</th>
                  <th className="th">ELO</th>
                  <th className="th">Победы</th>
                  <th className="th">Поражения</th>
                  <th className="th">Винрейт</th>
                  <th className="th">Серия</th>
                </tr>
              </thead>
              <tbody>
                {slice.map((p) => (
                  <tr
                    key={p.id}
                    className={`row${p.rank <= 3 ? ' top' : ''}`}
                    onClick={() => navigate(`/player/${p.id}`)}
                  >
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
                    <td className="num">{p.wins}</td>
                    <td className="num">{p.losses}</td>
                    <td className="num">{p.winrate}%</td>
                    <td>
                      {p.streak > 0 ? (
                        <span className="streak hot"><TrendingUp />{p.streak}</span>
                      ) : p.streak < 0 ? (
                        <span className="streak cold"><TrendingDown />{Math.abs(p.streak)}</span>
                      ) : (
                        <span className="streak cold"><Minus />0</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                className={`page-btn${n === current ? ' active' : ''}`}
                onClick={() => setPage(n)}
              >
                {n}
              </button>
            ))}
            <span className="page-note">
              Показаны {(current - 1) * PER_PAGE + 1}–{Math.min(current * PER_PAGE, filtered.length)} из {filtered.length}
            </span>
          </div>
        </>
      )}
    </div>
  )
}

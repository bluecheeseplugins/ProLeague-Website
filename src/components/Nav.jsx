import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Swords, Menu, X, Link2 } from 'lucide-react'

const LINKS = [
  ['/leaderboard', 'Рейтинг'],
  ['/matches', 'Матчи'],
  ['/tournaments', 'Турниры'],
  ['/premium', 'Премиум'],
  ['/rules', 'Правила'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className={`nav${open ? ' nav-open' : ''}`}>
      <div className="container nav-inner">
        <Link to="/" className="nav-logo" onClick={() => setOpen(false)}>
          <span className="logo-mark"><Swords /></span>
          BedForge
        </Link>

        <nav className="nav-links">
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-right">
          <Link to="/link" className="btn btn-sm">
            <Link2 size={15} />
            Привязать аккаунт
          </Link>
          <button
            className="icon-btn burger"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div className="nav-mobile">
        {LINKS.map(([to, label]) => (
          <NavLink key={to} to={to} onClick={() => setOpen(false)}>
            {label}
          </NavLink>
        ))}
        <Link to="/link" className="btn" onClick={() => setOpen(false)}>
          <Link2 size={15} />
          Привязать аккаунт
        </Link>
      </div>
    </header>
  )
}

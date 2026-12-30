import { Link } from 'react-router-dom'
import { Swords } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="nav-logo">
              <span className="logo-mark"><Swords /></span>
              BedForge
            </Link>
            <p>Рейтинговая BedWars-лига на собственном сервере Minecraft 1.8.8.</p>
          </div>

          <div className="footer-col">
            <h4>Платформа</h4>
            <Link to="/leaderboard">Рейтинг</Link>
            <Link to="/matches">Матчи</Link>
            <Link to="/tournaments">Турниры</Link>
            <Link to="/premium">Премиум</Link>
          </div>

          <div className="footer-col">
            <h4>Ресурсы</h4>
            <Link to="/rules">Правила</Link>
            <Link to="/link">Привязка аккаунта</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 BedForge. Не аффилировано с Mojang AB.</span>
          <span className="server-status">
            <span className="status-dot" />
            Сервер: ожидает подключения
          </span>
        </div>
      </div>
    </footer>
  )
}

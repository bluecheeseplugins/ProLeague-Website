import { Link } from 'react-router-dom'
import { Check, Minus } from 'lucide-react'

const FEATURES = [
  'Ладдер и базовая статистика',
  'Приоритет в очереди',
  'Полная история матчей',
  'Расширенная статистика',
  'Эксклюзивный бейдж и титул',
  'Закрытые квалификации',
]

const PLANS = [
  { name: 'Free', price: '0 ₽', per: 'навсегда', features: [true, false, false, false, false, false] },
  { name: 'Про', price: '299 ₽', per: 'в месяц', features: [true, true, true, true, true, false], featured: true },
  { name: 'Легенда', price: '799 ₽', per: 'в месяц', features: [true, true, true, true, true, true] },
]

export default function Premium() {
  return (
    <div className="container">
      <div className="page-head">
        <h1>Премиум</h1>
        <p className="lead">Больше статистики, приоритет и косметика. Без игровых преимуществ.</p>
      </div>

      <div className="pricing">
        {PLANS.map((p) => (
          <div className={`price-card${p.featured ? ' featured' : ''}`} key={p.name}>
            <div className="price-name">{p.name}</div>
            <div className="price-value">{p.price}</div>
            <div className="price-per">{p.per}</div>
            <ul className="feature-list">
              {FEATURES.map((f, i) => (
                <li key={f} className={p.features[i] ? '' : 'off'}>
                  {p.features[i] ? <Check /> : <Minus />}
                  {f}
                </li>
              ))}
            </ul>
            <Link to="/link" className={`btn btn-block${p.featured ? ' btn-white' : ''}`}>
              {p.name === 'Free' ? 'Начать' : 'Выбрать'}
            </Link>
          </div>
        ))}
      </div>

      <p className="price-note">Премиум не влияет на баланс и не даёт преимуществ в игре.</p>
    </div>
  )
}

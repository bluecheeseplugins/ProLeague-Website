import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Gamepad2, Copy, Check, AlertCircle, Info } from 'lucide-react'
import { linkAccount } from '../api'

const STEPS = [
  { icon: Gamepad2, title: 'Зайди на сервер', text: 'Подключись к BedForge 1.8.8 и введи /link.' },
  { icon: Copy, title: 'Скопируй код', text: 'Сервер выдаст 6-значный код в чате.' },
  { icon: Check, title: 'Введи код', text: 'Аккаунт привяжется к профилю на сайте.' },
]

export default function LinkAccount() {
  const [code, setCode] = useState('')
  const [state, setState] = useState({ status: 'idle', text: '' })

  const submit = async (e) => {
    e.preventDefault()
    if (code.length !== 6) {
      setState({ status: 'error', text: 'Код должен состоять из 6 символов.' })
      return
    }
    setState({ status: 'loading', text: 'Проверяем код…' })
    try {
      const player = await linkAccount(code)
      setState({ status: 'ok', text: `Аккаунт привязан: ${player.name}` })
    } catch (err) {
      setState({ status: 'error', text: err.message })
    }
  }

  return (
    <div className="link-wrap">
      <h1>Привязка аккаунта</h1>
      <p className="lead">Профиль на сайте и ник в ладдере — одно целое.</p>

      <div className="steps">
        {STEPS.map((s, i) => (
          <div className="step" key={s.title}>
            <span className="step-num">{i + 1}</span>
            <div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </div>
        ))}
      </div>

      <form className="link-card" onSubmit={submit}>
        <input
          className="code-input"
          type="text"
          inputMode="numeric"
          maxLength={6}
          placeholder="——————"
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/[^0-9]/g, ''))}
          aria-label="Код привязки"
        />
        <button type="submit" className="btn btn-block btn-lg" style={{ marginTop: 16 }} disabled={state.status === 'loading'}>
          {state.status === 'loading' ? 'Проверка…' : 'Привязать'}
        </button>

        {state.status === 'error' ? (
          <div className="msg"><AlertCircle />{state.text}</div>
        ) : null}
        {state.status === 'ok' ? (
          <div className="msg ok"><Check />{state.text}</div>
        ) : null}

        <div className="link-note">
          <Info />
          Сервер ещё не подключён к сайту. Демо-код: 000000.
        </div>
      </form>

      <div style={{ marginTop: 24 }}>
        <Link to="/leaderboard" className="back-link">Смотреть рейтинг</Link>
      </div>
    </div>
  )
}

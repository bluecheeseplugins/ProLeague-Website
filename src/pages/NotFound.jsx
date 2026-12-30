import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="notfound">
      <h1>404</h1>
      <p>Такой страницы нет.</p>
      <Link to="/" className="btn btn-lg">На главную</Link>
    </div>
  )
}

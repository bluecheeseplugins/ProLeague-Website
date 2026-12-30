import { divisionFor } from '../data'

export default function DivisionBadge({ elo }) {
  const d = divisionFor(elo)
  return (
    <span className="badge">
      <span className="dot" style={{ background: d.shade }} />
      {d.name}
    </span>
  )
}

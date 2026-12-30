const SHADES = ['#f0f0f0', '#ececec', '#f4f4f4', '#e8e8e8']

export default function Avatar({ name, size = 40 }) {
  const initials = name.slice(0, 2).toUpperCase()
  const h = name.split('').reduce((a, c) => a + c.charCodeAt(0), 0)
  const bg = SHADES[h % SHADES.length]
  return (
    <span
      className="avatar"
      style={{ width: size, height: size, fontSize: Math.max(11, size * 0.36), background: bg }}
      aria-hidden="true"
    >
      {initials}
    </span>
  )
}

// Балансировка команд: случайный выбор + минимизация разницы сумм ELO.
// Эту же функцию можно вызвать на сервере при создании матча (BedForge Core),
// чтобы сайт и сервер использовали один и тот же алгоритм.

export const TEAM_NAMES = ['Красные', 'Синие']

export const BALANCE_EQUATION = '|ΣELO(Красные) − ΣELO(Синие)| → min'

export function shuffle(items, rng = Math.random) {
  const a = items.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function sumElo(list) {
  return list.reduce((s, p) => s + p.elo, 0)
}

// Перебор всех разбиений для небольших пулов (8 игроков → 70 вариантов).
function bestByEnumeration(pool, teamSize) {
  let best = null
  let bestDiff = Infinity
  const chosen = new Array(teamSize)
  const used = new Array(pool.length).fill(false)

  function rec(start, depth, sum) {
    if (depth === teamSize) {
      const total = sumElo(pool)
      const diff = Math.abs(total - 2 * sum)
      if (diff < bestDiff) {
        bestDiff = diff
        best = chosen.slice()
      }
      return
    }
    for (let i = start; i <= pool.length - (teamSize - depth); i++) {
      used[i] = true
      chosen[depth] = i
      rec(i + 1, depth + 1, sum + pool[i].elo)
      used[i] = false
    }
  }

  rec(0, 0, 0)
  return best
}

// Для больших пулов: несколько случайных стартов и локальные обмены.
function bestBySwaps(pool, teamSize, rng) {
  let best = null
  let bestDiff = Infinity
  const total = sumElo(pool)

  for (let attempt = 0; attempt < 40; attempt++) {
    const shuffled = shuffle(pool, rng)
    const a = shuffled.slice(0, teamSize)
    const b = shuffled.slice(teamSize)
    let sa = sumElo(a)
    let diff = Math.abs(total - 2 * sa)

    let improved = true
    while (improved) {
      improved = false
      for (let i = 0; i < a.length; i++) {
        for (let j = 0; j < b.length; j++) {
          const nextSa = sa - a[i].elo + b[j].elo
          const nextDiff = Math.abs(total - 2 * nextSa)
          if (nextDiff < diff) {
            ;[a[i], b[j]] = [b[j], a[i]]
            sa = nextSa
            diff = nextDiff
            improved = true
          }
        }
      }
    }

    if (diff < bestDiff) {
      bestDiff = diff
      best = a.slice()
    }
    if (bestDiff === 0) break
  }

  const picked = new Set(best.map((p) => p.id))
  return [best, pool.filter((p) => !picked.has(p.id))]
}

// candidates: игроки с { id, name, elo }. teamSize: 4 для 4v4, 2 для doubles.
export function balanceTeams(candidates, teamSize = 4, rng = Math.random) {
  const need = teamSize * 2
  const pool = candidates.length > need
    ? shuffle(candidates, rng).slice(0, need)
    : candidates.slice()

  let sideA
  let sideB
  const combos = comboCount(pool.length, teamSize)

  if (combos <= 30000) {
    const idx = bestByEnumeration(pool, teamSize)
    const picked = new Set(idx.map((i) => pool[i].id))
    sideA = idx.map((i) => pool[i])
    sideB = pool.filter((p) => !picked.has(p.id))
  } else {
    ;[sideA, sideB] = bestBySwaps(pool, teamSize, rng)
  }

  // Случайно определяем, какая сторона станет Красными
  const flip = rng() < 0.5
  const red = flip ? sideB : sideA
  const blue = flip ? sideA : sideB
  const eloRed = sumElo(red)
  const eloBlue = sumElo(blue)

  return {
    teams: [
      { name: TEAM_NAMES[0], color: 'red', elo: eloRed, players: red },
      { name: TEAM_NAMES[1], color: 'blue', elo: eloBlue, players: blue },
    ],
    eloRed,
    eloBlue,
    diff: Math.abs(eloRed - eloBlue),
  }
}

function comboCount(n, k) {
  let r = 1
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i
  return Math.round(r)
}

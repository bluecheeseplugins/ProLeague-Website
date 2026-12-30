// Демо-данные платформы. Всё, что здесь есть, заменяется на реальные
// данные от Minecraft-сервера через src/api.js — сайт об этом не знает.
// Матчи собираются функцией balanceTeams из matchmaking.js: случайный состав
// + минимизация |ΣELO(Красные) − ΣELO(Синие)|.

import { balanceTeams, TEAM_NAMES } from './matchmaking.js'

export { TEAM_NAMES }

export const divisions = [
  { id: 'netherite', name: 'Незерит', min: 2400, shade: '#111111' },
  { id: 'diamond', name: 'Алмаз', min: 2000, shade: '#3d3d3d' },
  { id: 'gold', name: 'Золото', min: 1600, shade: '#6e6e6e' },
  { id: 'iron', name: 'Железо', min: 1200, shade: '#a3a3a3' },
  { id: 'wood', name: 'Дерево', min: 0, shade: '#cfcfcf' },
]

export function divisionFor(elo) {
  return divisions.find((d) => elo >= d.min) || divisions[divisions.length - 1]
}

export function hashStr(s) {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

export function mulberry(seed) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function makeHistory(id, elo, n = 20) {
  const rnd = mulberry(hashStr(id))
  const pts = []
  let cur = elo - 140
  for (let i = 0; i < n; i++) {
    cur += (rnd() * 2 - 1) * 24 + (elo - cur) * 0.08
    pts.push(Math.round(cur))
  }
  pts.push(elo)
  return pts
}

export function formFor(p) {
  const rnd = mulberry(hashStr(p.id + ':form'))
  const wr = p.wins / (p.wins + p.losses)
  return Array.from({ length: 10 }, () => rnd() < wr)
}

const BASE_PLAYERS = [
  { name: 'Nailik', country: 'RU', elo: 2612, wins: 312, losses: 141 },
  { name: 'Splice', country: 'BY', elo: 2487, wins: 289, losses: 152 },
  { name: 'Kvadro', country: 'RU', elo: 2391, wins: 261, losses: 148 },
  { name: 'Tima_Pro', country: 'RU', elo: 2288, wins: 240, losses: 139 },
  { name: 'Gexon', country: 'KZ', elo: 2196, wins: 218, losses: 121 },
  { name: 'Mikish', country: 'RU', elo: 2114, wins: 205, losses: 118 },
  { name: 'Faktym', country: 'UA', elo: 2042, wins: 190, losses: 112 },
  { name: 'Prixx', country: 'RU', elo: 1975, wins: 175, losses: 109 },
  { name: 'Lokyy', country: 'PL', elo: 1893, wins: 162, losses: 104 },
  { name: 'Dr1fter', country: 'RU', elo: 1810, wins: 151, losses: 98 },
  { name: 'KorD', country: 'DE', elo: 1724, wins: 140, losses: 95 },
  { name: 'Sunset', country: 'RU', elo: 1655, wins: 133, losses: 90 },
  { name: 'Vezunchik', country: 'BY', elo: 1578, wins: 121, losses: 86 },
  { name: 'Toretto', country: 'RU', elo: 1502, wins: 110, losses: 82 },
  { name: 'Knox', country: 'FR', elo: 1429, wins: 99, losses: 79 },
  { name: 'Blast', country: 'RU', elo: 1358, wins: 88, losses: 74 },
  { name: 'Zucky', country: 'UA', elo: 1287, wins: 79, losses: 70 },
  { name: 'Frost', country: 'RU', elo: 1211, wins: 70, losses: 66 },
  { name: 'Hazely', country: 'KZ', elo: 1139, wins: 63, losses: 62 },
  { name: 'Mistik', country: 'RU', elo: 1064, wins: 55, losses: 58 },
  { name: 'Obnovka', country: 'RU', elo: 991, wins: 48, losses: 55 },
  { name: 'Pupsen', country: 'BY', elo: 918, wins: 41, losses: 52 },
  { name: 'Sergo', country: 'RU', elo: 846, wins: 35, losses: 49 },
]

export const players = BASE_PLAYERS.map((p, i) => {
  const h = hashStr(p.name)
  const games = p.wins + p.losses
  return {
    ...p,
    id: p.name.toLowerCase().replace(/[^a-z0-9_]/g, ''),
    rank: i + 1,
    kills: p.wins * 7 + (h % 40),
    deaths: Math.round(games * 0.85) + (h % 30),
    beds: Math.round(p.wins * 1.6) + (h % 25),
    streak: (h % 7) - 3,
    premium: i < 5,
    winrate: Math.round((p.wins / games) * 100),
    history: makeHistory(p.name.toLowerCase(), p.elo),
  }
})

export function playerById(id) {
  return players.find((p) => p.id === id)
}

function statLine(name, matchId, won, rated) {
  const h = hashStr(name + ':' + matchId)
  const kills = (won ? 5 : 3) + (h % 7)
  const deaths = (won ? 3 : 6) + ((h >>> 4) % 5)
  const beds = won ? 1 + ((h >>> 8) % 2) : (h >>> 8) % 2
  const delta = rated ? (won ? 1 : -1) * (10 + ((h >>> 12) % 10)) : 0
  return { name, kills, deaths, beds, delta }
}

// Сборка демо-матча: случайный состав, честный баланс, случайная сторона победы.
function buildMatch(meta, teamSize, rated) {
  const { teams, eloRed, eloBlue, diff } = balanceTeams(players, teamSize)
  const winIdx = Math.random() < 0.5 ? 0 : 1
  const loseScore = teamSize === 4 ? 5 + Math.floor(Math.random() * 4) : 2 + Math.floor(Math.random() * 4)
  const winScore = teamSize === 4 ? 10 : 8

  const scored = teams.map((t, i) => ({
    ...t,
    score: i === winIdx ? winScore : loseScore,
    players: t.players.map((p) => statLine(p.name, meta.id, i === winIdx, rated)),
  }))

  const all = scored.flatMap((t) => t.players)
  const mvp = all.reduce((best, p) => (p.kills > best.kills ? p : best), all[0]).name

  return {
    id: meta.id,
    map: meta.map,
    mode: meta.mode,
    duration: meta.duration,
    when: meta.when,
    mvp,
    balance: { eloRed, eloBlue, diff },
    teams: scored,
  }
}

const LIVE_META = { id: 'live', map: 'Замок', mode: 'Ranked 4v4', duration: '', when: '' }
const live = buildMatch(LIVE_META, 4, true)
live.time = '12:34'
live.viewers = 148
live.teams[0].score = 7
live.teams[1].score = 5
export const liveMatch = live

const MATCH_META = [
  { id: 'm1', map: 'Остров', mode: 'Ranked 4v4', duration: '14:02', when: '12 мин назад', teamSize: 4, rated: true },
  { id: 'm2', map: 'Замок', mode: 'Ranked 4v4', duration: '11:47', when: '38 мин назад', teamSize: 4, rated: true },
  { id: 'm3', map: 'Пустыня', mode: 'Doubles', duration: '9:31', when: '1 ч назад', teamSize: 2, rated: true },
  { id: 'm4', map: 'Небеса', mode: 'Ranked 4v4', duration: '16:20', when: '2 ч назад', teamSize: 4, rated: true },
  { id: 'm5', map: 'Лава', mode: 'Казуал', duration: '12:10', when: '3 ч назад', teamSize: 4, rated: false },
  { id: 'm6', map: 'Деревня', mode: 'Турнир', duration: '13:55', when: '5 ч назад', teamSize: 4, rated: true },
]

export const matches = MATCH_META.map((m) => buildMatch(m, m.teamSize, m.rated))

export function matchById(id) {
  return matches.find((m) => m.id === id)
}

const names = (n, offset = 0) => players.slice(offset, offset + n).map((p) => p.name)

export const tournaments = [
  {
    id: 'cup4', name: 'BedForge Cup #4', status: 'live', mode: '4v4', format: 'BO3 · плей-офф 16',
    date: '30 дек — 2 янв', prize: '30 000 ₽', slots: 16, registered: 14, winner: null,
    stages: ['Групповой этап · 30 дек', 'Четвертьфинал · 1 янв', 'Финал · 2 янв'],
    participants: names(14),
  },
  {
    id: 'finals4', name: 'Финал сезона 4', status: 'upcoming', mode: '4v4', format: 'BO5 · финал 8',
    date: '10 янв', prize: '50 000 ₽', slots: 8, registered: 5, winner: null,
    stages: ['Квалификация · 4 янв', 'Полуфинал · 9 янв', 'Финал · 10 янв'],
    participants: names(5),
  },
  {
    id: 'weekly', name: 'Weekly Qualifier', status: 'upcoming', mode: '4v4', format: 'BO1 · сетка',
    date: 'Каждую субботу, 19:00', prize: '10 000 ₽', slots: 32, registered: 21, winner: null,
    stages: ['Сетка · каждую субботу'],
    participants: names(21),
  },
  {
    id: 'newcomers', name: 'Newcomers Open', status: 'upcoming', mode: '4v4', format: 'BO3 · плей-офф 16',
    date: '4 янв', prize: '15 000 ₽ + Премиум', slots: 16, registered: 9, winner: null,
    stages: ['Групповой этап · 4 янв', 'Плей-офф · 5 янв'],
    participants: names(9, 10),
  },
  {
    id: 'cup3', name: 'BedForge Cup #3', status: 'finished', mode: '4v4', format: 'BO3 · плей-офф 16',
    date: '15 дек', prize: '30 000 ₽', slots: 16, registered: 16, winner: 'Nailik',
    stages: ['1/8 · 14 дек', '1/4 · 15 дек', 'Финал · 15 дек'],
    participants: names(16),
  },
  {
    id: 'doubles', name: 'Doubles Clash', status: 'finished', mode: '2v2', format: 'BO3 · сетка',
    date: '8 дек', prize: '12 000 ₽', slots: 16, registered: 12, winner: 'Prixx / Lokyy',
    stages: ['Сетка · 8 дек'],
    participants: names(12),
  },
]

export function tournamentById(id) {
  return tournaments.find((t) => t.id === id)
}

export const siteStats = {
  online: '1 284',
  today: '3 412',
  prize: '50 000 ₽',
  season: 4,
}

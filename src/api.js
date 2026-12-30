// Единственная точка контакта сайта с сервером.
// Сейчас отдаёт демо-данные из src/data.js.
// Когда Minecraft-сервер будет готов, замените тела функций на
// fetch() к API BedForge Core — страницы менять не придётся.

import {
  players, playerById, matches, matchById,
  tournaments, tournamentById, liveMatch, siteStats,
} from './data'

const delay = (ms) => new Promise((r) => setTimeout(r, ms))

export async function getPlayers() {
  await delay(60)
  return players
}

export async function getPlayer(id) {
  await delay(60)
  const p = playerById(id)
  if (!p) throw new Error('Игрок не найден')
  return p
}

export async function getMatches() {
  await delay(60)
  return matches
}

export async function getMatch(id) {
  await delay(60)
  const m = matchById(id)
  if (!m) throw new Error('Матч не найден')
  return m
}

export async function getLiveMatch() {
  await delay(30)
  return liveMatch
}

export async function getTournaments() {
  await delay(60)
  return tournaments
}

export async function getTournament(id) {
  await delay(60)
  const t = tournamentById(id)
  if (!t) throw new Error('Турнир не найден')
  return t
}

export async function getStats() {
  await delay(30)
  return siteStats
}

// Привязка аккаунта. Сервер пока не подключён, поэтому код 000000 —
// демо-успех, любой другой код — честная ошибка.
export async function linkAccount(code) {
  await delay(400)
  if (code === '000000') {
    return { name: 'BedForge Player', id: 'demo' }
  }
  throw new Error('Сервер не подключён. Запусти сервер и выполни /link, чтобы получить код.')
}

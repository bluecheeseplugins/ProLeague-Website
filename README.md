# BedForge — сайт BedWars Pro League

Многостраничный интерфейс на React + Vite + JSX + CSS.
Сайт полностью готов; к Minecraft-серверу относится только `src/api.js`.

## Запуск

```bash
npm install
npm run dev
npm run build
```

## Страницы

| Маршрут | Страница |
|---|---|
| `/` | Главная: live-матч, топ, режимы, турниры |
| `/leaderboard` | Рейтинг, поиск, фильтр по дивизионам, пагинация |
| `/player/:id` | Профиль: ELO, график, форма, матчи, награды |
| `/matches` | Список матчей с фильтром по режиму |
| `/match/:id` | Протокол матча, таблица игроков, Δ ELO |
| `/tournaments` | Турниры и статусы |
| `/tournament/:id` | Расписание, слоты, участники |
| `/rules` | Правила и наказания |
| `/premium` | Тарифы |
| `/link` | Привязка аккаунта по коду `/link` |

## Подключение Minecraft-стороны

Все вызовы данных проходят через `src/api.js`. Страницы не обращаются ни к
`src/data.js`, ни к серверу напрямую. Чтобы подключить сервер, замените тела
функций в `src/api.js` на запросы к REST API BedForge Core — разметка и
компоненты менять не нужно.

### Ожидаемый контракт API

| Функция | Эндпоинт | Ответ |
|---|---|---|
| `getStats()` | `GET /api/stats` | `{ online, today, prize, season }` |
| `getLiveMatch()` | `GET /api/matches/live` | `{ id, map, mode, time, viewers, balance, teams: [{name, color, score, elo}] }` |
| `getPlayers()` | `GET /api/players` | `Player[]` |
| `getPlayer(id)` | `GET /api/players/:id` | `Player` |
| `getMatches()` | `GET /api/matches` | `Match[]` |
| `getMatch(id)` | `GET /api/matches/:id` | `Match` |
| `getTournaments()` | `GET /api/tournaments` | `Tournament[]` |
| `getTournament(id)` | `GET /api/tournaments/:id` | `Tournament` |
| `linkAccount(code)` | `POST /api/link` | `{ name, id }`; при ошибке throwing `Error` |

### Форматы сущностей

```js
Player = {
  id, name, country, elo, wins, losses, kills, deaths, beds,
  rank, winrate, streak, premium, history: number[]
}
Match = {
  id, map, mode, duration, when, mvp,
  balance: { eloRed, eloBlue, diff },
  teams: [
    { name: 'Красные'|'Синие', color: 'red'|'blue', score, elo,
      players: [{ name, kills, deaths, beds, delta }] }
  ]
}
Tournament = {
  id, name, status: 'live'|'upcoming'|'finished', mode, format,
  date, prize, slots, registered, winner, stages: string[], participants: string[]
}
```

### Формирование команд

В каждом матче ровно две команды: `Красные` и `Синие`. `src/matchmaking.js`
реализует честный алгоритм: случайная перестановка игроков в пуле, затем из всех
разбиений на две равные части выбирается то, что минимизирует
`|ΣELO(Красные) − ΣELO(Синие)|`; для больших пулов используется случайный
перезапуск с локальными обменами. Цвет стороны тоже определяется случайно.
Сервер может использовать ту же функцию `balanceTeams()` при создании матча.

### Привязка аккаунта

Игрок выполняет `/link` на сервере → BedForge Core генерирует 6-значный код
(TTL 10 минут) → игрок вводит его на `/link` → `POST /api/link` связывает
Minecraft-UUID с аккаунтом сайта. Пока сервер не подключён, демо-код `000000`
возвращает успех; любой другой код выдаёт ошибку с пояснением.

Демо-данные лежат в `src/data.js` и удаляются вместе с заменой `src/api.js`.

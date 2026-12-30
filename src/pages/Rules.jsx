import { BALANCE_EQUATION } from '../matchmaking'

export default function Rules() {
  return (
    <div className="container rules">
      <div className="page-head">
        <h1>Правила</h1>
        <p className="lead">Рейтинговые правила, наказания и апелляции.</p>
      </div>

      <section className="rules-section">
        <h2>Рейтинговый матч</h2>
        <ol className="rules-list">
          <li>Режимы: Ranked 4v4 и Doubles 2v2. Калибровка — 10 игр.</li>
          <li>Победа: уничтожить кровать соперника и выиграть бой.</li>
          <li>Поражение: потеря своей кровати и смерть всей команды.</li>
          <li>Лив из матча: −25 ELO и штраф 5 минут на очередь.</li>
          <li>Отмена матча до 5-й минуты — без штрафа.</li>
        </ol>
      </section>

      <section className="rules-section">
        <h2>Матчмейкинг и состав команд</h2>
        <ol className="rules-list">
          <li>Очередь только с привязанным аккаунтом.</li>
          <li>Окно поиска ±200 ELO, расширяется со временем.</li>
          <li>Ready-check 15 секунд: нет ответа — кик из очереди.</li>
          <li>Всегда две команды: Красные и Синие. Состав собирается случайно из пула игроков.</li>
          <li>Баланс по уравнению: <b>{BALANCE_EQUATION}</b> — из всех разбиений выбирается то, где разница сумм ELO минимальна.</li>
          <li>Назначение цвета решается случайно: игроки не закреплены за Красными или Синими заранее.</li>
        </ol>
      </section>

      <section className="rules-section">
        <h2>Наказания</h2>
        <div className="penalty-grid">
          <div className="penalty">
            <h4>Предупреждение</h4>
            <p>Первое нарушение правил поведения в чате или игре.</p>
          </div>
          <div className="penalty">
            <h4>Бан 3 дня</h4>
            <p>Повторное нарушение, токсичность, намеренные ливы из матча.</p>
          </div>
          <div className="penalty">
            <h4>Бан навсегда</h4>
            <p>Читы, мультиаккаунты в ладдере, бой с игроками против правил.</p>
          </div>
        </div>
      </section>

      <section className="rules-section">
        <h2>Апелляции</h2>
        <ol className="rules-list">
          <li>Подача — через форму на сайте в течение 7 дней после наказания.</li>
          <li>Разбор занимает 24–48 часов, решение окончательное.</li>
          <li>Демки матчей хранятся 30 дней и прикладываются к апелляции.</li>
        </ol>
      </section>

      <section className="rules-section" style={{ paddingBottom: 56 }}>
        <h2>Честная игра</h2>
        <ol className="rules-list">
          <li>Серверный античит + репорты игроков + оверы на турнирах.</li>
          <li>Репорт привязывается к матчу, модератор смотрит демку.</li>
          <li>Публичная история наказаний — в профиле игрока.</li>
        </ol>
      </section>
    </div>
  )
}

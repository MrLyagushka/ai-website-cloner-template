# Page brief: happ.promo/kak-skachat-happ-na-iphone/

Источник: https://happ.promo/kak-skachat-happ-na-iphone/ (Astro, статический HTML, ru).
Снято 2026-11-29 через curl (HTTP 200, 50 281 байт). Браузерных скриншотов нет —
в сессии недоступен браузерный инструмент; извлечение выполнено по HTML/CSS/JS
(допустимо по скиллу: «prefer direct HTTP … when practical»).

## Route map

| Источник | Локально | Владелец файлов |
|---|---|---|
| /kak-skachat-happ-na-iphone/ | `/` (первый клон заменяет нетронутый шаблонный homepage) | src/app/page.tsx, src/app/layout.tsx, src/components/sites/happ-promo/* |

Все остальные ссылки сайта (/skachat/, /klyuch/, /besplatno/, /faq/, …) —
относительные (домен-независимые, работают на localhost и любом будущем домене).
Их маршруты обслуживает catch-all заглушка `src/app/[...slug]/page.tsx`
(25 путей из шапки/подвала/CTA, SSG через generateStaticParams, «раздел ещё
не перенесён» + кнопка «На главную»). `trailingSlash: true` в next.config.ts
сохраняет Astro-стиль URL без редиректов. Внутренние ссылки — `next/link`.
Внешние: support.apple.com, apps.apple.com, happ.info, lk.happ.promo/support — как в источнике.
Абсолютные https://happ.promo остались только в SEO-метаданных (canonical, og,
JSON-LD) — заменить на будущий домен при деплое.

## Дизайн-токены (Base.css, :root)

- Фон `#130f1c` + два radial-gradient (lilac 85% -10%, amber -10% 10%); color-scheme: dark.
- --paper:#1f1a2c; --paper-2:#282238; --ink:#f4f0fb; --ink-2:#d9d2e8; --muted:#a49cb8;
  --line:#f4f0fb1a; --line-2:#f4f0fb2e; --brand:#ffb547; --brand-2:#ffd58a; --brand-ink:#1a1206;
  --brand-soft:#ffb54724; --lilac:#b8a6ff; --night:#0d0a14; --ok:#5fd68f; --warn:#ff9b6b.
- Радиусы 12/18/26px; --ease:cubic-bezier(.22,1,.36,1); --wrap:1180px;
  .wrap = min(1180px, 100% - 32px).
- Шрифты: Manrope 600/700/800 (display), Golos Text 400/500/600 (body) — Google Fonts.
  body: 400 1.0625rem/1.65; h1: 800 clamp(2.1rem,1.4rem+3.4vw,4rem), ls -.035em;
  h2: 800 clamp(1.6rem,1.2rem+1.7vw,2.5rem); lead: clamp(1.08rem,1rem+.4vw,1.3rem), max 62ch.
- Ссылки: --brand-2, underline 1.5px #ffd58a73, offset 3px; hover --brand.
- focus-visible: 3px solid --brand, offset 3px.

## Порядок секций

1. skip-link «К содержанию» (скрыт до фокуса).
2. header.hdr — sticky, blur(14px) saturate(1.2), фон #130f1cb8, border-bottom --line,
   min-height 68px. Логотип: SVG-ключ 30×30 (circle r6.5 + path) + «happ.promo»
   (Manrope 800 1.25rem, .promo — muted). Навигация: Скачать/Настройка/Ошибки/Вопросы
   (pill hover). CTA «Получить ключ» (btn--sm; ≤440px текст «Ключ»).
   ≤900px: nav скрыт, burger 44×44 (2 полоски → крест), sheet fixed inset 68px 0 0,
   ссылки Manrope 700 1.3rem + «Бесплатный день», «Что такое Happ», CTA.
   Escape закрывает; ≥901px закрывает автоматически; body overflow hidden при открытом.
3. Хлебные крошки: Главная › Как скачать Happ на iPhone в России (chevron CSS).
4. article.wrap:
   - header.page-head: h1 (max 20ch), lead, «Обновлено 7 ноября 2026.» (muted .9rem).
   - figure.rd.rd--amber#rdemo — интерактивная схема телефона (см. ниже).
   - div.prose (max 760px): секции «Какой способ выбрать» (ul),
     «Способ 1. Второй Apple ID другой страны» (ol.steps 7 + note),
     «Способ 2. Сменить регион текущего Apple ID» (p + ol.steps 8 + note),
     «Частые проблемы» (ul 6), «Что дальше» (p).
     ol.steps: карточки --paper, radius 18, номер в круге 34px --brand-soft/--brand,
     padding 18px 20px 18px 68px, counter. li::marker --brand 700.
     note: --paper, inset 3px 0 0 --brand + 1px --line, radius 18, padding 16px 18px.
   - aside.kcta: gradient 135deg #2a2140→#1d1729 60%, radius 26, inset ring #ffb54740,
     padding clamp(24px,3vw,40px), margin 48px 0; заголовок Manrope 800
     clamp(1.4rem,1.1rem+1.2vw,2rem); кнопки «Получить ключ — от 250 ₽/мес» (btn)
     и «1 день бесплатно» (btn--ghost); SVG-ключ 280px, opacity .12, rotate(-20deg),
     absolute bottom -24 right -30.
   - div.prose > section.faq#faq: «Вопросы и ответы», 5 <details> (gap 10px grid):
     summary Manrope 700 1.05rem/1.35, padding 18px 20px, chevron 10px border 2px --brand
     rotate 45→-135 при open; ответ --ink-2, padding 0 20px 18px; open — ring --line-2.
   - section.rel: «Читайте также», grid--3 (auto-fit minmax 260px), карточки .rel__c:
     --paper, radius 18, padding 20, hover ring --brand + translateY(-2px).
5. footer.ftr — --night, border-top --line, margin-top 80, padding 56px 0 32px+safe-area.
   4 колонки (auto-fit minmax 200px): Скачать Happ (7), Настройка (6), Помощь (6), Ключ (6).
   Заголовки Manrope 700 1rem; ссылки muted, hover --brand-2. Дисклеймер (max 80ch,
   .88rem) + «© 2026 Krolik».
6. FAB (fixed right/bottom 16px, z25): «🎁 Попробовать бесплатно 1 день» (amber pill,
   wiggle 6s infinite delay 2s; ≤640px «1 день» скрыт, min-height 46) + круглая «Наверх»
   52px (--paper-2, hover --lilac). Логика: показ при scrollY > 0.8·innerHeight;
   скрыт при видимом footer (IO rootMargin -40px) и при скролле вниз на ≤640px
   (сброс направления через 1200ms). Клик «Наверх»: smooth scroll + focus логотипа.
7. KeyBuddy (.kb, fixed left 14 bottom 14, z24): маскот-ключ SVG 88×44 (глаза моргают
   5s, зрачки следуют за курсором ±1.2px при pointer:fine), реплика .kb__say
   (radius 16/16/16/4, --paper-2). Первый совет через 9s; после 18s бездействия —
   следующий совет (цикл 5 tips); показ 7s (клик по ключу — 8s, секрет — 10s).
   Hover любой .btn — ключ поворачивается -90°. Тройной клик по логотипу за 2.5s —
   случайный secret + is-secret (amber ring/glow) + 24 искр (spark, .9s).
   На ≤640px: bottom 76px+safe-area, svg 70×35, say max 190px .84rem.

## RegionDemo (figure.rd) — поведение из RegionDemo.js

- Grid: телефон minmax(0,300px) + шаги 1fr, gap clamp(20px,4vw,48px), padding clamp(18px,3vw,32px),
  radius 28, фон #ffffff0a, ring #ffffff1a. Акцент --a:#ffb547, --a2:#ffd58a, --ai:#1a1206.
- Телефон: aspect 9/19, max 300px, корпус gradient 160deg #2b2b30→#0c0c0e, radius 46,
  padding 10, inset ring 2px #3a3a40. Экран #f2f2f7, radius 38, шрифт 500 12px/1.3
  -apple-system…, цвет #111. Статус-бар 34px: «9:41», «остров» 74×20 чёрный, «▂▄▆ ◔».
- 10 экранов .sc (absolute inset 34px 0 0, padding 8px 12px): переход opacity/translateX(14px)
  .38s; активный .is-on. Экраны: 0 Сегодня (плитки gradient amber→#6b5cff и #ff8a65→#ffcf5c,
  таббар), 1 Учётная запись (ИИ/Иван Иванов/ivan@icloud.com), 2 Настройки учётной записи
  (Страна/регион: Россия), 3 Страна/регион (текст + «Изменить страну или регион»),
  4 Поиск страны (typed «Казах», список Казахстан/Канада/Кения/Кипр/Киргизия),
  5 Условия (8 линий-заглушек, «Принять»), 6 Способ оплаты (Нет ✓), 7 Адрес для счёта
  (typed: ул. Абая, 10 / Алматы / 050000 / +7 700 000 00 00; Страна: Казахстан),
  8 Поиск Happ (typed «Happ», карточка H / Happ — Proxy Utility / Flyfrog LLC / Загрузить),
  9 Готово (✓ 64px круг --a, pop .6s, «Happ установлен»).
- Typing: для каждого [data-type] текст печатается посимвольно 45ms, старт 250ms +
  380ms·индекс-поля; курсор «|» #0a84ff мигает .9s step-end. reduced-motion — сразу.
- Tap-индикатор: круг 34px, фон color-mix(--a 45%), ring 2px --a; через 450ms после
  смены экрана центрируется на [data-tap] текущего экрана (translate), через 1500ms —
  press-анимация scale(.7) .5s.
- Шаги справа: 10 кнопок (номер 24px круг + текст .95rem/1.4), неактивные opacity .62,
  активная — фон color-mix(--a 12%), номер --a/--ai. Клик по шагу/prev/next — пауза.
- Контролы: ‹ ❚❚/▶ › (36px круги #ffffff14) + прогресс-бар 4px (gradient --a→--a2,
  width = step/9·100%, transition none).
- Автоплей: 3200ms на шаг, только когда figure видима ≥35% (IO) и не paused;
  стартует автоматически (если не reduced-motion). Prev/next циклические (mod 10).
- ≤720px: одна колонка, телефон max 230px, заголовок по центру 1rem, виден только
  активный шаг (min-height 72px), подпись .rd__cap на всю ширину.
- figcaption: «Схема, а не снимок экрана: подписи в вашей версии iOS могут немного отличаться.»

## Ассеты

| Источник | Локально | Тип |
|---|---|---|
| /favicon.svg | public/sites/happ-promo/favicon.svg | SVG 311b |
| /favicon.ico | public/sites/happ-promo/favicon.ico | ICO |
| /apple-touch-icon.png | public/sites/happ-promo/apple-touch-icon.png | PNG |
| /og.png | public/sites/happ-promo/og.png | PNG |
| /_astro/Base.D8ap1a6I.css | docs/research/happ-promo/assets/Base.css | справка |
| /_astro/_info_.CPLbp6Cr.css | docs/research/happ-promo/assets/info.css | справка |
| /_astro/RegionDemo…js | docs/research/happ-promo/assets/RegionDemo.js | справка |
| /_astro/KeyBuddy…js | docs/research/happ-promo/assets/KeyBuddy.js | справка |

Картинок/видео в странице нет — вся графика CSS/SVG/эмодзи. Шрифты — через next/font/google
(Golos Text, Manrope; subsets latin+cyrillic).

## Не переносится (раскрыто)

- GTM (GTM-WK8MFL45), Яндекс.Метрика (114112705), track.js, Astro prefetch (page.js) —
  аналитика/фреймворк-обвязка, не визуальное поведение.
- data-reveal скрипт есть, но на этой странице нет ни одного [data-reveal] — не нужен.

## Верификация (2026-11-29)

- `npm run check`: lint 0 проблем, typecheck OK, build OK (статический `/`).
- Скриншоты Edge headless (`docs/design-references/happ-promo/`): desktop 1440
  (source/local, полные 6600px), mobile. Особенность инструмента: headless
  ограничивает ширину окна (~480px минимум), поэтому честный 390px получен через
  CDP `Emulation.setDeviceMetricsOverride` (скрипт `scripts/verify-happ-states.mjs`).
- CDP-проверки состояний (`states/`): burger открыл/Escape закрыл sheet; FAQ open;
  демо шаг 5 (typing «Казах», tap-индикатор, пауза «Продолжить», прогресс 4/9);
  FAB виден в середине страницы и скрыт у подвала; тройной клик по логотипу →
  секретный совет + is-secret; горизонтального overflow нет (390/390, 1440).
  Runtime-ошибок: нет.
- Исправлено по сравнению: нативные маркеры у `ol.steps` (правило `.prose ol`
  перебивало `list-style:none`) → добавлено `.prose ol.steps{list-style:none}`.
- Оставшиеся отличия: состояние авто-демо в момент скриншота зависит от тайминга
  захвата (шаг N разный у source/local) — поведение, не дефект.

## Кастомизация (2026-11-29, по запросу Олега)

Отступление от pixel-perfect фазы осознанное:
- Тема: янтарная → салатово-зелёная (палитра в `site.css`, скрипт
  `scripts/retheme-happ.mjs`; favicon и theme-color перекрашены).
- Бренд: Krolik → Lyagushka везде (тексты, подвал, JSON-LD).
- Терминология: «ключ» (подписка) → «ссылка на подписку»; имя маскота «Ключик»
  и «кликни по ключу в логотипе» оставлены — это график ключа, не подписка.
- Тариф/проба: «Получить ключ — от 250 ₽/мес» → «Купить подписку от 129 р/мес»;
  «1 день» → «14 дней» (CTA, шапка, FAB, подвал, prose).
- CTA-блок: серверы в 10 странах, один протокол VLESS Reality.
- Фиксы: обрезка ключа маскота при повороте -90° (`overflow: visible` на svg);
  «кривой» значок связи заменён на SVG-бары + батарея.
- Секции НЕ удалялись (Олег передумал); демо серверов (Япония/sub.krolik) в клоне
  отсутствует — задача пропущена.
- Повторная верификация: `npm run check` чисто; CDP-прогон states/01–07
  (включая 07-key-hover без обрезки); runtime-ошибок нет.
- Навигация (2026-11-29): все внутренние ссылки переведены с https://happ.promo/…
  на относительные + `next/link`; добавлена catch-all заглушка для 25 маршрутов.
  Проверено: `npm run check` чисто, все маршруты отдают 200 на localhost:3000,
  в HTML главной 30 относительных href, абсолютный happ.promo — только canonical.
- Надпись бренда (2026-11-29): видимый «happ.promo» → «happ.lyagushkas»
  (логотип шапки, aria-label, текст подвала). Длинный бренд не помещался рядом
  с CTA: на ≤900px шрифт логотипа `clamp(0.78rem, 3.9vw, 1.25rem)`, короткий
  лейбл CTA «Подписка» теперь с ≤640px (было ≤440px). CDP-замеры 320–900px:
  пересечений нет (запас ≥12px), скриншоты states/08-logo-390/1440.
- README.md переписан под проект: инструкция портирования на сервер через
  GitHub, замена SEO-домена, обновление, Docker-альтернатива.
- Деплой без сборки на сервере (2026-11-29): билд собирается на ноуте
  (`npm run check` + xcopy static/public внутрь `.next/standalone/`), затем
  `robocopy /MIR` зеркалит его в **deploy/** — отдельную от .next папку, которая
  и коммитится в GitHub (~30 МБ, 1680 файлов). Причина переноса: Олег чуть не
  закоммитил .next целиком. .gitignore: `/.next/`, `/node_modules/`,
  `/out/ /build/ /dist/` заякорены на корень (глобальные `dist/`/`node_modules/`
  прятали бы deploy/node_modules/next/dist). `install.sh` в корне: проверка
  deploy/ → Node 24 → pm2 + startup → nginx :80→:3000 → ufw → healthcheck;
  идемпотентен, домен опционален. Bundle проверен запуском `node deploy/server.js`
  на :3001 (главная, /skachat/, favicon, шрифт — 200). Win→Linux совместим:
  нативных swc в трейсе нет, sharp(win32) не используется (next/image нет).

# happ.lyagushkas — сайт на Next.js

Локальная версия гайда «Как скачать Happ на iPhone в России» (клон страницы
happ.promo/kak-skachat-happ-na-iphone/), кастомизированная под сервис Lyagushka:
салатово-зелёная тема, бренд `happ.lyagushkas`, «ссылка на подписку» вместо
«ключа», тариф «от 129 р/мес», проба 14 дней.

Вся внутренняя навигация — относительные ссылки (`/skachat/`, `/klyuch/`, …),
поэтому сайт работает на localhost и на любом домене без правок кода. Разделы,
которые ещё не перенесены, обслуживает catch-all заглушка
`src/app/[...slug]/page.tsx` (фирменная шапка/подвал + «раздел ещё не перенесён»).

## Стек и требования

- **Node.js ≥ 24** (`.nvmrc` = 24), npm
- Next.js 16 (App Router, Turbopack), React 19, TypeScript strict, Tailwind CSS v4
- `output: "standalone"` в `next.config.ts` — сборка даёт автономный сервер
- `trailingSlash: true` — URL со слэшем на конце, как в источнике

## Локальный запуск

```bash
npm ci          # установка зависимостей по lockfile
npm run dev     # дев-сервер: http://localhost:3000
npm run check   # lint + typecheck + production-сборка
```

Production-превью локально: `npm run build`, затем `npm run start`
(с standalone-конфигом Next выдаёт предупреждение — для сервера используйте
вариант с `server.js` ниже).

## Структура

```
src/app/page.tsx                  # главная (клон гайда)
src/app/[...slug]/page.tsx        # заглушки остальных разделов
src/components/sites/happ-promo/  # компоненты сайта + site.css (палитра, порт стилей)
public/sites/happ-promo/          # favicon, og.png, apple-touch-icon
docs/research/happ-promo/         # бриф страницы, карта маршрутов, верификация
scripts/                          # вспомогательные скрипты (retheme, CDP-проверки)
install.sh                        # деплой готового билда на сервер (без сборки)
deploy/                           # готовый билд, коммитится в GitHub
```

## Деплой: сборка на ноутбуке → GitHub → сервер без сборки

Схема: проект собирается **один раз на ноутбуке**, готовый билд копируется в
отдельную папку `deploy/` (~30 МБ: сервер + traced-зависимости + static +
public) и коммитится в GitHub вместе с исходниками. `.next/` при этом целиком
игнорируется git и в коммит не попадает. Сервер **ничего не собирает** —
`install.sh` ставит окружение и запускает уже собранное.

### 1. Сборка на ноутбуке (Windows)

```bat
npm ci
npm run check
xcopy /E /I /Y .next\static .next\standalone\.next\static
xcopy /E /I /Y public .next\standalone\public
robocopy .next\standalone deploy /MIR /NFL /NDL /NJH /NJS
```

`npm run check` = lint + typecheck + build; два `xcopy` докладывает статику и
public внутрь standalone; `robocopy /MIR` зеркалит всё в `deploy/` (удаляя
устаревшие файлы прошлых сборок). Коды возврата robocopy 0–7 = успех, 8+ =
ошибка. После этого `deploy/` — самодостаточный билд для сервера.

Локальная проверка готового bundle (без `npm run start`):

```bat
set PORT=3001
node deploy\server.js
```

→ http://localhost:3001 должен отдать главную, `/skachat/`, favicon и шрифты.

### 2. Push в GitHub (вместе с билдом)

Создайте пустой репозиторий на GitHub (без README/LICENSE), затем:

```bat
git add .
git commit -m "feat: сайт happ.lyagushkas + готовый билд для деплоя"
git remote add origin git@github.com:USER/REPO.git
git push -u origin master
```

`.gitignore` настроен так, что **коммитится только `deploy/`** (включая его
node_modules), а `.next/` целиком, корневой `node_modules/` и прочий мусор —
нет: `git status` не показывает `.next` вообще.
Билд занимает ~30 МБ / ~1600 файлов; каждая пересборка добавляет новые блобы в
историю git — если репозиторий распухнет, чистите историю или выносите билд в
GitHub Releases.

### 3. Сервер: клон + один скрипт

Ubuntu/Debian, пользователь с sudo (или root):

```bash
git clone https://github.com/USER/REPO.git /var/www/lyagushkas
cd /var/www/lyagushkas
bash install.sh example.com     # домен необязателен
```

`install.sh` (идемпотентен, повторный запуск = обновление):

1. проверяет, что готовый билд на месте (иначе подскажет собрать на ноутбуке);
2. ставит Node.js 24 (NodeSource), если его нет или версия ниже;
3. ставит pm2, запускает `deploy/server.js` на `0.0.0.0:3000`,
   делает `pm2 save` + `pm2 startup` (автозапуск после ребута);
4. ставит nginx и пишет reverse-proxy `:80 → :3000`
   (`sites-available/lyagushkas` или `conf.d/lyagushkas.conf`);
   без домена `server_name _` — сайт доступен по IP;
5. открывает 80/443 в ufw, если firewall активен;
6. healthcheck: `curl` главной и `/skachat/` через приложение и через nginx.

HTTPS после покупки домена (A-запись на IP сервера):

```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d example.com
```

### 4. Пропишите домен в SEO-метаданных

Навигация домен-независима, но метаданные пока содержат `happ.promo`. После
покупки домена замените его в:

- `src/app/layout.tsx` — `title` (суффикс), `metadataBase`/`canonical`,
  `openGraph.url`, `openGraph.siteName`, `images` (og-картинка лежит в
  `public/sites/happ-promo/og.png`, т.е. `https://ВАШ-ДОМЕН/sites/happ-promo/og.png`);
- `src/components/sites/happ-promo/structured-data.json` — `url`, `@id`,
  `logo`, пункты хлебных крошек.

Затем пересоберите на ноутбуке и выкатите (шаг 5).

### 5. Обновление сайта после правок

На ноутбуке:

```bat
npm run check
xcopy /E /I /Y .next\static .next\standalone\.next\static
xcopy /E /I /Y public .next\standalone\public
robocopy .next\standalone deploy /MIR /NFL /NDL /NJH /NJS
git add . && git commit -m "…" && git push
```

На сервере:

```bash
cd /var/www/lyagushkas
git pull && pm2 restart lyagushkas
```

(или `bash install.sh example.com` — скрипт сам перезапустит приложение и
обновит конфиг nginx).

### Совместимость билда Windows → Linux

В билде (`deploy/`) нет нативных swc-бинарников (Next 16 не тащит их в
runtime-трейс), а sharp собран под win32, но не используется: в проекте нет
`next/image`. Поэтому билд, собранный на Windows, работает на Linux-сервере
без пересборки. Для Alpine/musl используйте Debian/Ubuntu-сервер: скрипт
рассчитан на apt.

## Альтернатива: Docker

В репозитории есть multi-stage `Dockerfile` (Node 24, standalone) и
`docker-compose.yml`. Это альтернатива основной схеме: образ собирает проект
сам (внутри Docker), готовый билд из репозитория не используется.

```bash
docker compose up app --build -d   # приложение на порту 3000
# или вручную:
docker build -t lyagushkas .
docker run -d --name lyagushkas -p 3000:3000 --restart unless-stopped lyagushkas
```

nginx из `install.sh` проксирует на контейнер так же, как на pm2-процесс
(при совпадении порта 3000).

## Полезные команды

| Команда             | Назначение                          |
| ------------------- | ----------------------------------- |
| `npm run dev`       | дев-сервер с hot reload             |
| `npm run build`     | production-сборка                   |
| `npm run start`     | preview собранного приложения       |
| `npm run lint`      | ESLint                              |
| `npm run typecheck` | TypeScript strict                   |
| `npm run check`     | lint + typecheck + build            |

## Примечания

- Внешние ссылки оставлены намеренно: поддержка `lk.happ.promo/support`,
  официальный сайт приложения `happ.info`, App Store и справка Apple.
- Маскот «Ключик» и ключ в логотипе — графика, а не термин «ключ подписки».
- Доказательства верификации (скриншоты desktop/mobile, состояния интеракций) —
  в `docs/design-references/happ-promo/`, бриф — в `docs/research/happ-promo/`.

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
```

## Портирование на сервер через GitHub

Схема: локальная машина → push в GitHub → clone на сервере → сборка →
standalone-сервер за pm2 → nginx с доменом и HTTPS.

### 1. Опубликуйте репозиторий (локальная машина)

Создайте пустой репозиторий на GitHub (без README/LICENSE), затем:

```bash
git add .
git commit -m "feat: сайт happ.lyagushkas (клон гайда Happ + кастомизация)"
git remote add origin git@github.com:USER/REPO.git
git push -u origin master
```

`.next/`, `node_modules/` и служебные файлы уже в `.gitignore` — в репозиторий
уезжает только исходный код и ассеты.

### 2. Подготовьте сервер (Ubuntu/Debian)

```bash
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt-get install -y nodejs git nginx
node -v   # должно быть v24.x
```

### 3. Клонируйте и соберите

```bash
sudo mkdir -p /var/www && sudo chown $USER /var/www
git clone https://github.com/USER/REPO.git /var/www/lyagushkas
cd /var/www/lyagushkas
npm ci
npm run build
```

> Сборка скачивает шрифты Google Fonts (`next/font/google`) — на сервере во
> время `npm run build` нужен доступ в интернет.

### 4. Запустите standalone-сервер

`next build` кладёт автономный сервер в `.next/standalone/`; статику и public
нужно доложить рядом:

```bash
cp -r .next/static .next/standalone/.next/static
cp -r public .next/standalone/public
HOSTNAME=0.0.0.0 PORT=3000 node .next/standalone/server.js
```

Проверка: `curl -I http://127.0.0.1:3000/` → `200`. Остановите (`Ctrl+C`) и
переходите к pm2.

### 5. Демонизируйте через pm2

```bash
sudo npm install -g pm2
cd /var/www/lyagushkas
HOSTNAME=0.0.0.0 PORT=3000 pm2 start .next/standalone/server.js --name lyagushkas
pm2 save
pm2 startup   # выполните команду, которую он напечатает (автозапуск после ребута)
```

### 6. nginx: домен и HTTPS

`/etc/nginx/sites-available/lyagushkas`:

```nginx
server {
    listen 80;
    server_name example.com www.example.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/lyagushkas /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d example.com -d www.example.com   # HTTPS + автопродление
```

Замените `example.com` на ваш домен; A-запись домена должна указывать на IP
сервера.

### 7. Пропишите домен в SEO-метаданных

Навигация домен-независима, но метаданные пока содержат `happ.promo`. После
покупки домена замените его в:

- `src/app/layout.tsx` — `title` (суффикс), `metadataBase`/`canonical`,
  `openGraph.url`, `openGraph.siteName`, `images` (og-картинка лежит в
  `public/sites/happ-promo/og.png`, т.е. `https://ВАШ-ДОМЕН/sites/happ-promo/og.png`);
- `src/components/sites/happ-promo/structured-data.json` — `url`, `@id`,
  `logo`, пункты хлебных крошек.

Затем пересоберите и перезапустите (шаг 8).

### 8. Обновление сайта после правок

Локально: `git add . && git commit -m "…" && git push`. На сервере:

```bash
cd /var/www/lyagushkas
git pull && npm ci && npm run build
cp -r .next/static .next/standalone/.next/static
cp -r public .next/standalone/public
pm2 restart lyagushkas
```

## Альтернатива: Docker

В репозитории есть multi-stage `Dockerfile` (Node 24, standalone) и
`docker-compose.yml`:

```bash
docker compose up app --build -d   # приложение на порту 3000
# или вручную:
docker build -t lyagushkas .
docker run -d --name lyagushkas -p 3000:3000 --restart unless-stopped lyagushkas
```

nginx из шага 6 проксирует на контейнер так же, как на pm2-процесс.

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

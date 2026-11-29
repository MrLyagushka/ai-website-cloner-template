#!/usr/bin/env bash
# Разворачивает ГОТОВЫЙ билд (deploy) на сервере до полной
# работоспособности: Node 24 + pm2 (автозапуск) + nginx + firewall + healthcheck.
# ПРОЕКТ НЕ СОБИРАЕТСЯ: используется билд, закоммиченный с ноутбука.
#
#   bash install.sh [домен]
#
# Без домена nginx отвечает на любой Host (проверка по IP). С доменом —
# server_name домена; HTTPS затем: sudo certbot --nginx -d домен
# Идемпотентен: повторный запуск обновляет конфиг и перезапускает приложение.
set -euo pipefail

APP_NAME=lyagushkas
PORT="${PORT:-3000}"
DOMAIN="${1:-${DOMAIN:-}}"
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT"

log() { printf '\n==> %s\n' "$*"; }
die() { printf 'ОШИБКА: %s\n' "$*" >&2; exit 1; }

SUDO=""
if [ "$(id -u)" -ne 0 ]; then
  command -v sudo >/dev/null 2>&1 || die "нужен root или установленный sudo"
  SUDO=sudo
fi
apt_install() {
  $SUDO apt-get update -y >/dev/null
  $SUDO apt-get install -y "$@"
}

log "Проверка готового билда"
[ -f deploy/server.js ] || die "нет deploy/server.js — соберите проект на ноутбуке и закоммитьте билд (README, шаг 1)"
[ -d deploy/.next/static ] || die "в билде нет deploy/.next/static — доложите static на ноутбуке (xcopy, README шаг 1)"
[ -d deploy/public ] || die "в билде нет deploy/public — доложите public на ноутбуке (xcopy, README шаг 1)"
command -v curl >/dev/null 2>&1 || apt_install curl

log "Node.js >= 24"
need_node=1
if command -v node >/dev/null 2>&1; then
  major="$(node -p 'process.versions.node.split(".")[0]')"
  if [ "$major" -ge 24 ]; then need_node=0; fi
fi
if [ "$need_node" -eq 1 ]; then
  curl -fsSL https://deb.nodesource.com/setup_24.x | $SUDO -E bash -
  apt_install nodejs
fi
node -v

log "pm2"
command -v pm2 >/dev/null 2>&1 || $SUDO npm install -g pm2

log "Запуск приложения на порту $PORT"
if pm2 describe "$APP_NAME" >/dev/null 2>&1; then
  HOSTNAME=0.0.0.0 PORT="$PORT" pm2 restart "$APP_NAME" --update-env
else
  HOSTNAME=0.0.0.0 PORT="$PORT" pm2 start deploy/server.js --name "$APP_NAME"
fi
pm2 save
if command -v systemctl >/dev/null 2>&1; then
  $SUDO env PATH="$PATH:/usr/bin" pm2 startup systemd -u "$USER" --hp "$HOME" >/dev/null 2>&1 || true
  pm2 save
fi

log "nginx (reverse proxy :80 -> :$PORT)"
command -v nginx >/dev/null 2>&1 || apt_install nginx
if [ -n "$DOMAIN" ]; then
  SERVER_NAME="$DOMAIN"
else
  SERVER_NAME="_"
fi
NGINX_CONF="/etc/nginx/conf.d/$APP_NAME.conf"
if [ -d /etc/nginx/sites-available ]; then
  NGINX_CONF="/etc/nginx/sites-available/$APP_NAME"
fi
$SUDO tee "$NGINX_CONF" >/dev/null <<EOF
server {
    listen 80;
    server_name $SERVER_NAME;

    location / {
        proxy_pass http://127.0.0.1:$PORT;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
EOF
if [ -d /etc/nginx/sites-available ]; then
  $SUDO ln -sf "$NGINX_CONF" "/etc/nginx/sites-enabled/$APP_NAME"
fi
$SUDO nginx -t
$SUDO systemctl reload nginx

log "Firewall (ufw, если активен)"
if command -v ufw >/dev/null 2>&1 && $SUDO ufw status | grep -q "Status: active"; then
  $SUDO ufw allow 80/tcp
  $SUDO ufw allow 443/tcp
fi

log "Healthcheck"
curl -fsS -o /dev/null -w "app   :$PORT -> %{http_code}\n" "http://127.0.0.1:$PORT/"
curl -fsS -o /dev/null -w "app   :$PORT/skachat/ -> %{http_code}\n" "http://127.0.0.1:$PORT/skachat/"
curl -fsS -o /dev/null -w "nginx :80 -> %{http_code}\n" -H "Host: ${DOMAIN:-localhost}" "http://127.0.0.1/"

log "Готово"
echo "Приложение: pm2 status / pm2 logs $APP_NAME"
echo "Конфиг nginx: $NGINX_CONF"
if [ -n "$DOMAIN" ]; then
  echo "HTTPS: sudo apt-get install -y certbot python3-certbot-nginx && sudo certbot --nginx -d $DOMAIN"
else
  echo "Домен не задан: nginx отвечает на любой Host. Перезапустите с доменом: bash install.sh example.com"
fi

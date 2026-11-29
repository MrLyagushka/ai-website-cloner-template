"use client";

import { Fragment, useEffect, useRef, useState } from "react";

const STEP_LABELS = [
  "Откройте App Store и коснитесь фото профиля в правом верхнем углу",
  "Коснитесь своего имени вверху экрана «Учётная запись»",
  "В настройках учётной записи откройте «Страна/регион»",
  "Нажмите «Изменить страну или регион»",
  "Введите в поиске «Казахстан» и выберите страну",
  "Нажмите «Принять» под условиями App Store",
  "Способ оплаты — «Нет»: Happ бесплатный, карта не понадобится",
  "Укажите адрес в выбранной стране и нажмите «Готово»",
  "В поиске App Store наберите Happ и установите Happ — Proxy Utility",
  "Happ на телефоне — теперь добавьте в него ссылку на подписку",
];

const SCREENS = [
  <Fragment key={0}>
    <div className="sc__top">
      <b className="sc__big">Сегодня</b>
      <span className="av" data-tap>
        👤
      </span>
    </div>
    <div className="tile t1">
      <small>Подборка</small>
      <b>Лучшее за неделю</b>
    </div>
    <div className="tile t2" />
    <div className="tabs">
      <span className="on">Сегодня</span>
      <span>Игры</span>
      <span>Приложения</span>
      <span>Поиск</span>
    </div>
  </Fragment>,
  <Fragment key={1}>
    <div className="sc__nav">
      <span />
      <b>Учётная запись</b>
      <span className="x">✕</span>
    </div>
    <div className="grp">
      <div className="row row--me" data-tap>
        <span className="ava">ИИ</span>
        <span>
          <b>Иван Иванов</b>
          <small>ivan@icloud.com</small>
        </span>
        <em>›</em>
      </div>
    </div>
    <div className="grp">
      <div className="row">
        Покупки<em>›</em>
      </div>
      <div className="row">
        Подписки<em>›</em>
      </div>
      <div className="row">
        Уведомления<em>›</em>
      </div>
    </div>
    <div className="grp">
      <div className="row row--link">Погасить подарочную карту</div>
    </div>
  </Fragment>,
  <Fragment key={2}>
    <div className="sc__nav">
      <span>‹</span>
      <b>Настройки учётной записи</b>
      <span />
    </div>
    <div className="grp">
      <div className="row">
        Управление способами оплаты<em>›</em>
      </div>
      <div className="row">
        Подписки<em>›</em>
      </div>
      <div className="row">
        История покупок<em>›</em>
      </div>
    </div>
    <div className="grp">
      <div className="row" data-tap>
        Страна/регион<em className="val">Россия ›</em>
      </div>
      <div className="row">
        Оценки и отзывы<em>›</em>
      </div>
    </div>
    <div className="grp">
      <div className="row">
        Рекомендации<em className="sw" />
      </div>
    </div>
  </Fragment>,
  <Fragment key={3}>
    <div className="sc__nav">
      <span>‹</span>
      <b>Страна/регион</b>
      <span />
    </div>
    <p className="sc__p">
      Текущая страна: Россия. При смене страны изменятся доступные приложения и
      способ оплаты.
    </p>
    <div className="grp">
      <div className="row row--link" data-tap>
        Изменить страну или регион
      </div>
    </div>
  </Fragment>,
  <Fragment key={4}>
    <div className="sc__nav">
      <span />
      <b>Страна или регион</b>
      <span className="x">✕</span>
    </div>
    <div className="search">
      <span>🔍</span>
      <span className="typed" data-type="Казах" />
    </div>
    <div className="grp">
      <div className="row" data-tap>
        Казахстан
      </div>
      <div className="row">Канада</div>
      <div className="row">Кения</div>
      <div className="row">Кипр</div>
      <div className="row">Киргизия</div>
    </div>
  </Fragment>,
  <Fragment key={5}>
    <div className="sc__nav">
      <span>‹</span>
      <b>Условия</b>
      <span className="ok" data-tap>
        Принять
      </span>
    </div>
    <p className="sc__h">Условия и положения App Store</p>
    <div className="lines">
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
      <i />
    </div>
  </Fragment>,
  <Fragment key={6}>
    <div className="sc__nav">
      <span>‹</span>
      <b>Способ оплаты</b>
      <span className="ok">Далее</span>
    </div>
    <div className="grp">
      <div className="row">
        Банковская карта<em />
      </div>
      <div className="row">
        PayPal<em />
      </div>
      <div className="row" data-tap>
        Нет<em className="chk">✓</em>
      </div>
    </div>
    <p className="sc__p">Карта не нужна: Happ — бесплатное приложение.</p>
  </Fragment>,
  <Fragment key={7}>
    <div className="sc__nav">
      <span>‹</span>
      <b>Адрес для счёта</b>
      <span className="ok" data-tap>
        Готово
      </span>
    </div>
    <div className="grp form">
      <div className="row">
        <small>Адрес</small>
        <span className="typed" data-type="ул. Абая, 10" />
      </div>
      <div className="row">
        <small>Город</small>
        <span className="typed" data-type="Алматы" />
      </div>
      <div className="row">
        <small>Индекс</small>
        <span className="typed" data-type="050000" />
      </div>
      <div className="row">
        <small>Телефон</small>
        <span className="typed" data-type="+7 700 000 00 00" />
      </div>
      <div className="row">
        <small>Страна</small>
        <span>Казахстан</span>
      </div>
    </div>
  </Fragment>,
  <Fragment key={8}>
    <div className="sc__top">
      <b className="sc__big">Поиск</b>
    </div>
    <div className="search">
      <span>🔍</span>
      <span className="typed" data-type="Happ" />
    </div>
    <div className="app">
      <span className="app__ic">H</span>
      <span className="app__t">
        <b>Happ — Proxy Utility</b>
        <small>Flyfrog LLC</small>
      </span>
      <span className="get" data-tap>
        Загрузить
      </span>
    </div>
  </Fragment>,
  <Fragment key={9}>
    <div className="done">
      <span className="done__ok">✓</span>
      <b>Happ установлен</b>
      <small>Осталось добавить ссылку на подписку — и можно подключаться</small>
    </div>
  </Fragment>,
];

const COUNT = SCREENS.length;

export function RegionDemo() {
  const rootRef = useRef<HTMLElement>(null);
  const reducedRef = useRef(false);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    reducedRef.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedRef.current) setPlaying(true);
    const root = rootRef.current;
    if (!root) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(root);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const t = window.setTimeout(() => setStep((s) => (s + 1) % COUNT), 3200);
    return () => clearTimeout(t);
  }, [playing, visible, step]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = reducedRef.current;
    const timers: number[] = [];
    const active = root.querySelectorAll<HTMLElement>(".sc")[step];
    if (!active) return;

    active.querySelectorAll<HTMLElement>("[data-type]").forEach((el, t) => {
      const text = el.dataset.type ?? "";
      el.textContent = reduced ? text : "";
      if (!reduced) {
        [...text].forEach((ch, r) => {
          timers.push(
            window.setTimeout(() => {
              el.textContent += ch;
            }, 250 + t * 380 + r * 45),
          );
        });
      }
    });

    const tap = root.querySelector<HTMLElement>(".tap");
    const screen = root.querySelector<HTMLElement>(".rd__screen");
    const target = active.querySelector<HTMLElement>("[data-tap]");
    if (tap) {
      tap.classList.remove("is-on", "is-press");
      if (target && screen) {
        timers.push(
          window.setTimeout(
            () => {
              const r = target.getBoundingClientRect();
              const s = screen.getBoundingClientRect();
              const t = `translate(${r.left - s.left + r.width / 2}px, ${r.top - s.top + r.height / 2}px)`;
              tap.style.setProperty("--t", t);
              tap.style.transform = t;
              tap.classList.add("is-on");
              timers.push(
                window.setTimeout(
                  () => {
                    tap.classList.remove("is-press");
                    void tap.offsetWidth;
                    tap.classList.add("is-press");
                  },
                  reduced ? 0 : 1500,
                ),
              );
            },
            reduced ? 0 : 450,
          ),
        );
      }
    }
    return () => timers.forEach(clearTimeout);
  }, [step]);

  const go = (n: number) => {
    setStep(((n % COUNT) + COUNT) % COUNT);
    setPlaying(false);
  };

  return (
    <figure
      className="rd rd--amber"
      id="rdemo"
      aria-label="Смена региона и установка Happ — по шагам"
      ref={rootRef}
    >
      <div className="rd__phone" aria-hidden="true">
        <div className="rd__screen">
          <div className="rd__bar">
            <span>9:41</span>
            <i />
            <span className="rd__icons">
              <svg viewBox="0 0 17 10" width="17" height="10" aria-hidden="true">
                <rect x="0" y="6" width="3" height="4" rx="1" fill="#111" />
                <rect x="4.5" y="4" width="3" height="6" rx="1" fill="#111" />
                <rect x="9" y="2" width="3" height="8" rx="1" fill="#111" />
                <rect x="13.5" y="0" width="3" height="10" rx="1" fill="#111" />
              </svg>
              <svg viewBox="0 0 25 12" width="25" height="12" aria-hidden="true">
                <rect
                  x="0.5"
                  y="0.5"
                  width="21"
                  height="11"
                  rx="3"
                  fill="none"
                  stroke="#111"
                  strokeOpacity="0.4"
                />
                <rect x="2" y="2" width="15" height="8" rx="1.5" fill="#111" />
                <path
                  d="M23 4v4c1.2-.3 2-1.1 2-2s-.8-1.7-2-2z"
                  fill="#111"
                  fillOpacity="0.4"
                />
              </svg>
            </span>
          </div>
          {SCREENS.map((screen, i) => (
            <div key={i} className={i === step ? "sc is-on" : "sc"}>
              {screen}
            </div>
          ))}
          <span className="tap" aria-hidden="true" />
        </div>
      </div>
      <div className="rd__side">
        <p className="rd__title">Смена региона и установка Happ — по шагам</p>
        <ol className="rd__steps">
          {STEP_LABELS.map((label, i) => (
            <li key={i}>
              <button
                type="button"
                className={i === step ? "is-on" : undefined}
                onClick={() => go(i)}
              >
                <span className="n">{i + 1}</span>
                <span className="t">{label}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="rd__ctl">
          <button type="button" aria-label="Предыдущий шаг" onClick={() => go(step - 1)}>
            ‹
          </button>
          <button
            type="button"
            aria-label={playing ? "Пауза" : "Продолжить"}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? "❚❚" : "▶"}
          </button>
          <button type="button" aria-label="Следующий шаг" onClick={() => go(step + 1)}>
            ›
          </button>
          <span className="rd__bar2">
            <i style={{ width: `${(step / (COUNT - 1)) * 100}%`, transition: "none" }} />
          </span>
        </div>
      </div>
      <figcaption className="rd__cap">
        Схема, а не снимок экрана: подписи в вашей версии iOS могут немного
        отличаться.
      </figcaption>
    </figure>
  );
}

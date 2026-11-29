"use client";

import { useEffect, useRef } from "react";

const TIPS = [
  "Привет! Я Ключик. Happ бесплатный — платить нужно только за ссылку на подписку 🔑",
  "Совет: пинг всех серверов — значок спидометра в шапке подписки",
  "На iPhone Happ ставится из App Store другой страны — инструкция в «Скачать»",
  "Что-то сломалось? В разделе «Ошибки» есть таблица «что делать первым»",
  "Секрет: кликни по ключу в логотипе три раза 😉",
];

const SECRETS = [
  "Секретный совет: «н/д» вместо пинга — не приговор. Переключи тип пинга на Via Proxy.",
  "Секретный совет: на ПК Telegram не идёт через режим прокси — включи TUN.",
  "Секретный совет: на телевизор ссылку на подписку можно передать QR-кодом с телефона.",
  "Секретный совет: подписка обновляется сама, но кнопка с круговыми стрелками ускоряет дело.",
];

export function KeyBuddy() {
  const rootRef = useRef<HTMLDivElement>(null);
  const sayRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const t = rootRef.current;
    const n = sayRef.current;
    if (!t || !n) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let tip = 0;
    let shown = false;
    let hideTimer = 0;
    let idleTimer = 0;

    const show = (ms = 7000) => {
      t.classList.add("is-on");
      shown = true;
      clearTimeout(hideTimer);
      hideTimer = window.setTimeout(() => {
        t.classList.remove("is-on", "is-secret");
        shown = false;
      }, ms);
    };
    const nextTip = () => {
      tip = (tip + 1) % TIPS.length;
      n.textContent = TIPS[tip];
    };

    const firstTimer = window.setTimeout(() => {
      if (!shown) show();
    }, 9000);

    const activity = () => {
      clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        if (!shown) {
          nextTip();
          show();
        }
      }, 18000);
    };
    const events = ["pointermove", "keydown", "scroll", "touchstart"] as const;
    events.forEach((ev) => addEventListener(ev, activity, { passive: true }));

    const btn = t.querySelector("button");
    const onBtn = () => {
      nextTip();
      show(8000);
    };
    btn?.addEventListener("click", onBtn);

    const enter = () => t.classList.add("is-turn");
    const leave = () => t.classList.remove("is-turn");
    const hoverBtns = [...document.querySelectorAll<HTMLElement>(".btn")];
    hoverBtns.forEach((b) => {
      b.addEventListener("pointerenter", enter);
      b.addEventListener("pointerleave", leave);
    });

    const logo = document.querySelector<HTMLElement>(".hdr .logo");
    let clicks: number[] = [];
    const onLogo = (e: MouseEvent) => {
      const now = Date.now();
      clicks = clicks.filter((c) => now - c < 2500);
      clicks.push(now);
      if (location.pathname === "/") {
        e.preventDefault();
        if (clicks.length === 1) {
          scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        }
      }
      if (clicks.length >= 3) {
        clicks = [];
        n.textContent = SECRETS[Math.floor(Math.random() * SECRETS.length)];
        t.classList.add("is-secret", "is-turn");
        show(10000);
        setTimeout(() => t.classList.remove("is-turn"), 900);
        if (!reduced && logo) {
          const r = logo.getBoundingClientRect();
          for (let i = 0; i < 24; i++) {
            const s = document.createElement("span");
            s.className = "spark";
            const a = (i / 24) * Math.PI * 2;
            const d = 40 + Math.random() * 60;
            s.style.left = `${r.left + 16}px`;
            s.style.top = `${r.top + r.height / 2}px`;
            s.style.setProperty("--dx", `${Math.cos(a) * d}px`);
            s.style.setProperty("--dy", `${Math.sin(a) * d}px`);
            document.body.appendChild(s);
            setTimeout(() => s.remove(), 950);
          }
        }
      }
    };
    logo?.addEventListener("click", onLogo);

    let onMove: ((e: PointerEvent) => void) | null = null;
    if (matchMedia("(pointer: fine)").matches && !reduced) {
      const eyes = [...t.querySelectorAll<SVGElement>(".kb__eye")];
      onMove = (e) =>
        eyes.forEach((eye) => {
          const r = eye.getBoundingClientRect();
          const dx = e.clientX - r.left;
          const dy = e.clientY - r.top;
          const d = Math.hypot(dx, dy) || 1;
          eye.style.translate = `${(dx / d) * 1.2}px ${(dy / d) * 1.2}px`;
        });
      addEventListener("pointermove", onMove, { passive: true });
    }

    return () => {
      clearTimeout(firstTimer);
      clearTimeout(hideTimer);
      clearTimeout(idleTimer);
      events.forEach((ev) => removeEventListener(ev, activity));
      btn?.removeEventListener("click", onBtn);
      hoverBtns.forEach((b) => {
        b.removeEventListener("pointerenter", enter);
        b.removeEventListener("pointerleave", leave);
      });
      logo?.removeEventListener("click", onLogo);
      if (onMove) removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="kb" ref={rootRef} aria-live="polite">
      <button className="kb__k" type="button" aria-label="Совет от Ключика">
        <svg viewBox="0 0 80 40" width="88" height="44" aria-hidden="true">
          <g className="kb__rot">
            <circle cx="20" cy="20" r="17" fill="#a3e635" />
            <circle cx="20" cy="20" r="11" fill="#1d4022" />
            <circle className="kb__eye" cx="15.5" cy="18" r="2.6" fill="#d9f99d" />
            <circle className="kb__eye" cx="24.5" cy="18" r="2.6" fill="#d9f99d" />
            <path
              d="M15.5 24c2.6 2.2 6.4 2.2 9 0"
              fill="none"
              stroke="#d9f99d"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M37 20h40M62 20v9M71 20v6"
              fill="none"
              stroke="#a3e635"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </button>
      <p className="kb__say" ref={sayRef}>
        {TIPS[0]}
      </p>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/skachat/", label: "Скачать" },
  { href: "/nastrojka/", label: "Настройка" },
  { href: "/oshibki/", label: "Ошибки" },
  { href: "/faq/", label: "Вопросы" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const mq = matchMedia("(min-width: 901px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, []);

  return (
    <header className="hdr">
      <div className="wrap hdr__in">
        <Link className="logo" href="/" aria-label="happ.lyagushkas — на главную">
          <svg className="logo__key" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
            <circle cx="11" cy="16" r="6.5" fill="none" stroke="currentColor" strokeWidth="3" />
            <path
              d="M17.5 16H29M24.5 16v5M28.5 16v3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <span className="logo__t">
            happ<span>.lyagushkas</span>
          </span>
        </Link>
        <nav className="nav" aria-label="Основное меню">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link className="btn btn--sm hdr__cta" href="/klyuch/">
          <span className="hdr__cta-l">Купить подписку от 129 р/мес</span>
          <span className="hdr__cta-s">Подписка</span>
        </Link>
        <button
          className="burger"
          type="button"
          aria-expanded={open}
          aria-controls="sheet"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>
      <div className="sheet" id="sheet" hidden={!open}>
        <nav aria-label="Меню">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link href="/besplatno/" onClick={() => setOpen(false)}>
            Бесплатные 14 дней
          </Link>
          <Link href="/chto-takoe-happ/" onClick={() => setOpen(false)}>
            Что такое Happ
          </Link>
        </nav>
        <Link className="btn" href="/klyuch/">
          Купить подписку от 129 р/мес
        </Link>
      </div>
    </header>
  );
}

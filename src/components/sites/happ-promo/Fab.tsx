"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export function Fab() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const e = rootRef.current;
    if (!e) return;
    const up = e.querySelector(".fab__up");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onUp = () => {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      document.querySelector<HTMLElement>(".logo")?.focus({ preventScroll: true });
    };
    up?.addEventListener("click", onUp);

    let footerVisible = false;
    const mq = matchMedia("(max-width: 640px)");
    let lastY = window.scrollY;
    let down = false;
    let idle = 0;

    const update = () => {
      const past = window.scrollY > window.innerHeight * 0.8;
      e.classList.toggle("is-off", !past || footerVisible || (mq.matches && down));
    };

    const footer = document.querySelector("footer");
    const io = footer
      ? new IntersectionObserver(
          ([en]) => {
            footerVisible = en.isIntersecting;
            update();
          },
          { rootMargin: "0px 0px -40px 0px" },
        )
      : null;
    if (footer && io) io.observe(footer);

    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 4) {
        down = y > lastY;
        lastY = y;
      }
      clearTimeout(idle);
      idle = window.setTimeout(() => {
        down = false;
        update();
      }, 1200);
      update();
    };
    addEventListener("scroll", onScroll, { passive: true });
    update();

    return () => {
      up?.removeEventListener("click", onUp);
      io?.disconnect();
      removeEventListener("scroll", onScroll);
      clearTimeout(idle);
    };
  }, []);

  return (
    <div className="fab is-off" ref={rootRef}>
      <Link className="fab__trial" href="/besplatno/">
        <span className="fab__gift" aria-hidden="true">
          🎁
        </span>
        <span className="fab__txt">
          Попробовать бесплатно<span className="fab__full"> 14 дней</span>
        </span>
      </Link>
      <button className="fab__up" type="button" aria-label="Наверх">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path
            d="M12 19V5M5.5 11.5 12 5l6.5 6.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "../lib/site";

/* ---------- Preloader: logo + drawing wave, once per session ---------- */
export function Loader() {
  const [state, setState] = useState<"show" | "hide" | "gone">("show");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("lamer-intro") === "1";
      sessionStorage.setItem("lamer-intro", "1");
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = seen || reduce ? 0 : 1100;
    const t1 = setTimeout(() => {
      setState("hide");
      document.documentElement.classList.add("is-ready");
    }, delay);
    const t2 = setTimeout(() => setState("gone"), delay + 700);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (state === "gone") return null;
  return (
    <div className={`loader ${state === "hide" ? "loader--hide" : ""}`} aria-hidden>
      <div className="loader__inner">
        <span className="logo-mask loader__logo" />
        <svg className="loader__wave" viewBox="0 0 200 20" preserveAspectRatio="none">
          <path d="M0 10 Q 25 0 50 10 T 100 10 T 150 10 T 200 10" />
        </svg>
      </div>
    </div>
  );
}

/* ---------- Header: transparent → frosted on scroll ---------- */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return <header className={`header ${scrolled ? "header--scrolled" : ""}`}>{children}</header>;
}

/* ---------- Scroll reveal for any [data-reveal] element ---------- */
export function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/* ---------- Live open / closed badge (India time) ---------- */
function istMinutes() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return h * 60 + m;
}
const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return h * 60 + m;
};

export function OpenStatus({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const tick = () => {
      const now = istMinutes();
      setOpen(now >= toMin(site.hours.open) && now < toMin(site.hours.close));
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  const label =
    open === null
      ? `${site.hours.days} · ${site.hours.label}`
      : open
      ? `Open now · until 10 PM`
      : `Closed now · opens 9 AM`;

  return (
    <span className={`status ${open === false ? "status--closed" : ""} ${compact ? "status--compact" : ""}`}>
      <span className="status__dot" />
      {label}
    </span>
  );
}

/* ---------- Map: loads the iframe only when scrolled near ---------- */
export function MapEmbed() {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const src = `https://www.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=17&output=embed`;
  return (
    <div ref={ref} className="map">
      {load ? (
        <iframe
          title="La Mer — Women's Villa on Google Maps"
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="map__placeholder">Loading map…</div>
      )}
    </div>
  );
}

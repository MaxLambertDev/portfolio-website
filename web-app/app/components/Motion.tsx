"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Machine({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [assembled, set] = useState(false);
  const [paused, pause] = useState(false);
  useEffect(() => {
    const el = box.current!;
    let visible = false;
    const update = () =>
      el.toggleAttribute("data-running", visible && !document.hidden);
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return (
    <div
      ref={box}
      className={
        "machine " + (assembled ? "assembled " : "") + (paused ? "paused" : "")
      }
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || reduced() || paused) return;
        const b = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty(
          "--tilt",
          `rotateY(${12 * ((e.clientX - b.left) / b.width - 0.5)}deg) rotateX(${-12 * ((e.clientY - b.top) / b.height - 0.5)}deg)`,
        );
      }}
      onPointerLeave={(e) => e.currentTarget.style.removeProperty("--tilt")}
    >
      {children}
      <div className="controls">
        <button onClick={() => set(!assembled)}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <path d="M1 6 10 2 19 6 10 10Z M1 10 10 14 19 10M1 14 10 18 19 14" />
          </svg>
          {assembled ? "Explode" : "Assemble"} stack
        </button>
        <button
          className="pause"
          aria-label={paused ? "Play animation" : "Pause animation"}
          onClick={() => pause(!paused)}
        >
          {paused ? "▶" : "Ⅱ"}
        </button>
      </div>
    </div>
  );
}

export function Navigation({ children }: { children: ReactNode }) {
  const [open, set] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const [active, select] = useState("home");
  useEffect(() => {
    const sections = [
      ...document.querySelectorAll<HTMLElement>("main>section,footer"),
    ];
    const tracks = [...document.querySelectorAll<HTMLElement>(".track")].map(
      (track) => ({
        track,
        sequence: track.parentElement!.querySelector<SVGElement>(".sequence")!,
      }),
    );
    const progress = document.querySelector<HTMLElement>(".progress")!;
    const update = () => {
      const total = document.documentElement.scrollHeight - innerHeight;
      const section = sections
        .filter(
          (el) => el.getBoundingClientRect().top <= innerHeight * 0.34 + 60,
        )
        .pop();
      const marker = Math.min(410, innerHeight * 0.47);
      for (const { track, sequence } of tracks) {
        const rect = track.getBoundingClientRect();
        const stage = [...track.children].filter(
          (el) => el.getBoundingClientRect().top < marker,
        ).length;
        if (sequence.dataset.stage !== String(stage))
          sequence.dataset.stage = String(stage);
        track.style.setProperty(
          "--draw",
          String(Math.min(1, Math.max(0, (marker - rect.top) / rect.height))),
        );
      }
      select(scrollY >= total - 2 ? "contact" : (section?.id ?? "home"));
      progress.style.transform = `scaleX(${scrollY / total})`;
    };
    update();
    const resize = window.ResizeObserver ? new ResizeObserver(update) : null;
    tracks.forEach(({ track }) => resize?.observe(track));
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      resize?.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          menu.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) set(false);
        }}
      >
        <a className="brand" href="#home">
          {children}Max Lambert
        </a>
        <button
          className="menu"
          aria-controls="nav"
          aria-expanded={open}
          ref={menu}
          onClick={() => set(!open)}
        >
          {open ? "Close ×" : "Menu ☰"}
        </button>
        <nav id="nav" className={open ? "open" : ""}>
          {["Home", "Experience", "Projects", "About", "Education"].map((n) => (
            <a
              key={n}
              aria-current={active === n.toLowerCase() ? "location" : undefined}
              href={"#" + n.toLowerCase()}
            >
              {n}
            </a>
          ))}
        </nav>
        <a
          className="btn dark"
          href="#contact"
          aria-current={active === "contact" ? "location" : undefined}
        >
          Get in Touch <span>↗</span>
        </a>
      </div>
      <div className="progress" />
    </header>
  );
}

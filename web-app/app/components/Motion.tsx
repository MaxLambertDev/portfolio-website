"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function Navigation({ children }: { children: ReactNode }) {
  const [open, set] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function reveal() {
      const target = document.getElementById(location.hash.slice(1));
      if (!target) return;
      const detail = target.closest("details");
      if (detail) {
        detail.open = true;
        target.scrollIntoView();
      }
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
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
          {children}Max Lambert<span>Solutions Architect at Lenovo</span>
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
          {["SquareScan", "Lenovo", "Projects", "About", "Contact"].map(
            (name) => (
              <a key={name} href={"#" + name.toLowerCase()}>
                {name}
              </a>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}

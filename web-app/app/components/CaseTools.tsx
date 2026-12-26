"use client";
import { useState, useEffect, useRef, type ReactNode } from "react";

export function Metrics({
  items,
  featured = false,
}: {
  items: [string, string][];
  featured?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches || !window.IntersectionObserver) return;
    const numbers = [...el.querySelectorAll("b")];
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function animate(t: number) {
        const progress = reduce.matches
          ? 1
          : Math.min(1, Math.max(0, (t - start) / 950));
        numbers.forEach((node, i) => {
          const final = items[i][0];
          node.textContent =
            progress === 1
              ? final
              : final.replace(/[\d,.]+/, (raw) =>
                  (
                    Number(raw.replace(",", "")) *
                    (1 - (1 - progress) ** 3)
                  ).toLocaleString("en-US", {
                    minimumFractionDigits: raw.includes(".") ? 1 : 0,
                    maximumFractionDigits: raw.includes(".") ? 1 : 0,
                  }),
                );
        });
        if (progress < 1) frame = requestAnimationFrame(animate);
      }
      frame = requestAnimationFrame(animate);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [items]);
  return (
    <div className={featured ? "metrics featured" : "metrics"} ref={root}>
      {items.map(([value, label]) => (
        <div key={label}>
          <span className="sr">{value} </span>
          <b aria-hidden="true">{value}</b>
          {label}
        </div>
      ))}
    </div>
  );
}

const areas = {
  enterprise: [
    [
      "Enterprise servers",
      "I match hardware configurations to workload requirements and plan for growth in the server environment.",
    ],
    [
      "AI infrastructure",
      "I explore what an AI workload needs from accelerated computing, including capacity and connectivity between compute nodes.",
    ],
    [
      "Enterprise compute",
      "I size processing power and memory around the applications a business runs and how their demands change.",
    ],
    [
      "Networking",
      "I evaluate how servers and compute nodes connect to existing infrastructure and what needs to scale with them.",
    ],
  ],
  product: [
    [
      "Mobile app",
      "I developed both sides of the mobile app, from the screens contractors interact with in React Native to the backend logic supporting those screens.",
    ],
    [
      "Website",
      "I built the Next.js website across the frontend and backend, connecting the public interface to account and payment functions.",
    ],
    [
      "Account security",
      "I integrated email verification into the website so users could confirm access to their email address. I also implemented security controls on the site.",
    ],
    [
      "Payments",
      "I added payment methods to the website, extending the web product beyond the presentation of the business idea.",
    ],
  ],
};

export function Explorer({
  kind,
  children,
}: {
  kind: keyof typeof areas;
  children: ReactNode;
}) {
  const [active, set] = useState(0);
  const group = areas[kind];
  return (
    <div className="explorer" data-active={active}>
      <div className="diagram">
        {children}
        <div>
          {group.map(([title], i) => (
            <button
              key={title}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") set(i);
              }}
              onFocus={() => set(i)}
              onClick={() => set(i)}
              aria-pressed={active === i}
            >
              <small>0{i + 1}</small>
              {title}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        {group.map(([title, detail], i) => (
          <p key={title} hidden={i !== active}>
            {detail}
          </p>
        ))}
      </div>
    </div>
  );
}

export function Scan({ children }: { children: ReactNode }) {
  const [x, set] = useState(58);
  return (
    <figure className="scan">
      <small>Image processing / Concept</small>
      <div style={{ "--scan": x + "%" } as React.CSSProperties}>{children}</div>
      <label>
        Move the scan line
        <input
          type="range"
          min="0"
          max="100"
          value={x}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <figcaption>
        Drag to compare a sample drawing with an illustrative overlay. This
        example uses no customer images or live SquareScan output.
      </figcaption>
    </figure>
  );
}

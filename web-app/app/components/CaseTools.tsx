"use client";
import { useState, type ReactNode } from "react";
const areas = {
  enterprise: [
    [
      "Enterprise servers",
      "I design enterprise server architectures around application requirements. I check hardware compatibility and leave room for expansion when configuring each server.",
    ],
    [
      "AI infrastructure",
      "I study GPU-accelerated computing for AI and high-performance computing (HPC). I’m learning how direct liquid cooling fits into data center thermal management for dense GPU servers.",
    ],
    [
      "Enterprise compute",
      "I use workload requirements to size CPU, GPU, memory and storage resources. I compare peak demand with everyday usage to avoid paying for capacity a customer won’t use.",
    ],
    [
      "Networking",
      "I review enterprise networking needs with customers, from bandwidth between servers and storage to redundant connections that keep applications available during a link failure.",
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
  const [assembled, toggle] = useState(false);
  const action = assembled ? "Explode stack" : "Assemble stack";
  const group = areas[kind];
  return (
    <div className="explorer" data-active={active}>
      <div className={assembled ? "diagram assembled" : "diagram"}>
        <figure className="diagram-view">
          {children}
          {kind === "enterprise" && (
            <button
              className="assemble"
              type="button"
              aria-label={action}
              title={action}
              onClick={() => toggle(!assembled)}
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 12h16" />
                <path
                  d={
                    assembled
                      ? "M12 8V2m-4 4 4-4 4 4M12 16v6m-4-4 4 4 4-4"
                      : "M12 2v6M8 4l4 4 4-4M12 22v-6m-4 4 4-4 4 4"
                  }
                />
              </svg>
            </button>
          )}
        </figure>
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
      <div style={{ "--scan": x + "%" } as React.CSSProperties}>
        {children}
        <input
          aria-label="Move the scan line"
          type="range"
          min="0"
          max="100"
          value={x}
          onChange={(e) => set(+e.target.value)}
        />
      </div>
      <figcaption>
        Drag to scan the drawing. Concept illustration, not product output.
      </figcaption>
    </figure>
  );
}

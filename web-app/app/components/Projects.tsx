"use client";
import Image from "next/image";
import { useState } from "react";
import { projects, github } from "../content";
export default function Projects() {
  const [index, set] = useState(0);
  const [expanded, setExpanded] = useState(true);
  const item = projects[index];
  return (
    <div className="showcase">
      <div className={"preview project" + index} aria-hidden="true">
        {index === 0 ? (
          <svg
            viewBox="0 0 420 260"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
          >
            <g transform="rotate(-9 210 130)">
              <path
                fill="white"
                d="M44 40H376V107a23 23 0 0 0 0 46V220H44V153a23 23 0 0 0 0-46Z"
              />
              <path d="M287 40V220" strokeDasharray="4 5" />
              <text
                x="80"
                y="107"
                fill="currentColor"
                stroke="none"
                fontSize="41"
                fontWeight="650"
                letterSpacing="-2"
              >
                TicketFlow
              </text>
              <path d="M82 134h170M82 151h97M82 168h111M82 185h79" />
              <path
                d="M204 167l14 14 40-48"
                stroke="var(--orange)"
                strokeWidth="6"
              />
              {Array.from({ length: 38 }, (_, i) => (
                <path
                  key={i}
                  d={"M309 " + (56 + i * 4) + "h43"}
                  strokeWidth={1 + (i % 3)}
                />
              ))}
            </g>
          </svg>
        ) : (
          <Image
            unoptimized
            key={item.image}
            src={"/" + item.image}
            alt=""
            width={180}
            height={180}
          />
        )}
      </div>
      <div>
        {projects.map((p, i) => (
          <article
            key={p.name}
            className={expanded && index === i ? "selected" : ""}
          >
            <h3>
              <button
                aria-expanded={expanded && index === i}
                aria-controls={"work" + i}
                onClick={() => {
                  setExpanded(i !== index || !expanded);
                  set(i);
                }}
              >
                {p.name}
                <span aria-hidden="true">
                  {expanded && index === i ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div id={"work" + i} hidden={!expanded || index !== i}>
              <small>{p.tools}</small>
              <p>{p.description}</p>
              {p.repo && <a href={github + p.repo}>GitHub ↗</a>}
              {p.demo && <a href={p.demo}>Live demo ↗</a>}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

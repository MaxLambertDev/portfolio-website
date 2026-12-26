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
        <small>FIG. 0{index + 1} / 04</small>
        <Image
          unoptimized
          key={item.image}
          src={"/" + item.image}
          alt=""
          width={180}
          height={180}
        />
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
                <small>0{i + 1}</small>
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

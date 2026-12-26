import Image from "next/image";
import { Mark } from "./components/Infrastructure";
import { Navigation } from "./components/Motion";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import { awards, skills, profiles } from "./content";
import type { Metadata } from "next";
import { site, title, description, schema } from "./site";
const images = site
  ? [
      {
        url: site + "/share.png",
        width: 1200,
        height: 630,
        alt: "Max Lambert, Solutions Architect at Lenovo, and an illustrated server stack",
      },
    ]
  : undefined;
export const metadata: Metadata = {
  title,
  description,
  alternates: site ? { canonical: site + "/" } : undefined,
  openGraph: {
    title,
    description,
    type: "profile",
    firstName: "Max",
    lastName: "Lambert",
    url: site,
    images,
  },
  twitter: { card: "summary_large_image", title, description, images },
};

function Social() {
  return (
    <div className="social">
      {Object.entries(profiles).map(([name, url]) => (
        <a href={url} key={name}>
          {name} <span>↗</span>
        </a>
      ))}
    </div>
  );
}
export default function Home() {
  return (
    <>
      <a className="skip" href="#experience">
        Skip to experience
      </a>
      <Navigation>
        <Mark />
      </Navigation>
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />

        <section id="home" className="wrap hero">
          <div className="spread">
            <h1>
              <span className="sr">
                Max Lambert, Solutions Architect at Lenovo.{" "}
              </span>
              always
              <br />learning,
              <br />
              <em>always building</em>
            </h1>
            <picture id="biography">
              <source media="(max-width: 650px)" srcSet="/max-400.webp" />
              <Image
                unoptimized
                src="/max-760.webp"
                alt="Max Lambert"
                width={760}
                height={760}
                loading="eager"
                fetchPriority="high"
              />
            </picture>
            <svg
              className="ink"
              viewBox="0 0 1000 360"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path
                pathLength="1"
                d="M465 184 C562 185 704 80 817 21 C1007 -78 1086 36 928 211 C846 302 770 343 681 351"
              />
            </svg>
          </div>
          <div className="intro">
            <p>
              I’m <strong>Max Lambert</strong>, a{" "}
              <strong>Solutions Architect at Lenovo</strong>. I built and
              pitched software at my startup, SquareScan, then worked in pricing
              analytics and technology sales before designing enterprise
              infrastructure.
            </p>
            <a href="#experience">Start with SquareScan ↓</a>
          </div>
        </section>
        <Experience />
        <section id="projects" className="section">
          <div className="wrap">
            <h2>
              Side <em>projects</em>
            </h2>
            <Projects />
            <div id="about">
              <details>
                <summary>My technical background</summary>
                <dl id="skills">
                  {skills.map(([s, v]) => (
                    <div key={s}>
                      <dt>{s}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </details>
              <details id="education">
                <summary>University of New Mexico &amp; awards</summary>
                <p>BBA in Management Information Systems</p>
                <h3 id="awards">Competitions &amp; awards</h3>
                {awards.map(([date, name, copy, url]) => (
                  <article className="award" key={name}>
                    <small>{date}</small>
                    <h4>{name}</h4>
                    <div>
                      <p>{copy}</p>
                      {url && <a href={url}>UNM article ↗</a>}
                    </div>
                  </article>
                ))}
              </details>
            </div>
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="wrap section">
          <h2>
            Write to <em>me.</em>
          </h2>
          <a className="email" href="mailto:max.lambert429@gmail.com">
            max.lambert429@gmail.com ↗
          </a>
          <div className="end">
            <Social />
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}

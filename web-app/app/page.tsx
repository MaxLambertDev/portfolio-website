import Image from "next/image";
import Infrastructure, { Mark } from "./components/Infrastructure";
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
        <section id="home">
          <div className="wrap hero">
            <div className="intro">
              <div className="who">
                <Image
                  unoptimized
                  src="/max-96.webp"
                  alt=""
                  width={46}
                  height={46}
                  preload
                />
                <small>Max Lambert</small>
                <i />
                <small>Solutions Architect</small>
              </div>
              <h1>
                <span className="sr">
                  Max Lambert, Solutions Architect at Lenovo.{" "}
                </span>
                Building tech.
                <br />
                Driving <em>business.</em>
              </h1>
              <p>
                I’m Max Lambert, a{" "}
                <strong>Solutions Architect at Lenovo</strong>. I design
                enterprise infrastructure for AI and computing. At{" "}
                <strong>SquareScan</strong>, I built computer vision software
                for contractors.
              </p>
              <div className="actions">
                <a className="btn primary" href="#projects">
                  Explore My Work <span>↗</span>
                </a>
                <a className="btn" href="#experience">
                  View Experience <span>↓</span>
                </a>
              </div>
              <Social />
            </div>
            <Infrastructure />
          </div>
          <div className="band">
            <div className="wrap stats">
              <a href="#sales">
                <b>$1.1M+</b>
                <span>
                  Sales booked
                  <br />
                  in one quarter
                </span>
              </a>
              <a href="#sales">
                <b>250+</b>
                <span>
                  Businesses
                  <br />
                  in portfolio
                </span>
              </a>
              <a href="#squarescan">
                <b>$1,900</b>
                <span>
                  SquareScan
                  <br />
                  pitch prize
                </span>
              </a>
            </div>
          </div>
        </section>
        <Experience />
        <section id="projects" className="band">
          <div className="wrap section">
            <small className="label">02 / Projects</small>
            <h2>
              Selected work<span>.</span>
            </h2>
            <Projects />
          </div>
        </section>
        <section id="about" className="wrap section about">
          <div id="biography">
            <picture>
              <source
                media="(max-width: 900px) and (max-resolution: 1.1dppx)"
                srcSet="/max-400.webp"
              />
              <Image
                unoptimized
                src="/max-760.webp"
                alt="Max Lambert in a navy suit"
                width={760}
                height={760}
              />
            </picture>
          </div>
          <div>
            <small className="label">03 / About</small>
            <h2>
              Max Lambert<span>.</span>
            </h2>
            <p>
              I built software and pitched the business behind it at SquareScan.
              At Lenovo, I moved from Python automation and business
              intelligence into B2B technology sales. Today, as a Solutions
              Architect in Lenovo Expert Technical Sales (LETS), I use both
              perspectives to connect infrastructure decisions to business
              priorities.
            </p>
            <dl id="skills">
              {skills.map(([s, v]) => (
                <div key={s}>
                  <dt>{s}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <section id="education" className="wrap section">
          <small className="label">04 / Education</small>
          <h2>
            University of New Mexico<span>.</span>
          </h2>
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
        </section>
      </main>
      <footer id="contact">
        <div className="wrap section">
          <small className="label">05 / Contact</small>
          <h2>
            Get in touch<span>.</span>
          </h2>
          <a className="email" href="mailto:max.lambert429@gmail.com">
            max.lambert429@gmail.com ↗
          </a>
          <Social />
          <div className="end">
            <a className="brand" href="#home">
              <Mark />
              Max Lambert
            </a>
            <a href="#home">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}

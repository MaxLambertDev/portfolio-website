import Infrastructure from "./Infrastructure";
import { ImageStudy, MapView } from "./CaseArt";
import { rainforest } from "../content";

const analytics = [
  [
    "Sources & quality",
    "I combined Excel, SharePoint and Amazon Redshift data for reporting and coverage analysis. I flagged missing or inconsistent prices and worked with external providers to correct data issues.",
  ],
  [
    "Python & REST APIs",
    "I built a Python tool around the Bright Data API to collect competitive prices, transform and format the results, and export distribution-ready Excel reports. Automated validation caught invalid entries before distribution.",
  ],
  [
    "Power BI pricing dashboard",
    "I built a self-service dashboard for comparing Lenovo and competitor prices over time. Category managers could filter by SKU, retailer, product match and date range to spot price gaps and shifts in market position.",
  ],
  [
    "Reporting & Copilot",
    "I sent the accessory reports to category managers and directors. My agents supported market sentiment and eCommerce research, presentation summaries and SharePoint search. I redesigned the SharePoint site, reorganized documents and added conversational search.",
  ],
];

export default function Experience() {
  return (
    <section id="experience">
      <div id="squarescan">
        <div className="wrap section">
          <div className="feature">
            <div id="product">
              <h2>
                Square<em>Scan</em>
              </h2>
              <p>
                We wanted contractors to be able to process job site images from
                a phone. I built SquareScan’s mobile app and website, along with
                the computer vision pipelines that processed images in the
                cloud.
              </p>
            </div>
            <div id="vision">
              <ImageStudy />
            </div>
          </div>
          <article id="pitch">
            <h3>From prototype to pitch</h3>
            <div>
              <p>
                I was SquareScan’s Technical Co-Founder. We had less than a year
                to build the product and prepare our pitch. Onstage at the
                University of New Mexico, I had a minute and a half to explain
                why a contractor would use it. My teammate and I won Judges’
                Choice and <b>$1,900</b>.
              </p>
              <details>
                <summary>Inside SquareScan</summary>
                <small>April 15, 2025 — April 1, 2026</small>
                <p>
                  I worked on both sides of the React Native app and Next.js
                  website. I used Docker to package the image processing code
                  with its dependencies and AWS to run it.
                </p>
                <MapView />
                <p>
                  At the November 2025 Rainforest Pitch Competition, we had{" "}
                  <b>90 sec</b> to stand out among <b>10+</b> competitors. I
                  learned to explain the product from the contractor’s point of
                  view. What could they do with a photo?
                </p>
                <a href={rainforest}>Read UNM’s results ↗</a>
              </details>
            </div>
          </article>
        </div>
      </div>
      <div id="lenovo" className="wrap section">
        <h2>
          At <em>Lenovo</em>
        </h2>
        <p className="lead">
          I joined Lenovo’s Accelerated Sales Rotational Program (LASR) in June
          2026. Lenovo selected our cohort of 26 people from more than 2,000
          applicants. I started in data analytics, looking at how our prices
          compared with the competition.
        </p>
        <article id="analytics">
          <div>
            <h3>Pricing intelligence</h3>
            <p>
              In North America eCommerce, I processed roughly <b>11.4M</b> rows
              of data. I used Python and the Bright Data API to automate price
              checks, then built a Power BI dashboard for category managers.
            </p>
            <details>
              <summary>How I worked with the data</summary>
              <p>
                I delivered <b>20</b> pricing reports and built <b>4</b>{" "}
                Microsoft Copilot agents. Coverage included <b>~300</b> Amazon
                accessory SKUs and <b>19</b> Best Buy categories.
              </p>
              {analytics.map(([title, body]) => (
                <div key={title}>
                  <h4>{title}</h4>
                  <p>{body}</p>
                </div>
              ))}
            </details>
          </div>
          <figure className="data">
            <svg viewBox="0 0 480 160" fill="none" aria-hidden="true">
              {Array.from({ length: 21 }, (_, i) => (
                <path
                  key={i}
                  d={
                    "M0 " +
                    (10 + 7 * i) +
                    " C140 " +
                    (10 + 7 * i) +
                    " 118 80 235 80 S330 " +
                    (42 + 38 * (i % 3)) +
                    " 480 " +
                    (42 + 38 * (i % 3))
                  }
                  stroke={i % 4 === 0 ? "var(--orange)" : "#999992"}
                />
              ))}
            </svg>
            <figcaption>
              Price data <span>Python</span> Power BI
            </figcaption>
          </figure>
        </article>
        <article id="sales">
          <h3>
            <b>$1.1M+</b>
            <span>
              <svg
                viewBox="0 0 60 34"
                aria-hidden="true"
                fill="none"
                strokeWidth="1.6"
              >
                {[3, 10, 17, 24, 31].map((y) => (
                  <g key={y}>
                    <path d={"M0 17C32 17 22 " + y + " 54 " + y} />
                    <circle cx="55" cy={y} r="1.5" />
                  </g>
                ))}
              </svg>
              Sales booked in one quarter
            </span>
          </h3>
          <div>
            <p>
              In my second rotation, I went from studying the market to finding
              my own customers. I built a portfolio of <b>250+</b> businesses
              with <b>0</b> inherited accounts.
            </p>
            <details>
              <summary>Building the portfolio</summary>
              <p>
                As a Technology Sales Representative, I learned Lenovo’s product
                range through outbound outreach and ongoing customer
                conversations. I managed my own pipeline, balancing new leads
                with the needs of existing accounts.
              </p>
            </details>
          </div>
        </article>
        <article id="architecture">
          <div>
            <small>Today · Lenovo Expert Technical Sales (LETS)</small>
            <h3>
              Solutions
              <br />
              <em>Architect</em>
            </h3>
            <p>
              In my final rotation, I work in technical presales with mid-sized
              and large businesses. During technical discovery, I ask about
              workloads, growth and budget. I translate those business
              requirements into enterprise infrastructure designs.
            </p>
            <details>
              <summary>How I compare configurations</summary>
              <p>
                I walk customers through the trade-offs between upfront cost,
                room to scale and ongoing expenses. I consider power, cooling
                and future upgrades when comparing total cost of ownership
                (TCO).
              </p>
              <p>
                My exposure to virtualization and software-defined
                infrastructure helps me compare hyperconverged infrastructure
                (HCI) with separate compute and storage. For enterprise storage,
                I consider whether applications need block access over a SAN or
                shared files on a NAS, and how RAID choices affect capacity and
                redundancy.
              </p>
            </details>
          </div>
          <Infrastructure />
        </article>
      </div>
    </section>
  );
}

import { Metrics } from "./CaseTools";
import { ImageStudy, MapView } from "./CaseArt";
import { rainforest } from "../content";

// Reuse the hero's server faces as the final state of the rotation sequence.
function Sequence() {
  return (
    <svg className="sequence" aria-hidden="true" viewBox="0 0 320 180">
      <g className="links" fill="none" stroke="#ff5c00" strokeWidth="1.6">
        <path d="M40 90 160 30 280 90 160 150Z M40 90H280 M160 30V150" />
      </g>
      {Array.from({ length: 9 }, (_, i) => {
        const x = i % 3,
          y = Math.floor(i / 3);
        return (
          <circle
            key={i}
            r="5"
            fill={i === 4 ? "#151515" : "#ff5c00"}
            style={
              {
                "--x": 100 + 60 * x + "px",
                "--y": 44 + y * 46 + "px",
                "--nx": 160 + (x - y) * 60 + "px",
                "--ny": 30 + (x + y) * 30 + "px",
              } as React.CSSProperties
            }
          />
        );
      })}
      {[0, 1, 2].map((i) => (
        <g
          key={i}
          transform={"translate(160 " + (105 - i * 29) + ") scale(.52)"}
        >
          <use href="#unit" />
        </g>
      ))}
    </svg>
  );
}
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
    "I delivered 20 accessory pricing reports to category managers and directors, tracking about 300 Amazon accessory SKUs and 19 Best Buy categories. My four Microsoft Copilot agents supported market sentiment and eCommerce research, presentation summaries and SharePoint search. I redesigned the SharePoint site, reorganized documents and added conversational search.",
  ],
];
function Pipeline() {
  return (
    <div className="pipeline">
      {analytics.map(([name, body], i) => (
        <details key={name}>
          <summary>
            <small>0{i + 1}</small>
            {name}
          </summary>
          <p>{body}</p>
        </details>
      ))}
    </div>
  );
}

function Chapters({ links }: { links: string[][] }) {
  return (
    <div className="chapters">
      {links.map(([id, name], i) => (
        <a key={id} href={"#" + id}>
          <small>0{i + 1}</small>
          {name}
          <span>↓</span>
        </a>
      ))}
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="section wrap">
      <div className="case-index">
        <small className="label">01 / Experience</small>
        <a href="#lenovo">Lenovo ↓</a>
        <a href="#squarescan">SquareScan ↓</a>
      </div>
      <div className="career" id="lenovo">
        <div className="employer">
          <small>01 / Enterprise technology</small>
          <h2>
            Lenovo<span>.</span>
          </h2>
          <small>June 2026 — Present</small>
          <p>Solutions Architect</p>
          <p>Lenovo Expert Technical Sales (LETS)</p>
          <p>
            Selected from over 2,000 applicants for a cohort of 24 in the Lenovo
            Accelerated Sales Rotational (LASR) Program.
          </p>
          <Chapters
            links={[
              ["analytics", "Data analytics"],
              ["sales", "Technology sales"],
              ["architecture", "Solutions architecture"],
            ]}
          />
          <Sequence />
        </div>
        <div className="track">
          <article id="analytics">
            <small>Rotation 01 / North America eCommerce</small>
            <h3>Data Analyst</h3>
            <p>
              I turned pricing data from multiple retailers into competitive
              intelligence for category managers and directors. I automated data
              cleaning and reporting in Python and built a Power BI dashboard so
              teams could compare products themselves.
            </p>
            <Metrics
              items={[
                ["11.4M", "Rows processed (approx.)"],
                ["20", "Pricing reports delivered"],
                ["4", "AI agents developed"],
                ["~300", "Accessory SKUs monitored"],
                ["19", "Retail categories monitored"],
              ]}
            />
            <Pipeline />
          </article>
          <article id="sales">
            <small>Rotation 02 / Business development</small>
            <h3>Technology Sales Representative</h3>
            <p>
              I started with zero inherited accounts and independently built a
              managed portfolio of more than 250 businesses. In one quarter, I
              booked over $1.1 million in technology sales.
            </p>
            <Metrics
              featured
              items={[
                ["$1.1M+", "Sales booked in one quarter"],
                ["250+", "Businesses in portfolio"],
                ["0", "Inherited accounts"],
                ["1", "Quarter"],
              ]}
            />
            <details>
              <summary>Prospecting & account management</summary>
              <p>
                I managed outbound outreach, my sales pipeline and ongoing
                customer conversations. As I learned Lenovo’s portfolio, I
                matched product capabilities to each business’s requirements
                while balancing prospecting with existing account development.
              </p>
            </details>
          </article>
          <article id="architecture">
            <small>Rotation 03 / Current · LETS</small>
            <h3>Solutions Architect</h3>
            <p>
              In Lenovo Expert Technical Sales, I work with mid-sized and large
              businesses to understand their workloads, growth plans and
              commercial requirements. I turn those priorities into
              infrastructure designs and explain the trade-offs behind my
              recommendations.
            </p>
            <MapView />
          </article>
        </div>
      </div>

      <div className="career" id="squarescan">
        <div className="employer">
          <small>02 / Technology entrepreneurship</small>
          <h2>
            SquareScan<span>.</span>
          </h2>
          <small>April 15, 2025 — April 1, 2026</small>
          <p>Principal Software Engineer</p>
          <p>Computer vision for contractors</p>
          <p>
            I helped build the technical foundation of SquareScan, then took the
            product idea onstage to make the business case for it.
          </p>
          <Chapters
            links={[
              ["product", "Product engineering"],
              ["vision", "Image processing"],
              ["pitch", "Startup pitch"],
            ]}
          />
          <svg
            className="sequence venture"
            viewBox="0 0 320 146"
            aria-hidden="true"
          >
            <path d="M60 73H260" stroke="#ff5c00" strokeDasharray="5 5" />
            {[
              "M-13 -22h26v44h-26zM-5 15h10",
              "M-19 17V-4L0 -19 19 -4V17ZM-6 17V2H6V17",
              "M-14 -19H14V-6Q14 8 0 8Q-14 8 -14 -6ZM0 8V20M-12 20H12M14 -14H21Q21 0 13 0M-14 -14H-21Q-21 0 -13 0",
            ].map((path, i) => (
              <g key={i} transform={"translate(" + (60 + i * 100) + " 73)"}>
                <circle r="35" />
                <path
                  d={path}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </g>
            ))}
          </svg>
        </div>
        <div className="track">
          <article id="product">
            <small>Product 01 / Mobile & web</small>
            <h3>Building for contractors</h3>
            <p>
              SquareScan was a startup applying computer vision to contractors’
              work. I built the front and back ends of both the React Native
              mobile app and the Next.js website. On the web, I also integrated
              email verification, security controls and payment methods.
            </p>
            <MapView product />
          </article>
          <article id="vision">
            <small>Engineering 02 / Computer vision</small>
            <h3>Processing images in the cloud</h3>
            <p>
              Behind the app and website, I built the image processing pipelines
              using Docker and AWS services. That work took me from the
              interfaces people use to the software that processes the images.
            </p>
            <ImageStudy />
            <details>
              <summary>How Docker and AWS fit together</summary>
              <p>
                Docker packages image processing code with the dependencies it
                needs to run. AWS provides the cloud infrastructure. My work on
                the pipeline connected those two parts of SquareScan’s computer
                vision stack.
              </p>
            </details>
          </article>
          <article id="pitch">
            <small>Recognition 03 / November 2025</small>
            <h3>Pitching SquareScan in 90 seconds</h3>
            <p>
              At the University of New Mexico’s Rainforest Pitch Competition, I
              had a minute and a half to explain why computer vision mattered to
              contractors. My teammate and I earned a Judges’ Choice award for
              SquareScan.
            </p>
            <Metrics
              featured
              items={[
                ["$1,900", "Judges’ Choice pitch prize"],
                ["90 sec", "Pitch length"],
                ["10+", "Competitors"],
              ]}
            />
            <a className="source" href={rainforest}>
              Read UNM’s competition results ↗
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

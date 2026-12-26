import { profiles, projects, github } from "./content";
function productionOrigin(value?: string) {
  if (!value) return;
  const url = new URL(value);
  if (
    url.protocol !== "https:" ||
    url.href !== url.origin + "/" ||
    url.hostname === "localhost"
  )
    throw Error("SITE_URL must be the public HTTPS origin");
  return url.origin;
}
export const site = productionOrigin(process.env.SITE_URL);
export const title = "Max Lambert | Solutions Architect at Lenovo | SquareScan";
export const description =
  "Max Lambert designs enterprise infrastructure in Lenovo Expert Technical Sales. Explore his work in AI, technology sales and product engineering at SquareScan.";
const id = (key: string) => ({ "@id": (site ?? "") + "/#" + key });
export const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      ...id("site"),
      name: "Max Lambert",
      url: site,
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      ...id("profile"),
      name: title,
      description,
      url: site,
      mainEntity: id("max"),
      isPartOf: id("site"),
      about: [id("max"), id("lenovo"), id("squarescan")],
      hasPart: projects.map((_, i) => id("project-" + i)),
    },
    {
      "@type": "Person",
      ...id("max"),
      name: "Max Lambert",
      url: site,
      image: site && site + "/max-760.webp",
      jobTitle: "Solutions Architect",
      description,
      worksFor: { ...id("lenovo"), name: "Lenovo" },
      award: "Judges’ Choice, 2025 Rainforest Pitch Competition (SquareScan)",
      subjectOf: id("profile"),
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of New Mexico",
      },
      sameAs: Object.values(profiles),
      knowsAbout: [
        "Enterprise computing",
        "AI infrastructure",
        "Networking",
        "Technology sales",
        "Data analytics",
        "Business intelligence",
        "Python automation",
        "Power BI",
        "Computer vision",
        "Technology entrepreneurship",
        "Software engineering",
      ],
    },
    {
      "@type": "Organization",
      ...id("lenovo"),
      name: "Lenovo",
      department: {
        "@type": "Organization",
        name: "Lenovo Expert Technical Sales",
        alternateName: "LETS",
      },
    },
    {
      "@type": "Organization",
      ...id("squarescan"),
      name: "SquareScan",
      employee: {
        "@type": "EmployeeRole",
        roleName: "Principal Software Engineer",
        startDate: "2025-04-15",
        endDate: "2026-04-01",
        employee: id("max"),
      },
    },
    ...projects.map((project, i) => ({
      "@type": "SoftwareSourceCode",
      ...id("project-" + i),
      name: project.name,
      description: project.description,
      author: id("max"),
      url: project.demo,
      codeRepository: project.repo && github + project.repo,
    })),
  ],
};

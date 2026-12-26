import Link from "next/link";
export const metadata = {
  title: "Page not found | Max Lambert",
  robots: { index: false },
};
export default function NotFound() {
  return (
    <main className="wrap section">
      <small className="label">404 / Max Lambert</small>
      <h1>Page not found.</h1>
      <p>
        <Link href="/">← Return to Max Lambert’s portfolio</Link>
      </p>
    </main>
  );
}

import type { Metadata } from "next";
import localFont from "next/font/local";
const sans = localFont({
  src: "./archivo.woff2",
  weight: "100 900",
  variable: "--sans",
});
const italic = localFont({
  src: "./newsreader.woff2",
  weight: "200 800",
  style: "italic",
  variable: "--italic",
});
import "./globals.css";
export const metadata: Metadata = { authors: [{ name: "Max Lambert" }] };
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={sans.variable + " " + italic.variable}>
      <body>{children}</body>
    </html>
  );
}

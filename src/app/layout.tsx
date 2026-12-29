import { Preferences } from "@/components/Emphasis";
import { resumes } from "@/content/documents";
import "./globals.css";
import "./v2.css";
import "./v3.css";
import "./v4.css";
import "./beyond.css";
import "./refinements.css";
import "./recruiter.css";
import Nav from "@/components/Nav";
import { origin } from "@/lib/seo";
import { Contact } from "@/components/Shared";

import Link from "next/link";
import localFont from "next/font/local";
const bodyFont = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--inter",
  display: "swap",
});
const displayFont = localFont({
  src: "../../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2",
  weight: "300 700",
  variable: "--space-grotesk",
  display: "swap",
});
const monoFont = localFont({
  src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--jetbrains-mono",
  display: "swap",
});
export const metadata = {
  robots: { index: !!origin, follow: !!origin },
  metadataBase: origin ? new URL(origin) : null,
  title: {
    default: "Jay Saini | Software Engineering & Product",
    template: "%s | Jay Saini",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${displayFont.variable} ${monoFont.variable}`}
    >
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Preferences files={resumes}>
          <Nav />
          <main id="main">{children}</main>

          <footer>
            <div className="wrap footline">
              <small>JS. / Jay Saini</small>
              <a href="#main">Back to top ↑</a>
            </div>
            <div className="wrap flex flex-wrap items-center justify-between gap-6">
              <Link className="connectLink" href="/contact">
                Let’s connect ↗
              </Link>
              <Contact />
              <Link className="moreWork" href="/projects">
                Explore projects ↗
              </Link>
            </div>
          </footer>
        </Preferences>
      </body>
    </html>
  );
}

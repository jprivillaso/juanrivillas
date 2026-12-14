import { IBM_Plex_Mono, Newsreader } from "next/font/google";
import type { ReactNode } from "react";

import "katex/dist/katex.min.css";
import "./talks.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-plex",
});

export default function TalksLayout({ children }: { children: ReactNode }) {
  return <div className={`talks ${newsreader.variable} ${plex.variable}`}>{children}</div>;
}

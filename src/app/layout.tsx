import type { Metadata } from "next";
import { Press_Start_2P, Jersey_20, Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import Providers from "@/components/Providers";

const display = Press_Start_2P({ weight: "400", subsets: ["latin"], variable: "--font-display" });
// One pixel typeface (Jersey 20: pixel look, but clear digits) for all words; accent words reuse it with a slant.
const sans = Jersey_20({ subsets: ["latin"], weight: "400", variable: "--font-sans" });
// Clean sans for the hero headline, where the pixel sky needs very legible text.
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.tagline,
};

// Set the theme before paint to avoid a flash.
const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${body.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

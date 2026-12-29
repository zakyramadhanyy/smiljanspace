import type { Metadata, Viewport } from "next";
import { Alegreya_Sans, Marcellus } from "next/font/google";
import StyledRegistry from "@/lib/registry";
import SmoothScroll from "@/components/SmoothScroll";
import { site } from "@/lib/content";
import "./globals.css";

const display = Marcellus({ subsets: ["latin"], weight: "400", variable: "--display" });
const body = Alegreya_Sans({ subsets: ["latin"], weight: ["300", "400"], style: ["normal", "italic"], variable: "--body" });

export const metadata: Metadata = {
  title: "Smiljan Space | Kopi, buku, dan ruang untuk berlama-lama",
  description: `${site.tagline}. Kedai kopi dan ruang baca di Bintaro, Jakarta, Bandung, Cirebon, dan Semarang.`,
};
export const viewport: Viewport = { themeColor: "#070a09" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body>
        <StyledRegistry>
          <SmoothScroll>{children}</SmoothScroll>
        </StyledRegistry>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { IBM_Plex_Mono, Noto_Sans, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/layout/site-shell";
import { LocaleProvider } from "@/components/locale/locale-provider";
import { PwaRegister } from "@/components/pwa-register";
import { DemoStateProvider } from "@/components/state/demo-state";

const noto = Noto_Sans({ subsets:["latin","devanagari"], variable:"--font-noto", display:"optional", adjustFontFallback:true });
const notoDevanagari = Noto_Sans_Devanagari({ subsets:["devanagari"], variable:"--font-noto-devanagari", display:"optional", adjustFontFallback:true });
const plexMono = IBM_Plex_Mono({ weight:["400","600"], subsets:["latin"], variable:"--font-plex-mono", display:"optional" });

export const metadata: Metadata = {
  // Social cards resolve absolute URLs against this, so it must be the deployed origin.
  metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://parivahan-buildwhatmovesindia.vercel.app"),
  title:{ default:"Parivahan 2.0 | Buildwhatmovesindia Hackathon", template:"%s | Parivahan 2.0" },
  description:"An independent citizen-first revamp of Indian transport services.",
  applicationName:"Parivahan 2.0",
  manifest:"/manifest.webmanifest",
  // og:image / twitter:image come from app/opengraph-image.png and app/twitter-image.png.
  openGraph:{ type:"website", siteName:"Parivahan 2.0", title:"Parivahan 2.0", description:"Transport services organised around what citizens actually need to do." },
  twitter:{ card:"summary_large_image", title:"Parivahan 2.0", description:"Transport services organised around what citizens actually need to do." },
};
export const viewport: Viewport = { width:"device-width", initialScale:1, themeColor:"#062A54" };

export default async function RootLayout({ children }:{ children:React.ReactNode }) {
  const detectedRegion = (await cookies()).get("parivahan-region")?.value || null;
  return <html lang="en" className={`${noto.variable} ${notoDevanagari.variable} ${plexMono.variable}`}>
    <body className="font-sans">
      <PwaRegister />
      <LocaleProvider initialRegion={detectedRegion}>
        <DemoStateProvider>
          <SiteShell>{children}</SiteShell>
        </DemoStateProvider>
      </LocaleProvider>
    </body>
  </html>;
}

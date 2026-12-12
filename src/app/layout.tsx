import type { Metadata } from "next";
import { archivo, fraunces } from "@/lib/fonts";
import { site } from "@/content/site";
import { Diagnostics } from "@/components/site/Diagnostics";
import { Flashlight } from "@/components/site/Flashlight";
import { MotionProvider } from "@/components/site/MotionProvider";
import { MotionToggle } from "@/components/site/MotionToggle";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${fraunces.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-svh bg-ink text-paper">
        {/* Applies a saved "pause motion" choice before the page paints. */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem("fn-motion")==="paused")document.documentElement.dataset.motion="paused"}catch(e){}` }} />
        <Diagnostics />
        <MotionProvider>
          {children}
          <Flashlight />
          <MotionToggle />
        </MotionProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";
import { MEDIA } from "@/lib/media";
import SiteHeader from "@/components/SiteHeader";
import InviteNudge from "@/components/InviteNudge";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Dunamis at 30 — Same Mission. Greater Impact.",
  description:
    "Celebrating 30 years of God's faithfulness at Dunamis International Gospel Centre. 23 to 29 November 2026 at The Glory Dome, Abuja.",
  icons: {
    icon: MEDIA.textures.icon,
  },
  openGraph: {
    title: "Dunamis at 30 — Same Mission. Greater Impact.",
    description: "23 to 29 November 2026 · The Glory Dome, Abuja",
    images: [MEDIA.textures.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#080808] text-[#f5f5f5] antialiased selection:bg-[#e8ab36] selection:text-[#080808]">
        <SiteHeader />
        <main className="relative min-h-screen">{children}</main>
        <SiteFooter />
        <InviteNudge />
      </body>
    </html>
  );
}

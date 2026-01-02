import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { GLSLBackground } from "@/components/ui/GLSLBackground";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fadhili Obiria M. | Architect & Interior Designer",
  description: "Portfolio of Fadhili Obiria M., a sophisticated architect and interior designer focusing on elevated senses and empathetic design.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Fadhili Arch",
  },
};

export const viewport: Viewport = {
  themeColor: "#001F3F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} antialiased relative`}>
        <div className="noise-overlay pointer-events-none z-[9999]" />
        <GLSLBackground />

        <main className="relative z-10">
          {children}
        </main>

        <CustomCursor />
      </body>
    </html>
  );
}

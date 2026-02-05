import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Fraunces, Sora } from "next/font/google";
import Link from "next/link";
import PwaRegister from "@/components/PwaRegister";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600", "700"]
});

const body = Sora({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"]
});

export const metadata: Metadata = {
  title: "Lazy Finance",
  description: "Catat keuangan dengan santai, cukup chat atau foto.",
  applicationName: "Lazy Finance",
  appleWebApp: {
    capable: true,
    title: "Lazy Finance",
    statusBarStyle: "default"
  },
  manifest: "/manifest.json"
};

export const viewport: Viewport = {
  themeColor: "#f7f3ee",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen bg-paper text-ink">
        <PwaRegister />
        <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 pb-10 pt-6 md:px-8">
          <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime text-ink shadow-soft">
                <span className="text-2xl font-semibold">L</span>
              </div>
              <div>
                <p className="font-display text-xl font-semibold">Lazy Finance</p>
                <p className="text-sm text-ink/70">Catat keuangan tanpa drama</p>
              </div>
            </div>
            <nav className="flex gap-2 text-sm font-medium">
              <Link
                className="rounded-full border border-ink/10 bg-white/80 px-4 py-2 shadow-soft transition hover:-translate-y-0.5"
                href="/"
              >
                Dashboard
              </Link>
              <Link
                className="rounded-full border border-ink/10 bg-white/80 px-4 py-2 shadow-soft transition hover:-translate-y-0.5"
                href="/chat"
              >
                Chat
              </Link>
              <Link
                className="rounded-full border border-ink/10 bg-white/80 px-4 py-2 shadow-soft transition hover:-translate-y-0.5"
                href="/history"
              >
                Riwayat
              </Link>
            </nav>
          </header>
          <main className="mt-8 flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}

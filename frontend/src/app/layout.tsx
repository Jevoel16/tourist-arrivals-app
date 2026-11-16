import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

import { AppHeader } from "@/components/AppHeader";
import { PipelineStatusProvider } from "@/components/PipelineStatusProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { TransitionWrapper } from "@/components/TransitionWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tourist Arrivals Forecasting Lab",
  description: "An eight-stage ML pipeline for forecasting Philippine tourist arrivals with an LSTM.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f8fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0f1a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col font-sans text-foreground transition-colors duration-300">
        <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem disableTransitionOnChange>
          <PipelineStatusProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 focus:shadow-lg"
            >
              Skip to content
            </a>
            <AppHeader />
            <main id="main" className="relative w-full flex-1 overflow-x-clip">
              <TransitionWrapper>{children}</TransitionWrapper>
            </main>
            <footer className="site-footer">
              <p>
                Built by <a href="https://github.com/Jevoel16">Sprucetrap</a>. Based on Tourist Arrivals Forecasting Lab by Sprucetrap,
                under the{" "}
                <a href="https://github.com/Jevoel16/tourist-arrivals-app/blob/main/LICENSE">Sprucetrap Source-Available License</a>.
              </p>
              <p>
                Press <kbd>Esc</kbd> on a stage to return to the overview.
              </p>
            </footer>
          </PipelineStatusProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

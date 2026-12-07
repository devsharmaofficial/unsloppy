import type { Metadata } from "next";
import "./globals.css";
import "./polish.css";
import "./cinema.css";
import "./typography.css";
import "./companion.css";
import "./companion-reactions.css";
import "./companion-home.css";
import "./materials.css";
import "./suno-theme.css";
import { CompanionHelper } from "@/components/companion";
import { StoreProvider } from "@/components/store";
import { AuthProvider } from "@/components/auth-context";
import { Header, Footer } from "@/components/shell";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: "%s · Unsloppy" },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  manifest: "/manifest.webmanifest",
  other: {
    "page-type": "software",
    "site-kind": "software",
    "google-site-verification": "70e9d332b437d79d",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/logo-120.png", sizes: "120x120", type: "image/png" },
    ],
    shortcut: "/favicon.svg",
    apple: "/logo-120.png",
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: "/",
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-type="software">
      <body className="suno-theme">
        <AuthProvider>
          <StoreProvider>
            <a className="skip-link" href="#main">
              Skip to content
            </a>
            <Header />
            {children}
            <Footer />
            <CompanionHelper />
          </StoreProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

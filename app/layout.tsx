import type { Metadata } from "next";
import "./globals.css";
import "./polish.css";
import "./cinema.css";
import "./typography.css";
import "./companion.css";
import "./companion-reactions.css";
import "./companion-home.css";
import "./materials.css";
import {CompanionHelper} from "@/components/companion";
import {StoreProvider} from '@/components/store';
import {AuthProvider} from '@/components/auth-context';
import {Header,Footer} from '@/components/shell';

export const metadata: Metadata = {
  title: {default:"Unsloppy — A little more you",template:"%s · Unsloppy"},
  description: "Small creative tasks, with a human touch. Find a writer, designer, or editor who gets what you’re going for.",
  other: {
    "page-type": "software",
    "site-kind": "software",
    "google-site-verification": "70e9d332b437d79d",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph:{title:'Unsloppy — A little more you',description:'Small creative tasks. People with taste.',type:'website'},
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-type="software">
      <body><AuthProvider><StoreProvider><a className="skip-link" href="#main">Skip to content</a><Header/>{children}<Footer/><CompanionHelper/></StoreProvider></AuthProvider></body>
    </html>
  );
}

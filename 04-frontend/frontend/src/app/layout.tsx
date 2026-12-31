import type { Metadata } from "next";
import "./globals.css";
import { LocaleProvider } from "@/providers/LocaleProvider";
import { LayoutClient } from "./layout-client";

export const metadata: Metadata = {
  title: "Stellaro — Stellar Testnet Fintech",
  description: "Stellaro bilingual Web3 fintech interface (pt-BR / en) on Stellar Testnet",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className="dark"
      suppressHydrationWarning
    >
      <body className="antialiased font-sans">
        <LocaleProvider initialLocale="pt">
          <LayoutClient>{children}</LayoutClient>
        </LocaleProvider>
      </body>
    </html>
  );
}

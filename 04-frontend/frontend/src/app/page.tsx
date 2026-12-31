"use client";

import Image from "next/image";
import Link from "next/link";
import WalletPanel from "../components/WalletPanel";
import TradingView from "../components/TradingView";
import BalanceChart from "../components/BalanceChart";
import { useLocale, useTranslations } from "next-intl";
import HomeHero from "../components/HomeHero";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import TestnetStubBanner from "../components/TestnetStubBanner";
export default function Home() {
  const locale = useLocale();
  const t = useTranslations("home");
  const lc: "pt" | "en" = locale === "en" ? "en" : "pt";
  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent px-4 py-6 sm:px-6 lg:px-8">
      <Image src="/capa.png" alt="Stellaro background" fill priority sizes="100vw" className="object-cover object-center opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/92 to-background/75" />
      <TestnetStubBanner />
      <div className="relative z-10 font-sans flex flex-col gap-10 min-h-screen w-full">
        <div className="w-full max-w-6xl mx-auto">
          <HomeHero />
        </div>

        <main className="flex flex-col gap-8 items-center w-full max-w-6xl mx-auto">
        <WalletPanel />

        <Card className="w-full border-border/60 bg-card/50 backdrop-blur-xl shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-foreground">{t("market_title")}</CardTitle>
          </CardHeader>
          <CardContent>
            <TradingView symbols={[["XLM", "USD"], ["BTC", "USD"]]} height={480} theme="dark" locale={lc} />
          </CardContent>
        </Card>

        <div className="w-full">
          <BalanceChart />
        </div>

        <Card className="w-full border-primary/20 bg-gradient-to-br from-card/60 via-card/40 to-primary/5 backdrop-blur-xl shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg text-foreground">{t("launchpad_title")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground max-w-3xl">
              {t("launchpad_text")}
            </p>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { href: "/v4", title: t("launchpad.overview_title"), text: t("launchpad.overview_text") },
                { href: "/rwa", title: t("launchpad.rwa_title"), text: t("launchpad.rwa_text") },
                { href: "/ssi", title: t("launchpad.ssi_title"), text: t("launchpad.ssi_text") },
                { href: "/recurring-payments", title: t("launchpad.recurring_title"), text: t("launchpad.recurring_text") },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl border border-border/60 bg-secondary/20 p-4 transition-all hover:border-primary/40 hover:bg-secondary/40"
                >
                  <div className="text-sm font-medium text-foreground">{item.title}</div>
                  <div className="mt-2 text-xs leading-5 text-muted-foreground">{item.text}</div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
        </main>
        <footer className="flex gap-6 flex-wrap items-center justify-center text-muted-foreground py-6">
          <span className="text-xs">{t("footer.brand")}</span>
        </footer>
      </div>
    </div>
  );
}

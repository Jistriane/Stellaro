"use client";

import { useTranslations } from "next-intl";

export default function TestnetStubBanner() {
  const t = useTranslations("common");
  return (
    <section
      role="status"
      aria-live="polite"
      className="relative z-10 mx-auto mb-4 w-full max-w-7xl rounded-2xl border border-primary/30 bg-primary/10 px-4 py-3 text-xs text-foreground backdrop-blur"
    >
      <p data-testid="testnet-banner" className="font-medium">{t("testnet_banner")}</p>
      <p data-testid="stub-banner" className="mt-1 text-muted-foreground">{t("stub_banner")}</p>
    </section>
  );
}

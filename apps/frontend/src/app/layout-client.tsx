'use client';

import { ReactNode, useEffect, useState } from "react";
import { Suspense } from "react";
import Sidebar from "@/components/Sidebar";
import Breadcrumbs from "@/components/Breadcrumbs";
import Toasts from "@/components/Toasts";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

interface LayoutClientProps {
  children: ReactNode;
}

export function LayoutClient({ children }: LayoutClientProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // During SSR and pre-rendering, render only children without layout
  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <div className="flex notranslate" translate="no">
      <Suspense fallback={null}>
        <Sidebar />
      </Suspense>
      <div className="min-h-screen w-full overflow-x-hidden md:ml-60 md:w-[calc(100%-15rem)]">
        <div className="sticky top-0 z-40 bg-background/70 backdrop-blur-xl border-b border-border/70">
          <div className="flex items-center justify-between gap-2 px-4 py-2">
            <Suspense fallback={null}>
              <Breadcrumbs />
            </Suspense>
            <LanguageSwitcher />
          </div>
        </div>
        <div className="px-4 py-3">
          {children}
        </div>
      </div>
      <Suspense fallback={null}>
        <Toasts />
      </Suspense>
    </div>
  );
}

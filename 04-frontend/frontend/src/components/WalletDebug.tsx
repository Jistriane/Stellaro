"use client";
import { useEffect, useState } from "react";
import { detectAvailable, forceWalletDetection, debugXBullDetection } from "../lib/wallets/connectors";
import type { WalletConnectorInfo } from "../lib/wallets/connectors";
import { useTranslations } from "next-intl";

export default function WalletDebug() {
  const t = useTranslations("walletDebug");
  const [wallets, setWallets] = useState<WalletConnectorInfo[]>([]);
  const [isDetecting, setIsDetecting] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const updateWallets = () => {
    const detected = detectAvailable();
    setWallets(detected);
    setLastUpdate(new Date());
  };

  const forceDetection = async () => {
    setIsDetecting(true);
    console.log('[WalletDebug] Forcing wallet detection...');
    await forceWalletDetection();
    updateWallets();
    setIsDetecting(false);
  };

  useEffect(() => {
    updateWallets();
    
    // Atualiza a cada 2 segundos para debug
    const interval = setInterval(updateWallets, 2000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6 bg-card/50 rounded-lg border border-border/60 backdrop-blur-xl text-foreground">
      <h3 className="text-lg font-semibold mb-4">{t("title")}</h3>
      
      <div className="mb-4 flex gap-2 flex-wrap">
        <button 
          onClick={updateWallets}
          className="px-3 py-1 bg-secondary/30 text-foreground border border-border/60 rounded text-sm hover:bg-secondary/50"
        >
          {t("refresh")}
        </button>
        <button 
          onClick={forceDetection}
          disabled={isDetecting}
          className="px-3 py-1 bg-primary text-primary-foreground rounded text-sm hover:bg-primary/90 disabled:opacity-50"
        >
          {isDetecting ? t("detecting") : t("force_detection")}
        </button>
        <button 
          onClick={debugXBullDetection}
          className="px-3 py-1 bg-secondary/30 text-foreground border border-border/60 rounded text-sm hover:bg-secondary/50"
        >
          {t("debug_xbull")}
        </button>
        <button 
          onClick={() => {
            if (typeof window !== 'undefined') {
              const windowRecord = window as unknown as Record<string, unknown>;
              const allKeys = Object.keys(window).filter(key => 
                key.toLowerCase().includes('bull') || 
                key.toLowerCase().includes('stellar') ||
                key.toLowerCase().includes('wallet')
              );
              console.log('🔍 Wallet-related window properties:', allKeys);
              allKeys.forEach(key => {
                const value = windowRecord[key];
                console.log(`window.${key}:`, typeof value, value);
              });
            }
          }}
          className="px-3 py-1 bg-secondary/30 text-foreground border border-border/60 rounded text-sm hover:bg-secondary/50"
        >
          {t("debug_window")}
        </button>
      </div>

      {lastUpdate && (
        <p className="text-xs text-muted-foreground mb-3">
          {t("last_update")} {lastUpdate.toLocaleTimeString()}
        </p>
      )}

      <div className="space-y-2">
        {wallets.map((wallet) => (
          <div 
            key={wallet.id}
            className={`p-3 rounded border-l-4 ${
              wallet.available 
                ? 'border-primary bg-primary/10' 
                : 'border-destructive bg-destructive/10'
            }`}
          >
            <div className="flex justify-between items-center">
              <span className="font-medium">{wallet.name}</span>
              <span className={`px-2 py-1 rounded border text-xs ${
                wallet.available 
                  ? 'bg-primary/10 border-primary/25 text-primary' 
                  : 'bg-destructive/10 border-destructive/25 text-destructive'
              }`}>
                {wallet.available ? t("available") : t("not_found")}
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              ID: {wallet.id}
            </p>
            {wallet.providerHint && (
              <p className="text-xs text-muted-foreground mt-1">
                {t("hint_label")} {wallet.providerHint}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-secondary/20 border border-border/60 rounded text-xs text-muted-foreground">
        <p><strong>{t("tips_title")}</strong></p>
        <ul className="list-disc list-inside mt-1 space-y-1">
          <li>{t("tip_console")}</li>
          <li>{t("tip_install")}</li>
          <li>{t("tip_enabled")}</li>
          <li>{t("tip_open")}</li>
          <li><strong>{t("tip_xbull_debug")}</strong></li>
          <li><strong>{t("tip_xbull_window")}</strong></li>
          <li>{t("tip_xbull_fn")}</li>
          <li>{t("tip_xbull_keys")}</li>
          <li><strong>{t("tip_install_store")}</strong></li>
        </ul>
      </div>
    </div>
  );
}

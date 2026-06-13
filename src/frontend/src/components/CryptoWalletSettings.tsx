import type { CryptoConfig } from "@/backend";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { createBackendActor } from "@/lib/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { Bitcoin, Coins, Save, Wallet } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

// ─── Field definitions ────────────────────────────────────────────────────────

interface WalletField {
  key: keyof CryptoConfig;
  label: string;
  network: string;
  placeholder: string;
  icon: React.ReactNode;
}

const WALLET_FIELDS: WalletField[] = [
  {
    key: "bitcoin",
    label: "Bitcoin (BTC)",
    network: "Bitcoin Network",
    placeholder: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
    icon: <Bitcoin className="w-4 h-4" />,
  },
  {
    key: "zcash",
    label: "Zcash (ZEC)",
    network: "Zcash Network",
    placeholder: "t1Xin4H451oBDwrKcQeXBQDMeJKAkSPHBDS",
    icon: <Coins className="w-4 h-4" />,
  },
  {
    key: "monero",
    label: "Monero (XMR)",
    network: "Monero Network",
    placeholder: "4AdUndXHHZ9pfQj27iMAjAr2Y8x5NzQGXY...",
    icon: <Wallet className="w-4 h-4" />,
  },
  {
    key: "usdc_eth",
    label: "USDC (ETH)",
    network: "Ethereum ERC-20",
    placeholder: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    icon: <Coins className="w-4 h-4" />,
  },
  {
    key: "usdt_tron",
    label: "USDT (TRON)",
    network: "Tron TRC-20",
    placeholder: "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t",
    icon: <Coins className="w-4 h-4" />,
  },
  {
    key: "icp",
    label: "ICP (Internet Computer)",
    network: "Internet Computer Network",
    placeholder: "aaaaa-aa",
    icon: <Coins className="w-4 h-4" />,
  },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function CryptoWalletSettings() {
  const { actor, isFetching } = useActor(createBackendActor);
  const [addresses, setAddresses] = useState<
    Record<keyof CryptoConfig, string>
  >({
    bitcoin: "",
    zcash: "",
    monero: "",
    usdc_eth: "",
    usdt_tron: "",
    icp: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Load existing config on mount
  useEffect(() => {
    if (!actor || isFetching) return;
    actor.getCryptoConfiguration().then((cfg) => {
      setAddresses({
        bitcoin: cfg.bitcoin ?? "",
        zcash: cfg.zcash ?? "",
        monero: cfg.monero ?? "",
        usdc_eth: cfg.usdc_eth ?? "",
        usdt_tron: cfg.usdt_tron ?? "",
        icp: cfg.icp ?? "",
      });
      setLoading(false);
    });
  }, [actor, isFetching]);

  const handleChange = (key: keyof CryptoConfig, value: string) => {
    setAddresses((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    if (!actor) return;
    setSaving(true);
    try {
      const config: CryptoConfig = {
        bitcoin: addresses.bitcoin || undefined,
        zcash: addresses.zcash || undefined,
        monero: addresses.monero || undefined,
        usdc_eth: addresses.usdc_eth || undefined,
        usdt_tron: addresses.usdt_tron || undefined,
        icp: addresses.icp || undefined,
      };
      await actor.setCryptoConfiguration(config);
      toast.success("Wallet addresses saved successfully!");
    } catch {
      toast.error("Failed to save wallet addresses. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div data-ocid="crypto_settings.loading_state" className="space-y-4">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="space-y-2">
            <div className="h-4 bg-muted rounded w-32 animate-pulse" />
            <div className="h-10 bg-muted rounded animate-pulse" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div data-ocid="crypto_settings.form" className="space-y-6">
      <div className="rounded-xl border border-border bg-card p-1">
        <div className="space-y-0">
          {WALLET_FIELDS.map((field, idx) => (
            <div key={field.key}>
              {idx > 0 && <Separator className="mx-4" />}
              <div className="px-4 py-4 space-y-2">
                <Label
                  htmlFor={`wallet-${field.key}`}
                  className="flex items-center gap-2 text-sm font-medium text-foreground"
                >
                  <span
                    className="text-primary flex items-center justify-center"
                    aria-hidden="true"
                  >
                    {field.icon}
                  </span>
                  {field.label}
                  <span className="text-xs text-muted-foreground font-normal ml-1">
                    — {field.network}
                  </span>
                </Label>
                <Input
                  id={`wallet-${field.key}`}
                  data-ocid={`crypto_settings.${field.key}_input`}
                  type="text"
                  value={addresses[field.key]}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                  placeholder={field.placeholder}
                  className="font-mono text-xs bg-background border-input placeholder:text-muted-foreground/50"
                  spellCheck={false}
                  autoComplete="off"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="text-xs text-muted-foreground leading-relaxed">
        Leave a field blank to disable that cryptocurrency option at checkout.
        Customers will only see options with a configured wallet address.
      </p>

      <Button
        data-ocid="crypto_settings.save_button"
        onClick={handleSave}
        disabled={saving || !actor}
        className="bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
      >
        <Save className="w-4 h-4 mr-2" />
        {saving ? "Saving…" : "Save Wallet Addresses"}
      </Button>
    </div>
  );
}

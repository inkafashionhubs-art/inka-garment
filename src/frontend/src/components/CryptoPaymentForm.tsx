import type { CryptoConfig } from "@/backend";
import { Button } from "@/components/ui/button";
import { createBackendActor } from "@/lib/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { Check, Copy, ExternalLink } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

// ─── Crypto options ───────────────────────────────────────────────────────────

interface CryptoOption {
  key: keyof CryptoConfig;
  label: string;
  network: string;
  symbol: string;
  color: string;
  icon: string;
}

const CRYPTO_OPTIONS: CryptoOption[] = [
  {
    key: "bitcoin",
    label: "Bitcoin",
    network: "Bitcoin Network",
    symbol: "BTC",
    color: "oklch(0.72 0.15 55)",
    icon: "₿",
  },
  {
    key: "zcash",
    label: "Zcash",
    network: "Zcash Network",
    symbol: "ZEC",
    color: "oklch(0.82 0.14 85)",
    icon: "ⓩ",
  },
  {
    key: "monero",
    label: "Monero",
    network: "Monero Network",
    symbol: "XMR",
    color: "oklch(0.62 0.16 38)",
    icon: "ɱ",
  },
  {
    key: "usdc_eth",
    label: "USDC",
    network: "Ethereum (ERC-20)",
    symbol: "USDC",
    color: "oklch(0.55 0.14 240)",
    icon: "$",
  },
  {
    key: "usdt_tron",
    label: "USDT",
    network: "Tron (TRC-20)",
    symbol: "USDT",
    color: "oklch(0.60 0.16 165)",
    icon: "₮",
  },
  {
    key: "icp",
    label: "ICP",
    network: "Internet Computer",
    symbol: "ICP",
    color: "oklch(0.55 0.22 300)",
    icon: "∞",
  },
];

// ─── Props ────────────────────────────────────────────────────────────────────

interface CryptoPaymentFormProps {
  orderTotal: number;
  onPaymentSent: (cryptoName: string) => void;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function CryptoPaymentForm({
  orderTotal,
  onPaymentSent,
}: CryptoPaymentFormProps) {
  const { actor, isFetching } = useActor(createBackendActor);
  const [config, setConfig] = useState<CryptoConfig | null>(null);
  const [loadingConfig, setLoadingConfig] = useState(true);
  const [selectedKey, setSelectedKey] = useState<keyof CryptoConfig | null>(
    null,
  );
  const [copied, setCopied] = useState(false);
  const [paymentSent, setPaymentSent] = useState(false);

  useEffect(() => {
    if (!actor || isFetching) return;
    actor.getCryptoConfiguration().then((cfg) => {
      setConfig(cfg);
      setLoadingConfig(false);
    });
  }, [actor, isFetching]);

  const selectedOption = CRYPTO_OPTIONS.find((o) => o.key === selectedKey);
  const walletAddress = selectedKey ? config?.[selectedKey] : undefined;

  const handleCopy = async () => {
    if (!walletAddress) return;
    await navigator.clipboard.writeText(walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePaymentSent = () => {
    setPaymentSent(true);
    setTimeout(() => {
      onPaymentSent(selectedOption?.label ?? "crypto");
    }, 1800);
  };

  // ── Success state ──────────────────────────────────────────────────────────
  if (paymentSent) {
    return (
      <motion.div
        data-ocid="crypto.success_state"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center gap-4 py-10 text-center"
      >
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: "oklch(0.55 0.22 25 / 0.12)" }}
        >
          <Check className="w-8 h-8 text-primary" />
        </div>
        <div>
          <p className="font-display font-bold text-xl text-foreground mb-1">
            Payment Received!
          </p>
          <p className="text-muted-foreground text-sm max-w-xs">
            Thank you for your order. We'll confirm once the transaction is
            verified on-chain.
          </p>
        </div>
      </motion.div>
    );
  }

  // ── Loading ────────────────────────────────────────────────────────────────
  if (loadingConfig) {
    return (
      <div data-ocid="crypto.loading_state" className="space-y-3 py-4">
        {[1, 2, 3].map((n) => (
          <div key={n} className="h-14 rounded-xl bg-muted animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div data-ocid="crypto.payment_form" className="space-y-4">
      {/* Coin picker */}
      <div>
        <p className="text-sm font-medium text-foreground mb-3">
          Select cryptocurrency:
        </p>
        <div className="grid grid-cols-1 gap-2">
          {CRYPTO_OPTIONS.map((opt) => {
            const addr = config?.[opt.key];
            const isAvailable = !!addr;
            const isSelected = selectedKey === opt.key;

            return (
              <button
                key={opt.key}
                type="button"
                data-ocid={`crypto.coin_option.${opt.symbol.toLowerCase()}`}
                disabled={!isAvailable}
                onClick={() => setSelectedKey(opt.key)}
                className={[
                  "flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all duration-200",
                  isSelected
                    ? "border-primary bg-primary/10"
                    : isAvailable
                      ? "border-border bg-card hover:border-primary/50 hover:bg-muted/50"
                      : "border-border/40 bg-muted/30 opacity-50 cursor-not-allowed",
                ].join(" ")}
              >
                {/* Icon bubble */}
                <span
                  className="w-9 h-9 rounded-full flex items-center justify-center text-base font-bold shrink-0"
                  style={{
                    background: isAvailable ? `${opt.color} / 0.15` : undefined,
                    color: isAvailable ? opt.color : undefined,
                    backgroundColor: isAvailable
                      ? `color-mix(in oklch, ${opt.color} 15%, transparent)`
                      : "oklch(0.5 0 0 / 0.1)",
                  }}
                >
                  {opt.icon}
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-foreground text-sm">
                      {opt.label}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {opt.symbol}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {opt.network}
                  </div>
                </div>

                {!isAvailable && (
                  <span className="text-xs text-muted-foreground/60 shrink-0">
                    Not available
                  </span>
                )}

                {isSelected && isAvailable && (
                  <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 text-primary-foreground" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Wallet display */}
      <AnimatePresence mode="wait">
        {selectedKey && walletAddress && selectedOption && (
          <motion.div
            key={selectedKey}
            data-ocid="crypto.wallet_details"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-4 pt-2"
          >
            {/* QR Code */}
            <div className="flex justify-center">
              <div className="p-3 bg-card border border-border rounded-xl inline-block">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(walletAddress)}&bgcolor=ffffff&color=000000&qzone=1`}
                  alt={`${selectedOption.label} wallet QR code`}
                  width={180}
                  height={180}
                  className="rounded-lg block"
                />
              </div>
            </div>

            {/* Wallet address */}
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wide">
                {selectedOption.label} Wallet Address ({selectedOption.network})
              </p>
              <div className="flex items-stretch gap-2">
                <div className="flex-1 min-w-0 bg-muted/60 border border-border rounded-lg px-3 py-2.5 overflow-hidden">
                  <p
                    data-ocid="crypto.wallet_address"
                    className="font-mono text-xs text-foreground break-all leading-relaxed"
                  >
                    {walletAddress}
                  </p>
                </div>
                <Button
                  type="button"
                  data-ocid="crypto.copy_address_button"
                  variant="outline"
                  size="icon"
                  onClick={handleCopy}
                  aria-label="Copy wallet address"
                  className="shrink-0 border-border hover:border-primary/60 h-auto aspect-square"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-primary" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Payment note */}
            <div
              className="rounded-xl border p-4 text-sm space-y-1"
              style={{
                borderColor: "oklch(0.55 0.22 25 / 0.3)",
                background: "oklch(0.55 0.22 25 / 0.06)",
              }}
            >
              <div className="flex items-start gap-2">
                <ExternalLink className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-medium text-foreground">
                    Send the equivalent of{" "}
                    <span className="text-primary font-bold">
                      CA${orderTotal.toFixed(2)}
                    </span>{" "}
                    in {selectedOption.symbol}
                  </p>
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    Your order total is in Canadian dollars. Please convert to{" "}
                    {selectedOption.symbol} at the current market rate and send
                    the exact equivalent to the address above. We'll confirm
                    your order once the transaction is verified.
                  </p>
                </div>
              </div>
            </div>

            {/* Confirm button */}
            <Button
              data-ocid="crypto.confirm_payment_button"
              size="lg"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold uppercase tracking-widest text-sm"
              onClick={handlePaymentSent}
            >
              I've Sent the Payment
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

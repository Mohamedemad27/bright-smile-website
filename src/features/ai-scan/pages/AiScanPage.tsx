import { useState, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import {
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
} from "lucide-react";

import { Button, Card } from "@/shared/ui";
import { ScanCard } from "@/features/ai-scan/components/ScanCard";
import { HowItWorks } from "@/features/ai-scan/components/HowItWorks";

type ScanState = "idle" | "scanning" | "complete";

interface ScanResult {
  label: string;
  status: "good" | "attention";
  icon: React.ReactNode;
}

export default function AiScanPage() {
  const { t } = useTranslation();
  const [state, setState] = useState<ScanState>("idle");
  const [progress, setProgress] = useState(0);

  const startScan = useCallback(() => {
    setState("scanning");
    setProgress(0);
  }, []);

  const resetScan = useCallback(() => {
    setState("idle");
    setProgress(0);
  }, []);

  // Scanning timer: 3 seconds
  useEffect(() => {
    if (state !== "scanning") return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setState("complete");
          return 100;
        }
        return prev + 100 / 30; // ~30 ticks over 3s (100ms interval)
      });
    }, 100);

    return () => clearInterval(interval);
  }, [state]);

  const results: ScanResult[] = [
    {
      label: t("aiScan.cavities", { defaultValue: "Cavities" }),
      status: "good",
      icon: <CheckCircle2 size={20} className="text-success" />,
    },
    {
      label: t("aiScan.gumHealth", { defaultValue: "Gum Health" }),
      status: "good",
      icon: <CheckCircle2 size={20} className="text-success" />,
    },
    {
      label: t("aiScan.enamel", { defaultValue: "Enamel" }),
      status: "good",
      icon: <CheckCircle2 size={20} className="text-success" />,
    },
    {
      label: t("aiScan.plaque", { defaultValue: "Plaque" }),
      status: "attention",
      icon: <AlertTriangle size={20} className="text-warning" />,
    },
  ];

  return (
    <div className="flex flex-col gap-6 pb-8">
      {/* Title */}
      <div className="flex flex-col gap-1">
        <h1 className="text-xl font-bold font-heading text-text-primary">
          {t("aiScan.title")}
        </h1>
        <p className="text-sm text-text-secondary">
          {t("aiScan.subtitle")}
        </p>
      </div>

      {/* Idle state */}
      {state === "idle" && (
        <>
          <ScanCard onScan={startScan} />
          <HowItWorks />
          <p className="text-xs text-text-secondary text-center italic px-4">
            {t("aiScan.disclaimer")}
          </p>
        </>
      )}

      {/* Scanning state */}
      {state === "scanning" && (
        <div className="flex flex-col items-center gap-8 py-12">
          {/* Animated ring */}
          <div className="relative flex items-center justify-center w-40 h-40">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 160 160">
              {/* Background ring */}
              <circle
                cx="80"
                cy="80"
                r="72"
                strokeWidth="6"
                stroke="currentColor"
                fill="none"
                className="text-border-default"
              />
              {/* Progress ring */}
              <circle
                cx="80"
                cy="80"
                r="72"
                strokeWidth="6"
                stroke="url(#scanGradient)"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 72}
                strokeDashoffset={
                  2 * Math.PI * 72 * (1 - progress / 100)
                }
                className="transition-all duration-100"
              />
              <defs>
                <linearGradient
                  id="scanGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="var(--color-primary)" />
                  <stop offset="100%" stopColor="var(--color-accent)" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-primary font-heading">
                {Math.round(progress)}%
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <p className="text-base font-semibold text-text-primary font-heading">
              {t("aiScan.analyzing")}
            </p>
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="w-2 h-2 rounded-full bg-primary animate-bounce"
                  style={{ animationDelay: `${i * 150}ms` }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Complete state */}
      {state === "complete" && (
        <div className="flex flex-col gap-6">
          {/* Results header */}
          <div className="flex items-center gap-2">
            <CheckCircle2 size={22} className="text-success" />
            <h2 className="text-lg font-bold font-heading text-text-primary">
              {t("aiScan.results")}
            </h2>
          </div>

          {/* Result cards */}
          <div className="grid grid-cols-2 gap-3">
            {results.map((result) => (
              <Card
                key={result.label}
                padding="p-4"
                className="flex flex-col items-center gap-3 text-center"
              >
                <div
                  className={[
                    "flex items-center justify-center w-12 h-12 rounded-full",
                    result.status === "good"
                      ? "bg-success/15"
                      : "bg-warning/15",
                  ].join(" ")}
                >
                  {result.icon}
                </div>
                <div className="flex flex-col gap-0.5">
                  <p className="text-sm font-semibold text-text-primary font-heading">
                    {result.label}
                  </p>
                  <p
                    className={[
                      "text-xs font-medium",
                      result.status === "good"
                        ? "text-success"
                        : "text-warning",
                    ].join(" ")}
                  >
                    {result.status === "good"
                      ? t("aiScan.good", { defaultValue: "Good" })
                      : t("aiScan.attention", {
                          defaultValue: "Needs Attention",
                        })}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          {/* Disclaimer */}
          <p className="text-xs text-text-secondary text-center italic px-4">
            {t("aiScan.disclaimer")}
          </p>

          {/* Scan again */}
          <Button
            variant="secondary"
            fullWidth
            leftIcon={<RotateCcw size={18} />}
            onClick={resetScan}
          >
            {t("aiScan.tryAgain")}
          </Button>
        </div>
      )}
    </div>
  );
}

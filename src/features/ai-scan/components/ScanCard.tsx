import { useTranslation } from "react-i18next";
import { ScanLine } from "lucide-react";

interface ScanCardProps {
  onScan: () => void;
}

export function ScanCard({ onScan }: ScanCardProps) {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center gap-6 py-8">
      {/* Circular scan button with gradient border */}
      <button
        onClick={onScan}
        className="group relative flex items-center justify-center w-40 h-40 rounded-full cursor-pointer"
        aria-label={t("aiScan.takePhoto")}
      >
        {/* Gradient border ring */}
        <div className="absolute inset-0 rounded-full bg-gradient-primary p-[3px]">
          <div className="w-full h-full rounded-full bg-surface" />
        </div>

        {/* Inner content */}
        <div className="relative flex flex-col items-center gap-2 transition-transform group-hover:scale-105 group-active:scale-95">
          <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-primary text-white shadow-button">
            <ScanLine size={28} />
          </div>
          <span className="text-sm font-semibold text-text-primary font-heading">
            {t("aiScan.startScan", { defaultValue: "Start Scan" })}
          </span>
        </div>
      </button>

      <p className="text-sm text-text-secondary text-center max-w-xs">
        {t("aiScan.subtitle")}
      </p>
    </div>
  );
}

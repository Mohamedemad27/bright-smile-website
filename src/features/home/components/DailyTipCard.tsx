import { useTranslation } from "react-i18next";
import { Lightbulb } from "lucide-react";

import { GlassCard } from "@/shared/components";
import { GradientIconCircle } from "@/shared/components";
import { useDailyTip } from "@/features/tips/hooks";

function TipSkeleton() {
  return (
    <div className="flex gap-4 animate-pulse">
      <div className="w-12 h-12 rounded-full bg-muted shrink-0" />
      <div className="flex flex-col gap-2 flex-1">
        <div className="h-4 bg-muted rounded w-1/3" />
        <div className="h-3 bg-muted rounded w-full" />
        <div className="h-3 bg-muted rounded w-2/3" />
      </div>
    </div>
  );
}

export function DailyTipCard() {
  const { t } = useTranslation();
  const { data: tip, isLoading } = useDailyTip();

  return (
    <GlassCard>
      <h3 className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
        {t("home.dailyTip.title", { defaultValue: "Daily Health Tip" })}
      </h3>

      {isLoading ? (
        <TipSkeleton />
      ) : tip ? (
        <div className="flex gap-4">
          <GradientIconCircle size={48}>
            <Lightbulb size={22} />
          </GradientIconCircle>

          <div className="flex flex-col gap-1 min-w-0">
            <p className="text-sm font-semibold text-text-primary font-heading truncate">
              {tip.title}
            </p>
            <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">
              {tip.content}
            </p>
          </div>
        </div>
      ) : (
        <p className="text-sm text-text-secondary">
          {t("home.dailyTip.empty", {
            defaultValue: "No tip available today. Check back later!",
          })}
        </p>
      )}
    </GlassCard>
  );
}

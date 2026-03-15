import { useTranslation } from "react-i18next";
import { Camera, Brain, ClipboardCheck } from "lucide-react";

import { Card } from "@/shared/ui";

export function HowItWorks() {
  const { t } = useTranslation();

  const steps = [
    {
      icon: <Camera size={22} />,
      title: t("aiScan.stepCapture", { defaultValue: "Capture" }),
      description: t("aiScan.stepCaptureDesc", {
        defaultValue: "Take a clear photo of your teeth",
      }),
    },
    {
      icon: <Brain size={22} />,
      title: t("aiScan.stepAnalysis", { defaultValue: "AI Analysis" }),
      description: t("aiScan.stepAnalysisDesc", {
        defaultValue: "Our AI analyzes your dental health",
      }),
    },
    {
      icon: <ClipboardCheck size={22} />,
      title: t("aiScan.stepResults", { defaultValue: "Results" }),
      description: t("aiScan.stepResultsDesc", {
        defaultValue: "Get instant insights and recommendations",
      }),
    },
  ];

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wider px-1">
        {t("aiScan.howItWorks", { defaultValue: "How It Works" })}
      </h2>
      <div className="flex flex-col gap-3">
        {steps.map((step, index) => (
          <Card key={index} padding="p-4" className="flex items-center gap-4">
            <div className="flex items-center justify-center w-11 h-11 rounded-full bg-primary-50 text-primary shrink-0">
              {step.icon}
            </div>
            <div className="flex flex-col gap-0.5 flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary text-white text-xs font-bold shrink-0">
                  {index + 1}
                </span>
                <p className="text-sm font-semibold text-text-primary font-heading">
                  {step.title}
                </p>
              </div>
              <p className="text-xs text-text-secondary ps-7">
                {step.description}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

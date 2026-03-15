import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { Bot, ArrowRight } from "lucide-react";

export function ChatbotCard() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => navigate("/chatbot")}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          navigate("/chatbot");
        }
      }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent to-accent/80 p-5 text-white cursor-pointer transition-shadow duration-300 hover:shadow-hover"
    >
      <div className="absolute -top-4 -right-4 h-20 w-20 rounded-full bg-white/10" />

      <div className="relative flex items-center gap-4">
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white/20 shrink-0">
          <Bot size={24} />
        </div>

        <div className="flex flex-col gap-0.5 flex-1 min-w-0">
          <p className="text-sm font-bold font-heading">
            {t("home.chatbot.title", {
              defaultValue: "Ask our AI Assistant",
            })}
          </p>
          <p className="text-xs text-white/75">
            {t("home.chatbot.subtitle", {
              defaultValue: "Get instant answers to your dental questions",
            })}
          </p>
        </div>

        <ArrowRight size={20} className="shrink-0 text-white/80" />
      </div>
    </div>
  );
}

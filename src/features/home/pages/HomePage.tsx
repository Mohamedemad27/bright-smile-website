import { useEffect } from "react";

import { useAuthStore } from "@/stores/auth-store";
import { useFavoritesStore } from "@/stores/favorites-store";
import { HomeHeader } from "@/features/home/components/HomeHeader";
import { HeroCard } from "@/features/home/components/HeroCard";
import { DailyTipCard } from "@/features/home/components/DailyTipCard";
import { ChatbotCard } from "@/features/home/components/ChatbotCard";
import { UpcomingAppointment } from "@/features/home/components/UpcomingAppointment";
import { TopDoctors } from "@/features/home/components/TopDoctors";

export default function HomePage() {
  const status = useAuthStore((s) => s.status);
  const fetchIds = useFavoritesStore((s) => s.fetchIds);
  const favStatus = useFavoritesStore((s) => s.status);

  useEffect(() => {
    if (status === "authenticated" && favStatus === "idle") {
      void fetchIds();
    }
  }, [status, favStatus, fetchIds]);

  return (
    <div className="flex flex-col gap-6 pb-8">
      <HomeHeader />

      {/* Responsive grid: single column on mobile, two columns on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left column */}
        <div className="flex flex-col gap-6">
          <HeroCard />
          <UpcomingAppointment />
          <DailyTipCard />
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-6">
          <ChatbotCard />
          <TopDoctors />
        </div>
      </div>
    </div>
  );
}

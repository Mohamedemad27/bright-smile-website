import { Outlet } from "react-router";
import { Sidebar } from "@/shared/layouts/Sidebar";
import { BottomNav } from "@/shared/layouts/BottomNav";

export function MainLayout() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main content area */}
      <main className="flex-1 min-w-0 pb-20 lg:pb-0">
        <Outlet />
      </main>

      {/* Mobile bottom navigation */}
      <BottomNav />
    </div>
  );
}

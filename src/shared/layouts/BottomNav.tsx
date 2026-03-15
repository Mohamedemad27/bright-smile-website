import { NavLink, useLocation } from "react-router";
import { Home, ScanLine, LayoutGrid, User } from "lucide-react";

const tabs = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/ai-scan", label: "AI Scan", icon: ScanLine },
  { to: "/services", label: "Services", icon: LayoutGrid },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function BottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 border-t border-border-default bg-surface/80 backdrop-blur-xl shadow-glass lg:hidden">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {tabs.map(({ to, label, icon: Icon }) => {
          const isActive = location.pathname === to;
          return (
            <NavLink
              key={to}
              to={to}
              className="flex flex-col items-center gap-0.5 py-1 px-3 min-w-[64px]"
            >
              <div
                className={[
                  "flex items-center justify-center w-10 h-7 rounded-full transition-colors",
                  isActive ? "bg-primary-100" : "",
                ].join(" ")}
              >
                <Icon
                  size={20}
                  className={
                    isActive ? "text-primary" : "text-text-secondary"
                  }
                />
              </div>
              <span
                className={[
                  "text-[10px] font-medium leading-tight",
                  isActive ? "text-primary" : "text-text-secondary",
                ].join(" ")}
              >
                {label}
              </span>
            </NavLink>
          );
        })}
      </div>

      {/* Safe area spacer for notch devices */}
      <div className="h-[env(safe-area-inset-bottom)]" />
    </nav>
  );
}

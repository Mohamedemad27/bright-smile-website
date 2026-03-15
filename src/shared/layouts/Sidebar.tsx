import { useState } from "react";
import { NavLink, useLocation } from "react-router";
import {
  Home,
  ScanLine,
  LayoutGrid,
  User,
  PanelLeftClose,
  PanelLeft,
  LogOut,
} from "lucide-react";
import { SmilixLogo } from "@/shared/components/SmilixLogo";
import { useAuthStore } from "@/stores/auth-store";

const navItems = [
  { to: "/home", label: "Home", icon: Home },
  { to: "/ai-scan", label: "AI Scan", icon: ScanLine },
  { to: "/services", label: "Services", icon: LayoutGrid },
  { to: "/profile", label: "Profile", icon: User },
] as const;

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const initials = user
    ? `${user.first_name.charAt(0)}${user.last_name.charAt(0)}`.toUpperCase()
    : "?";

  return (
    <aside
      className={[
        "sticky top-0 h-screen flex flex-col border-r border-border-default bg-surface",
        "transition-[width] duration-300 ease-in-out",
        collapsed ? "w-[72px]" : "w-60",
      ].join(" ")}
    >
      {/* Logo area */}
      <div className="flex items-center justify-between px-4 h-16 shrink-0">
        {!collapsed && <SmilixLogo size="sm" />}
        <button
          onClick={() => setCollapsed((prev) => !prev)}
          className="p-1.5 rounded-lg hover:bg-muted text-text-secondary transition-colors"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <PanelLeft size={20} /> : <PanelLeftClose size={20} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-1 px-3 py-4">
        {navItems.map(({ to, label, icon: Icon }) => {
          const isActive = location.pathname === to;
          return (
            <NavLink
              key={to}
              to={to}
              className={[
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-white shadow-button"
                  : "text-text-secondary hover:bg-muted hover:text-text-primary",
              ].join(" ")}
            >
              <Icon size={20} className="shrink-0" />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* User section */}
      <div className="border-t border-border-default px-3 py-4 shrink-0">
        <div className="flex items-center gap-3">
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={user.full_name}
              className="w-9 h-9 rounded-full object-cover shrink-0"
            />
          ) : (
            <div className="w-9 h-9 rounded-full bg-primary-100 text-primary flex items-center justify-center text-xs font-semibold shrink-0">
              {initials}
            </div>
          )}
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">
                {user?.full_name ?? "User"}
              </p>
              <p className="text-xs text-text-secondary truncate">
                {user?.email ?? ""}
              </p>
            </div>
          )}
          {!collapsed && (
            <button
              onClick={() => void logout()}
              className="p-1.5 rounded-lg hover:bg-danger/10 text-text-secondary hover:text-danger transition-colors"
              aria-label="Logout"
            >
              <LogOut size={18} />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}

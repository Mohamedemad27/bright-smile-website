import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import { Menu, X, Moon, Sun, Globe } from "lucide-react";
import { SmilixLogo } from "@/shared/components/SmilixLogo";
import { Button } from "@/shared/ui";
import { useSettingsStore } from "@/stores/settings-store";

const NAV_LINKS = [
  { key: "features", href: "#features" },
  { key: "howItWorks", href: "#how-it-works" },
  { key: "doctors", href: "#doctors" },
  { key: "testimonials", href: "#testimonials" },
] as const;

export function LandingNavbar() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { darkMode, toggleDarkMode, locale, setLocale } = useSettingsStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollTo(href: string) {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <nav
      className={[
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-surface/80 backdrop-blur-xl border-b border-border-default shadow-xs"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="cursor-pointer">
            <SmilixLogo size="md" />
          </button>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map(({ key, href }) => (
              <button
                key={key}
                onClick={() => scrollTo(href)}
                className="text-sm font-medium text-text-secondary hover:text-primary transition-colors cursor-pointer"
              >
                {t(`landing.nav.${key}`)}
              </button>
            ))}
          </div>

          {/* Desktop right side */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => setLocale(locale === "en" ? "ar" : "en")}
              className="p-2 rounded-lg text-text-secondary hover:bg-muted transition-colors cursor-pointer"
              aria-label="Toggle language"
            >
              <Globe size={18} />
            </button>
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-text-secondary hover:bg-muted transition-colors cursor-pointer"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Button variant="ghost" size="sm" onClick={() => navigate("/login")}>
              {t("landing.nav.login")}
            </Button>
            <Button size="sm" onClick={() => navigate("/register")}>
              {t("landing.nav.signUp")}
            </Button>
          </div>

          {/* Mobile hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-text-secondary hover:bg-muted transition-colors cursor-pointer"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-text-secondary hover:bg-muted transition-colors cursor-pointer"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-surface border-b border-border-default shadow-card">
          <div className="px-4 py-4 flex flex-col gap-2">
            {NAV_LINKS.map(({ key, href }) => (
              <button
                key={key}
                onClick={() => scrollTo(href)}
                className="text-left px-3 py-2.5 rounded-lg text-sm font-medium text-text-secondary hover:bg-muted transition-colors cursor-pointer"
              >
                {t(`landing.nav.${key}`)}
              </button>
            ))}
            <hr className="border-border-default my-2" />
            <button
              onClick={() => setLocale(locale === "en" ? "ar" : "en")}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-text-secondary hover:bg-muted transition-colors cursor-pointer"
            >
              <Globe size={16} />
              {locale === "en" ? "العربية" : "English"}
            </button>
            <div className="flex gap-2 mt-2">
              <Button variant="secondary" size="sm" fullWidth onClick={() => { setMobileOpen(false); navigate("/login"); }}>
                {t("landing.nav.login")}
              </Button>
              <Button size="sm" fullWidth onClick={() => { setMobileOpen(false); navigate("/register"); }}>
                {t("landing.nav.signUp")}
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

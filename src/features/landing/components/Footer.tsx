import { useTranslation } from "react-i18next";
import { SmilixLogo } from "@/shared/components/SmilixLogo";

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  const quickLinks = [
    { key: "features", href: "#features" },
    { key: "doctors", href: "#doctors" },
    { key: "howItWorks", href: "#how-it-works" },
    { key: "testimonials", href: "#testimonials" },
  ];

  const legalLinks = [
    { key: "privacy", href: "#" },
    { key: "terms", href: "#" },
  ];

  function scrollTo(href: string) {
    if (href === "#") return;
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <footer className="bg-surface border-t border-border-default">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <SmilixLogo size="md" />
            <p className="text-sm text-text-secondary mt-4 leading-relaxed max-w-xs">
              {t("landing.footer.about")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold font-heading text-text-primary mb-4">
              {t("landing.footer.quickLinksTitle")}
            </h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map(({ key, href }) => (
                <li key={key}>
                  <button
                    onClick={() => scrollTo(href)}
                    className="text-sm text-text-secondary hover:text-primary transition-colors cursor-pointer"
                  >
                    {t(`landing.footer.${key}`)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold font-heading text-text-primary mb-4">
              {t("landing.footer.legalTitle")}
            </h4>
            <ul className="flex flex-col gap-2.5">
              {legalLinks.map(({ key, href }) => (
                <li key={key}>
                  <button
                    onClick={() => scrollTo(href)}
                    className="text-sm text-text-secondary hover:text-primary transition-colors cursor-pointer"
                  >
                    {t(`landing.footer.${key}`)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold font-heading text-text-primary mb-4">
              {t("landing.footer.contactTitle")}
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm text-text-secondary">
              <li>support@smilix.com</li>
              <li>+20 123 456 7890</li>
              <li>Cairo, Egypt</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-border-default flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-secondary">
            &copy; {year} Smilix. {t("landing.footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}

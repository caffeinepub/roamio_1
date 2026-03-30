import { Globe, Heart } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-accent" />
            <span className="font-display font-bold text-lg text-secondary">
              Roamio
            </span>
            <span className="text-muted-foreground text-sm">
              {t("footerTagline")}
            </span>
          </div>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            © {year}. {t("builtWith")}{" "}
            <Heart className="h-3.5 w-3.5 text-accent fill-accent" />{" "}
            {t("using")}{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary font-medium hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

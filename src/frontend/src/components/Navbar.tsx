import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Globe, Menu, X } from "lucide-react";
import { useState } from "react";
import {
  LANGUAGE_NAMES,
  type SupportedLanguage,
  useLanguage,
} from "../context/LanguageContext";

type Page =
  | "home"
  | "hotels"
  | "cities"
  | "guides"
  | "transport"
  | "bookings"
  | "notifications"
  | "reviews";

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t, language, setLanguage, languageName } = useLanguage();

  const navItems: { id: Page; labelKey: string; emoji: string }[] = [
    { id: "home", labelKey: "home", emoji: "🏠" },
    { id: "hotels", labelKey: "hotels", emoji: "🏨" },
    { id: "cities", labelKey: "cities", emoji: "🏙️" },
    { id: "guides", labelKey: "guides", emoji: "🧭" },
    { id: "transport", labelKey: "transport", emoji: "✈️" },
    { id: "bookings", labelKey: "bookings", emoji: "📋" },
    { id: "notifications", labelKey: "alerts", emoji: "🔔" },
    { id: "reviews", labelKey: "reviews", emoji: "⭐" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-border shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="flex items-center gap-2 group"
            data-ocid="nav.home_link"
          >
            <img
              src="/assets/uploads/screenshot_2026-03-27_094727-019d2d83-5d58-748a-9659-22c2ffb7af31-1.png"
              alt="Roamio"
              className="h-9 w-auto object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
            <span className="font-display font-bold text-xl text-secondary hidden sm:block">
              Roamio
            </span>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => onNavigate(item.id)}
                data-ocid={`nav.${item.id}_link`}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  currentPage === item.id
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <span className="mr-1">{item.emoji}</span>
                {t(item.labelKey)}
              </button>
            ))}
          </div>

          {/* Language Selector + Mobile toggle */}
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5 text-xs h-8"
                  data-ocid="nav.language_selector"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{languageName}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-44">
                {(Object.keys(LANGUAGE_NAMES) as SupportedLanguage[]).map(
                  (lang) => (
                    <DropdownMenuItem
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={
                        language === lang ? "bg-primary/10 font-medium" : ""
                      }
                    >
                      {LANGUAGE_NAMES[lang]}
                    </DropdownMenuItem>
                  ),
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-ocid="nav.mobile_toggle"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-card border-t border-border px-4 pb-4 pt-2">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                type="button"
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileOpen(false);
                }}
                data-ocid={`nav.mobile_${item.id}_link`}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                  currentPage === item.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                <span>{item.emoji}</span>
                {t(item.labelKey)}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export type { Page };

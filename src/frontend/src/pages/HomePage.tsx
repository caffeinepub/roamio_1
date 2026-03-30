import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowRight, Loader2, MapPin, Search, Star } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Page } from "../components/Navbar";
import { useLanguage } from "../context/LanguageContext";
import { WORLD_CITIES } from "../data/worldCities";
import { useAllHotels, useCities } from "../hooks/useQueries";

const SEASON_TABS = [
  { key: "summer", emoji: "☀️" },
  { key: "winter", emoji: "❄️" },
  { key: "spring", emoji: "🌸" },
  { key: "autumn", emoji: "🍂" },
  { key: "year-round", emoji: "🌍" },
];

const SEASONAL_DESTINATIONS: Record<
  string,
  { name: string; country: string; flag: string; reason: string }[]
> = {
  summer: [
    {
      name: "Norway",
      country: "Norway",
      flag: "🇳🇴",
      reason: "Midnight sun & dramatic fjords",
    },
    {
      name: "Scotland",
      country: "United Kingdom",
      flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
      reason: "Highland castles & whisky trails",
    },
    {
      name: "Iceland",
      country: "Iceland",
      flag: "🇮🇸",
      reason: "Puffins, geysers & midnight sun",
    },
    {
      name: "Hokkaido",
      country: "Japan",
      flag: "🇯🇵",
      reason: "Lavender fields & cool escape",
    },
    {
      name: "Banff",
      country: "Canada",
      flag: "🇨🇦",
      reason: "Turquoise lakes & Rocky Mountains",
    },
    {
      name: "New Zealand",
      country: "New Zealand",
      flag: "🇳🇿",
      reason: "Fjords, maori culture & adventure",
    },
    {
      name: "Croatia",
      country: "Croatia",
      flag: "🇭🇷",
      reason: "Adriatic beaches & ancient cities",
    },
    {
      name: "Greece",
      country: "Greece",
      flag: "🇬🇷",
      reason: "Santorini sunsets & island hopping",
    },
  ],
  winter: [
    {
      name: "Dubai",
      country: "UAE",
      flag: "🇦🇪",
      reason: "Desert sun, luxury & perfect weather",
    },
    {
      name: "Thailand",
      country: "Thailand",
      flag: "🇹🇭",
      reason: "Warm beaches & vibrant street food",
    },
    {
      name: "Maldives",
      country: "Maldives",
      flag: "🇲🇻",
      reason: "Overwater bungalows & crystal reefs",
    },
    {
      name: "Morocco",
      country: "Morocco",
      flag: "🇲🇦",
      reason: "Sahara dunes & colourful souks",
    },
    {
      name: "Cape Town",
      country: "South Africa",
      flag: "🇿🇦",
      reason: "Table Mountain & stunning coastline",
    },
    {
      name: "Sri Lanka",
      country: "Sri Lanka",
      flag: "🇱🇰",
      reason: "Temples, safaris & spice gardens",
    },
    {
      name: "Bali",
      country: "Indonesia",
      flag: "🇮🇩",
      reason: "Rice terraces, temples & surf",
    },
    {
      name: "Egypt",
      country: "Egypt",
      flag: "🇪🇬",
      reason: "Pyramids & Valley of the Kings",
    },
  ],
  spring: [
    {
      name: "Kyoto",
      country: "Japan",
      flag: "🇯🇵",
      reason: "Cherry blossoms & ancient temples",
    },
    {
      name: "Netherlands",
      country: "Netherlands",
      flag: "🇳🇱",
      reason: "Tulip fields in full bloom",
    },
    {
      name: "Paris",
      country: "France",
      flag: "🇫🇷",
      reason: "City of love in full spring bloom",
    },
    {
      name: "Lisbon",
      country: "Portugal",
      flag: "🇵🇹",
      reason: "Mild weather & pastel architecture",
    },
    {
      name: "Athens",
      country: "Greece",
      flag: "🇬🇷",
      reason: "Ancient wonders in perfect weather",
    },
    {
      name: "Bhutan",
      country: "Bhutan",
      flag: "🇧🇹",
      reason: "Blooming rhododendrons & monasteries",
    },
    {
      name: "Seville",
      country: "Spain",
      flag: "🇪🇸",
      reason: "Flamenco & orange blossom scent",
    },
    {
      name: "Istanbul",
      country: "Turkey",
      flag: "🇹🇷",
      reason: "Tulip festival & mild city walks",
    },
  ],
  autumn: [
    {
      name: "New England",
      country: "USA",
      flag: "🇺🇸",
      reason: "Fiery red & orange foliage",
    },
    {
      name: "Kyoto",
      country: "Japan",
      flag: "🇯🇵",
      reason: "Maple leaves at ancient shrines",
    },
    {
      name: "Cappadocia",
      country: "Turkey",
      flag: "🇹🇷",
      reason: "Hot air balloons over fairy chimneys",
    },
    {
      name: "Bordeaux",
      country: "France",
      flag: "🇫🇷",
      reason: "Wine harvest among golden vineyards",
    },
    {
      name: "Patagonia",
      country: "Chile",
      flag: "🇨🇱",
      reason: "End-of-world trekking & glaciers",
    },
    {
      name: "Seoul",
      country: "South Korea",
      flag: "🇰🇷",
      reason: "Temple forests ablaze with colour",
    },
    {
      name: "Tuscany",
      country: "Italy",
      flag: "🇮🇹",
      reason: "Harvest season pasta & chianti",
    },
    {
      name: "Bavaria",
      country: "Germany",
      flag: "🇩🇪",
      reason: "Oktoberfest & fairy-tale castles",
    },
  ],
  "year-round": [
    {
      name: "Singapore",
      country: "Singapore",
      flag: "🇸🇬",
      reason: "Food paradise, always warm & vibrant",
    },
    {
      name: "Dubai",
      country: "UAE",
      flag: "🇦🇪",
      reason: "World-class experiences year-round",
    },
    {
      name: "Bali",
      country: "Indonesia",
      flag: "🇮🇩",
      reason: "Tropical paradise any time of year",
    },
    {
      name: "Colombia",
      country: "Colombia",
      flag: "🇨🇴",
      reason: "Eternal spring in the Andes",
    },
    {
      name: "Peru",
      country: "Peru",
      flag: "🇵🇪",
      reason: "Machu Picchu & Amazon adventures",
    },
    {
      name: "South Africa",
      country: "South Africa",
      flag: "🇿🇦",
      reason: "Safari, wine & coastal drama",
    },
  ],
};

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { t } = useLanguage();
  const [search, setSearch] = useState("");
  const [activeSeason, setActiveSeason] = useState<string | null>(null);
  const { data: hotels, isLoading: hotelsLoading } = useAllHotels();
  const { data: cities, isLoading: citiesLoading } = useCities();

  const featuredHotels = hotels?.slice(0, 3) ?? [];
  const featuredCities = cities?.slice(0, 4) ?? [];

  const seasonalCities = activeSeason
    ? (SEASONAL_DESTINATIONS[activeSeason] ?? [])
    : [];

  const handleSearch = () => {
    const q = search.toLowerCase();
    if (q.includes("summer")) setActiveSeason("summer");
    else if (q.includes("winter")) setActiveSeason("winter");
    else if (q.includes("spring")) setActiveSeason("spring");
    else if (q.includes("autumn") || q.includes("fall"))
      setActiveSeason("autumn");
    else onNavigate("cities");
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/80 to-accent py-20 px-4">
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: decorative
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: `${((i * 37 + 10) % 60) + 10}px`,
                height: `${((i * 37 + 10) % 60) + 10}px`,
                top: `${(i * 13) % 100}%`,
                left: `${(i * 17) % 100}%`,
                opacity: 0.15,
              }}
            />
          ))}
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <img
              src="/assets/uploads/screenshot_2026-03-27_094727-019d2d83-5d58-748a-9659-22c2ffb7af31-1.png"
              alt="Roamio"
              className="h-20 w-auto mx-auto mb-4 object-contain drop-shadow-lg"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
            <h1 className="font-display font-extrabold text-5xl md:text-7xl text-foreground mb-3 drop-shadow">
              Roamio
            </h1>
            <p className="text-xl md:text-2xl font-medium text-foreground/80 mb-8">
              {t("heroTitle")}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex gap-2 max-w-xl mx-auto"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={t("searchPlaceholder")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="pl-9 bg-card/90 border-white/30 text-foreground placeholder:text-muted-foreground h-12 rounded-xl"
                data-ocid="home.search_input"
              />
            </div>
            <Button
              className="h-12 px-6 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold"
              onClick={handleSearch}
              data-ocid="home.search_button"
            >
              {t("explore")}
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-2 mt-6"
          >
            {[t("hotels"), t("localGuides"), t("cities"), t("transport")].map(
              (tag) => (
                <Badge
                  key={tag}
                  className="bg-foreground/10 text-foreground border-foreground/20 hover:bg-foreground/20 cursor-pointer px-3 py-1"
                >
                  {tag}
                </Badge>
              ),
            )}
          </motion.div>
        </div>
      </section>

      {/* Quick Nav */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="font-display font-bold text-2xl text-foreground mb-6"
        >
          {t("discoverTitle")}
        </motion.h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              label: t("hotels"),
              emoji: "🏨",
              page: "hotels" as Page,
              color: "bg-primary/20 hover:bg-primary/30",
            },
            {
              label: t("guides"),
              emoji: "🧭",
              page: "guides" as Page,
              color: "bg-accent/20 hover:bg-accent/30",
            },
            {
              label: t("cities"),
              emoji: "🏙️",
              page: "cities" as Page,
              color: "bg-secondary/20 hover:bg-secondary/30",
            },
            {
              label: t("transport"),
              emoji: "✈️",
              page: "transport" as Page,
              color: "bg-primary/15 hover:bg-primary/25",
            },
          ].map((item, i) => (
            <motion.div
              key={item.page}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.07 }}
            >
              <button
                type="button"
                onClick={() => onNavigate(item.page)}
                data-ocid={`home.${item.page}_button`}
                className={`w-full flex flex-col items-center gap-2 p-6 rounded-2xl border border-border transition-all ${item.color} group`}
              >
                <span className="text-4xl group-hover:scale-110 transition-transform">
                  {item.emoji}
                </span>
                <span className="font-semibold text-sm text-foreground">
                  {item.label}
                </span>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-accent transition-colors" />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Seasonal Recommendations */}
      <section className="bg-muted/50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display font-bold text-2xl text-foreground mb-2">
            {t("whereToGo")}
          </h2>
          <p className="text-muted-foreground mb-6">{t("seasonTitle")}</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {SEASON_TABS.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() =>
                  setActiveSeason(activeSeason === s.key ? null : s.key)
                }
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                  activeSeason === s.key
                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                    : "bg-card border-border hover:border-primary hover:bg-primary/10"
                }`}
              >
                <span>{s.emoji}</span>
                {t(s.key === "year-round" ? "yearRound" : s.key)}
              </button>
            ))}
          </div>

          {activeSeason && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {seasonalCities.map((dest, i) => (
                <motion.button
                  key={dest.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => onNavigate("cities")}
                  data-ocid={`home.seasonal.item.${i + 1}`}
                  className="text-left p-4 bg-card rounded-2xl border border-border hover:border-primary hover:shadow-md transition-all"
                >
                  <span className="text-3xl block mb-2">{dest.flag}</span>
                  <h3 className="font-semibold text-sm">{dest.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {dest.country}
                  </p>
                  <p className="text-xs text-primary mt-1 font-medium">
                    {dest.reason}
                  </p>
                  <Badge className="mt-2 text-xs bg-primary/10 text-primary border-0">
                    {t("explore")}
                  </Badge>
                </motion.button>
              ))}
            </div>
          )}

          {!activeSeason && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {WORLD_CITIES.slice(0, 6).map((dest, i) => (
                <motion.button
                  key={dest.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => onNavigate("cities")}
                  data-ocid={`home.destination.item.${i + 1}`}
                  className="flex flex-col items-center gap-2 p-4 bg-card rounded-2xl border border-border hover:border-primary hover:shadow-card transition-all group"
                >
                  <span className="text-3xl">{dest.emoji}</span>
                  <span className="font-semibold text-sm">{dest.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {dest.country}
                  </span>
                  <Badge className="text-xs bg-primary/20 text-foreground border-none">
                    {dest.continent}
                  </Badge>
                </motion.button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Top Hotels */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-bold text-2xl text-foreground">
            🏨 {t("hotels")}
          </h2>
          <Button
            variant="ghost"
            onClick={() => onNavigate("hotels")}
            data-ocid="home.hotels_link"
            className="text-secondary font-semibold"
          >
            {t("viewAllCities")} <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
        {hotelsLoading ? (
          <div
            className="flex justify-center py-12"
            data-ocid="home.hotels_loading_state"
          >
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredHotels.map((hotel, i) => (
              <motion.div
                key={hotel.id.toString()}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                data-ocid={`home.hotel.item.${i + 1}`}
              >
                <Card className="overflow-hidden hover:shadow-card transition-shadow border-border">
                  <div className="h-40 bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center">
                    <span className="text-5xl">🏨</span>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-display font-bold text-base mb-1">
                      {hotel.name}
                    </h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mb-2">
                      <MapPin className="h-3 w-3" />
                      {hotel.city}, {hotel.country}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-secondary">
                        ${hotel.pricePerNight.toString()}/night
                      </span>
                      <span className="flex items-center gap-1 text-xs">
                        <Star className="h-3 w-3 fill-primary text-primary" />
                        {hotel.rating}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Cities */}
      <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-bold text-2xl text-foreground">
              🌆 {t("cities")}
            </h2>
            <Button
              variant="ghost"
              onClick={() => onNavigate("cities")}
              data-ocid="home.cities_link"
              className="text-secondary font-semibold"
            >
              {t("viewAllCities")} <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          {citiesLoading ? (
            <div
              className="flex justify-center py-12"
              data-ocid="home.cities_loading_state"
            >
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {featuredCities.map((city, i) => (
                <motion.button
                  key={city.id.toString()}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => onNavigate("cities")}
                  data-ocid={`home.city.item.${i + 1}`}
                  className="text-left p-5 bg-card rounded-2xl border border-border hover:border-secondary hover:shadow-card transition-all"
                >
                  <p className="font-display font-bold text-base mb-1">
                    {city.name}
                  </p>
                  <p className="text-xs text-muted-foreground mb-2">
                    {city.country}
                  </p>
                  <p className="text-xs text-foreground/70 line-clamp-2">
                    {city.description}
                  </p>
                  <Badge className="mt-2 bg-secondary/20 text-secondary border-none text-xs">
                    Best: {city.bestTime}
                  </Badge>
                </motion.button>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Award,
  Languages,
  Loader2,
  MapPin,
  Phone,
  Search,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useLanguage } from "../context/LanguageContext";
import { useUser } from "../context/UserContext";
import { COUNTRIES } from "../data/countriesData";
import type { GeneratedGuide } from "../data/guideGenerator";
import { generateGuidesForCity } from "../data/guideGenerator";
import { useCreateBooking } from "../hooks/useQueries";
import { saveBookingId } from "../utils/bookingStorage";

const FEATURED_DESTINATIONS = [
  { city: "Paris", country: "France", continent: "western-europe", flag: "🇫🇷" },
  { city: "Tokyo", country: "Japan", continent: "east-asia", flag: "🇯🇵" },
  { city: "Cairo", country: "Egypt", continent: "north-africa", flag: "🇪🇬" },
  { city: "Mumbai", country: "India", continent: "south-asia", flag: "🇮🇳" },
  { city: "Rome", country: "Italy", continent: "southern-europe", flag: "🇮🇹" },
  { city: "Nairobi", country: "Kenya", continent: "east-africa", flag: "🇰🇪" },
  {
    city: "Bangkok",
    country: "Thailand",
    continent: "southeast-asia",
    flag: "🇹🇭",
  },
  {
    city: "Buenos Aires",
    country: "Argentina",
    continent: "latin-america",
    flag: "🇦🇷",
  },
];

function resolveDestination(query: string): {
  country: string;
  continent: string;
} {
  const q = query.toLowerCase();
  const country = COUNTRIES.find(
    (c) =>
      c.name.toLowerCase() === q ||
      c.topCities.some((city) => city.toLowerCase() === q) ||
      c.states.some((s) => s.cities.some((city) => city.toLowerCase() === q)),
  );
  if (country) {
    const regionMap: Record<string, string> = {
      Europe: "western-europe",
      Asia: "east-asia",
      Africa: "east-africa",
      Americas: "latin-america",
      Oceania: "oceania",
    };
    return {
      country: country.name,
      continent: regionMap[country.continent] ?? "western-europe",
    };
  }
  const featured = FEATURED_DESTINATIONS.find(
    (f) => f.city.toLowerCase() === q || f.country.toLowerCase() === q,
  );
  if (featured)
    return { country: featured.country, continent: featured.continent };
  return { country: "International", continent: "western-europe" };
}

function StarDisplay({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`h-3.5 w-3.5 ${
            s <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "text-muted-foreground"
          }`}
        />
      ))}
      <span className="text-sm font-medium ml-1">{rating.toFixed(1)}</span>
    </div>
  );
}

export function GuidesPage() {
  const { t } = useLanguage();
  const { userId } = useUser();
  const createBooking = useCreateBooking();

  const [searchInput, setSearchInput] = useState("");
  const [searchedCity, setSearchedCity] = useState("");
  const [guides, setGuides] = useState<GeneratedGuide[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const [bookingGuide, setBookingGuide] = useState<GeneratedGuide | null>(null);
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const handleSearch = (
    cityQuery: string,
    countryOverride?: string,
    continentOverride?: string,
  ) => {
    const city = cityQuery.trim();
    if (!city) return;
    const { country, continent } =
      countryOverride && continentOverride
        ? { country: countryOverride, continent: continentOverride }
        : resolveDestination(city);
    setSearchedCity(city);
    setGuides(generateGuidesForCity(city, country, continent));
    setHasSearched(true);
    setSearchInput(city);
  };

  const handleBook = async () => {
    if (!bookingGuide || !dateFrom || !dateTo) {
      toast.error(`${t("startDate")} & ${t("endDate")}`);
      return;
    }
    try {
      const id = await createBooking.mutateAsync({
        id: 0n,
        bookingType: "guide",
        userId,
        dateFrom,
        dateTo,
        status: "pending",
      });
      saveBookingId(userId, id);
      toast.success(`${bookingGuide.name} — ${t("confirmed")}!`);
      setBookingGuide(null);
      setDateFrom("");
      setDateTo("");
    } catch {
      toast.error("Booking failed. Please try again.");
    }
  };

  const totalDays =
    dateFrom && dateTo
      ? Math.max(
          0,
          Math.round(
            (new Date(dateTo).getTime() - new Date(dateFrom).getTime()) /
              86400000,
          ),
        )
      : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-display font-extrabold text-3xl md:text-4xl text-foreground mb-2">
            🧭 {t("guidesTitle")}
          </h1>
          <p className="text-muted-foreground">{t("guidesSubtitle")}</p>
        </div>

        {/* Search Bar */}
        <div className="bg-gradient-to-r from-amber-50 to-yellow-100 rounded-2xl border border-amber-200 p-5 mb-8">
          <div className="flex gap-3 flex-col sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder={t("searchGuides")}
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && handleSearch(searchInput)
                }
                className="pl-10 h-12 text-base bg-white"
                data-ocid="guides.search_input"
              />
            </div>
            <Button
              onClick={() => handleSearch(searchInput)}
              className="h-12 px-6 bg-primary text-primary-foreground font-semibold text-base hover:bg-primary/90"
              data-ocid="guides.search_button"
            >
              {t("findGuides")}
            </Button>
            {hasSearched && (
              <Button
                variant="outline"
                className="h-12 px-4"
                onClick={() => {
                  setHasSearched(false);
                  setSearchInput("");
                  setGuides([]);
                }}
                data-ocid="guides.clear_button"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Featured Destinations Chips */}
        {!hasSearched && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-10"
          >
            <h2 className="font-display font-bold text-lg mb-4">
              🌟 {t("popularDestinations")}
            </h2>
            <div className="flex flex-wrap gap-2 mb-8">
              {FEATURED_DESTINATIONS.map((fd) => (
                <Button
                  key={fd.city}
                  variant="outline"
                  className="rounded-full border-amber-300 hover:bg-amber-50 hover:border-amber-400"
                  onClick={() =>
                    handleSearch(fd.city, fd.country, fd.continent)
                  }
                  data-ocid="guides.featured_dest.button"
                >
                  <span className="mr-1">{fd.flag}</span> {fd.city}
                </Button>
              ))}
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-yellow-100 rounded-2xl border border-amber-200 p-8 text-center">
              <span className="text-6xl">🧭</span>
              <p className="mt-4 font-display font-bold text-xl">
                {t("discoverExperts")}
              </p>
              <p className="text-muted-foreground mt-2 text-sm max-w-md mx-auto">
                {t("allGovLicensed")}
              </p>
            </div>
          </motion.div>
        )}

        {/* Results */}
        <AnimatePresence mode="wait">
          {hasSearched && (
            <motion.div
              key={searchedCity}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="font-display font-bold text-2xl">
                    {t("guidesIn")}{" "}
                    <span className="text-primary">{searchedCity}</span>
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    {guides.length} {t("guidesAvailable")}
                  </p>
                </div>
                <Badge className="bg-green-100 text-green-700 border border-green-200">
                  <Award className="h-3.5 w-3.5 mr-1" />{" "}
                  {t("governmentLicensed")}
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {guides.map((guide, i) => (
                  <motion.div
                    key={`${guide.name}-${i}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    data-ocid={`guides.guide.item.${i + 1}`}
                  >
                    <Card className="border-border hover:shadow-lg transition-all h-full flex flex-col overflow-hidden group">
                      <div className="bg-gradient-to-br from-amber-100 to-yellow-200 p-5 flex items-start gap-4">
                        <div className="w-16 h-16 rounded-full bg-amber-500 text-white flex items-center justify-center text-xl font-bold flex-shrink-0 ring-2 ring-white">
                          {guide.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-display font-bold text-base truncate">
                            {guide.name}
                          </div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground mt-0.5">
                            <MapPin className="h-3 w-3" />
                            {searchedCity}
                          </div>
                          <StarDisplay rating={guide.rating} />
                          <Badge className="mt-1 bg-green-600 text-white text-xs">
                            <Award className="h-2.5 w-2.5 mr-1" />{" "}
                            {t("governmentLicensed")}
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="flex-1 flex flex-col p-4 pt-3">
                        <p className="text-xs text-foreground/70 mb-3 line-clamp-3">
                          {guide.bio}
                        </p>

                        <div className="space-y-2 mb-4">
                          <div className="flex items-start gap-2">
                            <Languages className="h-3.5 w-3.5 mt-0.5 text-amber-500 flex-shrink-0" />
                            <div className="flex flex-wrap gap-1">
                              {guide.languages.map((l) => (
                                <Badge
                                  key={l}
                                  variant="outline"
                                  className="text-xs border-amber-200"
                                >
                                  {l}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-xs text-amber-500 mt-0.5 flex-shrink-0">
                              🎯
                            </span>
                            <div className="flex flex-wrap gap-1">
                              {guide.specialties.slice(0, 2).map((s) => (
                                <Badge
                                  key={s}
                                  variant="outline"
                                  className="text-xs border-blue-200 text-blue-700"
                                >
                                  {s}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Phone className="h-3 w-3" />
                            <span>{guide.phone}</span>
                          </div>
                          <p className="text-xs text-muted-foreground italic">
                            {guide.license}
                          </p>
                        </div>

                        <div className="mt-auto flex items-center justify-between">
                          <div>
                            <span className="font-bold text-xl text-primary">
                              ${guide.pricePerDay}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {" "}
                              /{t("pricePerDay")}
                            </span>
                            <div className="text-xs text-muted-foreground">
                              {guide.experience} {t("experience")}
                            </div>
                          </div>
                          <Button
                            onClick={() => setBookingGuide(guide)}
                            className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                            data-ocid={`guides.book.item.${i + 1}`}
                          >
                            {t("bookGuide")}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Booking Dialog */}
      <Dialog
        open={!!bookingGuide}
        onOpenChange={(open) => !open && setBookingGuide(null)}
      >
        <DialogContent data-ocid="guides.booking_dialog">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              {t("bookGuide")}: {bookingGuide?.name}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="bg-amber-50 rounded-lg p-3 flex items-center justify-between">
              <div className="text-sm">
                <div className="font-medium">{bookingGuide?.name}</div>
                <div className="text-muted-foreground text-xs">
                  {bookingGuide?.specialties.join(" · ")}
                </div>
              </div>
              <span className="font-bold text-primary">
                ${bookingGuide?.pricePerDay}/{t("pricePerDay")}
              </span>
            </div>
            <Separator />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-sm font-medium mb-1 block">
                  {t("startDate")}
                </Label>
                <Input
                  type="date"
                  value={dateFrom}
                  onChange={(e) => setDateFrom(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  data-ocid="guides.datefrom_input"
                />
              </div>
              <div>
                <Label className="text-sm font-medium mb-1 block">
                  {t("endDate")}
                </Label>
                <Input
                  type="date"
                  value={dateTo}
                  onChange={(e) => setDateTo(e.target.value)}
                  min={dateFrom || new Date().toISOString().split("T")[0]}
                  data-ocid="guides.dateto_input"
                />
              </div>
            </div>
            {totalDays > 0 && bookingGuide && (
              <div className="bg-amber-50 rounded-lg p-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {totalDays} {totalDays > 1 ? t("daysPlural") : t("days")}
                  </span>
                  <span className="font-bold text-primary">
                    {t("total")} ${bookingGuide.pricePerDay * totalDays}
                  </span>
                </div>
              </div>
            )}
            <p className="text-xs text-muted-foreground">
              {t("bookingAs")}{" "}
              <span className="font-medium text-foreground">{userId}</span>
            </p>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setBookingGuide(null)}
              data-ocid="guides.booking_cancel_button"
            >
              {t("cancel")}
            </Button>
            <Button
              onClick={handleBook}
              disabled={createBooking.isPending}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-ocid="guides.booking_confirm_button"
            >
              {createBooking.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : null}
              {t("confirmBooking")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  CheckCircle2,
  Loader2,
  MapPin,
  Search,
  ShieldCheck,
  Star,
  Wifi,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useLanguage } from "../context/LanguageContext";
import { useUser } from "../context/UserContext";
import { COUNTRIES } from "../data/countriesData";
import type { GeneratedHotel } from "../data/hotelGenerator";
import { generateHotelsForCity } from "../data/hotelGenerator";
import { useCreateBooking } from "../hooks/useQueries";
import { saveBookingId } from "../utils/bookingStorage";

const FEATURED_CITIES = [
  { city: "Paris", country: "France", flag: "🇫🇷" },
  { city: "Tokyo", country: "Japan", flag: "🇯🇵" },
  { city: "New York", country: "United States", flag: "🇺🇸" },
  { city: "Dubai", country: "UAE", flag: "🇦🇪" },
  { city: "Bali", country: "Indonesia", flag: "🇮🇩" },
  { city: "London", country: "United Kingdom", flag: "🇬🇧" },
  { city: "Rome", country: "Italy", flag: "🇮🇹" },
  { city: "Barcelona", country: "Spain", flag: "🇪🇸" },
];

function resolveCountry(query: string): string {
  const q = query.toLowerCase();
  const match = COUNTRIES.find(
    (c) =>
      c.name.toLowerCase() === q ||
      c.topCities.some((city) => city.toLowerCase() === q) ||
      c.states.some((s) => s.cities.some((city) => city.toLowerCase() === q)),
  );
  if (match) return match.name;
  const featured = FEATURED_CITIES.find(
    (f) => f.city.toLowerCase() === q || f.country.toLowerCase() === q,
  );
  if (featured) return featured.country;
  return "International";
}

export function HotelsPage() {
  const { t } = useLanguage();
  const { userId } = useUser();
  const createBooking = useCreateBooking();

  const [searchInput, setSearchInput] = useState("");
  const [searchedCity, setSearchedCity] = useState("");
  const [searchedCountry, setSearchedCountry] = useState("");
  const [hotels, setHotels] = useState<GeneratedHotel[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  const [bookingHotel, setBookingHotel] = useState<GeneratedHotel | null>(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const handleSearch = (cityQuery: string, countryOverride?: string) => {
    const city = cityQuery.trim();
    if (!city) return;
    const country = countryOverride ?? resolveCountry(city);
    setSearchedCity(city);
    setSearchedCountry(country);
    setHotels(generateHotelsForCity(city, country));
    setHasSearched(true);
    setSearchInput(city);
  };

  const handleBook = async () => {
    if (!bookingHotel || !checkIn || !checkOut) {
      toast.error(`${t("checkInDate")} & ${t("checkOutDate")}`);
      return;
    }
    try {
      const id = await createBooking.mutateAsync({
        id: 0n,
        bookingType: "hotel",
        userId,
        dateFrom: checkIn,
        dateTo: checkOut,
        status: "pending",
      });
      saveBookingId(userId, id);
      toast.success(`${bookingHotel.name} — ${t("confirmed")}!`);
      setBookingHotel(null);
      setCheckIn("");
      setCheckOut("");
    } catch {
      toast.error("Booking failed. Please try again.");
    }
  };

  const totalNights =
    checkIn && checkOut
      ? Math.max(
          0,
          Math.round(
            (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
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
            🏨 {t("hotelsTitle")}
          </h1>
          <p className="text-muted-foreground">{t("hotelsSubtitle")}</p>
        </div>

        {/* Search Bar */}
        <div className="bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl border border-primary/30 p-5 mb-8">
          <div className="flex gap-3 flex-col sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder={t("searchHotels")}
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && handleSearch(searchInput)
                }
                className="pl-10 h-12 text-base bg-background"
                data-ocid="hotels.search_input"
              />
            </div>
            <Button
              onClick={() => handleSearch(searchInput)}
              className="h-12 px-6 bg-primary text-primary-foreground font-semibold text-base hover:bg-primary/90"
              data-ocid="hotels.search_button"
            >
              {t("findHotels")}
            </Button>
            {hasSearched && (
              <Button
                variant="outline"
                className="h-12 px-4"
                onClick={() => {
                  setHasSearched(false);
                  setSearchInput("");
                  setHotels([]);
                }}
                data-ocid="hotels.clear_button"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        {/* Featured city chips */}
        {!hasSearched && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-10"
          >
            <h2 className="font-display font-bold text-lg mb-4">
              ✨ {t("featuredDestinations")}
            </h2>
            <div className="flex flex-wrap gap-2 mb-8">
              {FEATURED_CITIES.map((fc) => (
                <Button
                  key={fc.city}
                  variant="outline"
                  className="rounded-full border-primary/40 hover:bg-primary/10 hover:border-primary"
                  onClick={() => handleSearch(fc.city, fc.country)}
                  data-ocid="hotels.featured_city.button"
                >
                  <span className="mr-1">{fc.flag}</span> {fc.city}
                </Button>
              ))}
            </div>

            <div className="text-center py-16 bg-card rounded-2xl border border-dashed border-border">
              <span className="text-6xl">🌍</span>
              <p className="mt-4 font-display font-bold text-xl">
                {t("searchDestinationWorldwide")}
              </p>
              <p className="text-muted-foreground mt-2 text-sm">
                {t("typeDestination")}
              </p>
            </div>
          </motion.div>
        )}

        {/* Search Results */}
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
                    {t("hotelsIn")}{" "}
                    <span className="text-primary">{searchedCity}</span>
                    {searchedCountry !== "International" && (
                      <span className="text-muted-foreground text-base ml-2 font-normal">
                        {searchedCountry}
                      </span>
                    )}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1">
                    {hotels.length} {t("hotelsFound")}
                  </p>
                </div>
                <Badge className="bg-green-100 text-green-700 border border-green-200">
                  <ShieldCheck className="h-3.5 w-3.5 mr-1" />{" "}
                  {t("verifiedSafe")}
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {hotels.map((hotel, i) => (
                  <motion.div
                    key={hotel.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    data-ocid={`hotels.hotel.item.${i + 1}`}
                  >
                    <Card className="overflow-hidden hover:shadow-lg transition-all border-border h-full flex flex-col group">
                      <div className="h-44 bg-gradient-to-br from-amber-100 to-yellow-200 flex items-center justify-center relative">
                        <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                          {hotel.emoji}
                        </span>
                        <div className="absolute top-3 left-3">
                          <Badge
                            className={`text-xs font-medium ${
                              hotel.category === "Luxury"
                                ? "bg-yellow-500 text-white"
                                : hotel.category === "Boutique"
                                  ? "bg-purple-100 text-purple-700 border border-purple-200"
                                  : hotel.category === "Mid-Range"
                                    ? "bg-blue-100 text-blue-700 border border-blue-200"
                                    : "bg-green-100 text-green-700 border border-green-200"
                            }`}
                          >
                            {hotel.category}
                          </Badge>
                        </div>
                        <div className="absolute top-3 right-3">
                          <Badge className="bg-white text-foreground border border-border text-xs">
                            <Star className="h-3 w-3 fill-amber-400 text-amber-400 mr-1" />
                            {hotel.rating} ({hotel.reviewCount})
                          </Badge>
                        </div>
                        {hotel.verified && (
                          <div className="absolute bottom-3 right-3">
                            <Badge className="bg-green-600 text-white text-xs">
                              <CheckCircle2 className="h-3 w-3 mr-1" />{" "}
                              {t("confirmed")}
                            </Badge>
                          </div>
                        )}
                      </div>
                      <CardHeader className="pb-2">
                        <CardTitle className="font-display text-lg leading-tight">
                          {hotel.name}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" /> {hotel.address}
                        </p>
                      </CardHeader>
                      <CardContent className="flex-1 flex flex-col">
                        <p className="text-sm text-foreground/70 mb-3 line-clamp-2">
                          {hotel.description}
                        </p>
                        <div className="flex flex-wrap gap-1 mb-4">
                          {hotel.amenities.map((a) => (
                            <Badge
                              key={a}
                              variant="outline"
                              className="text-xs border-amber-200 text-foreground/70"
                            >
                              {a === "Free WiFi" ? (
                                <Wifi className="h-2.5 w-2.5 mr-1" />
                              ) : null}
                              {a}
                            </Badge>
                          ))}
                        </div>
                        <div className="mt-auto flex items-center justify-between">
                          <div>
                            <span className="font-bold text-2xl text-primary">
                              ${hotel.pricePerNight}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {" "}
                              /{t("perNight")}
                            </span>
                          </div>
                          <Button
                            onClick={() => setBookingHotel(hotel)}
                            className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold"
                            data-ocid={`hotels.book.item.${i + 1}`}
                          >
                            {t("bookNow")}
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
        open={!!bookingHotel}
        onOpenChange={(open) => !open && setBookingHotel(null)}
      >
        <DialogContent data-ocid="hotels.booking_dialog">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">
              {t("bookHotel")}: {bookingHotel?.name}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="bg-muted/50 rounded-lg p-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 inline mr-1" />
                {bookingHotel?.city}, {bookingHotel?.country}
              </span>
              <div className="flex items-center gap-2">
                {bookingHotel?.verified && (
                  <Badge className="bg-green-100 text-green-700 text-xs border border-green-200">
                    <ShieldCheck className="h-3 w-3 mr-1" /> {t("verifiedSafe")}
                  </Badge>
                )}
                <span className="font-bold text-primary">
                  ${bookingHotel?.pricePerNight}/{t("perNight")}
                </span>
              </div>
            </div>
            <Separator />
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-sm font-medium mb-1 block">
                  {t("checkInDate")}
                </Label>
                <Input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  data-ocid="hotels.checkin_input"
                />
              </div>
              <div>
                <Label className="text-sm font-medium mb-1 block">
                  {t("checkOutDate")}
                </Label>
                <Input
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  min={checkIn || new Date().toISOString().split("T")[0]}
                  data-ocid="hotels.checkout_input"
                />
              </div>
            </div>
            {totalNights > 0 && bookingHotel && (
              <div className="bg-amber-50 rounded-lg p-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {totalNights}{" "}
                    {totalNights > 1 ? t("nightsPlural") : t("nights")}
                  </span>
                  <span className="font-bold text-primary">
                    {t("total")} ${bookingHotel.pricePerNight * totalNights}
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
              onClick={() => setBookingHotel(null)}
              data-ocid="hotels.booking_cancel_button"
            >
              {t("cancel")}
            </Button>
            <Button
              onClick={handleBook}
              disabled={createBooking.isPending}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-ocid="hotels.booking_confirm_button"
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

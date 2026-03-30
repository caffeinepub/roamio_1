import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ArrowRight,
  Building2,
  Clock,
  MapPin,
  Navigation,
  Search,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import type { GeneratedTransport } from "../data/transportGenerator";
import { generateTransportForRoute } from "../data/transportGenerator";

const TYPE_COLORS: Record<string, string> = {
  flight: "bg-blue-100 text-blue-700 border-blue-200",
  bus: "bg-green-100 text-green-700 border-green-200",
  train: "bg-purple-100 text-purple-700 border-purple-200",
  taxi: "bg-yellow-100 text-yellow-700 border-yellow-200",
};

const POPULAR_ROUTES = [
  { from: "London", to: "Paris", emoji: "🇬🇧→🇫🇷" },
  { from: "Tokyo", to: "Osaka", emoji: "🚅" },
  { from: "New York", to: "Miami", emoji: "🗽" },
  { from: "Dubai", to: "Istanbul", emoji: "✈️" },
  { from: "Mumbai", to: "Goa", emoji: "🏖️" },
  { from: "Sydney", to: "Melbourne", emoji: "🇦🇺" },
  { from: "Barcelona", to: "Madrid", emoji: "🇪🇸" },
  { from: "Singapore", to: "Bangkok", emoji: "🌏" },
];

const TYPE_ORDER = ["flight", "train", "bus", "taxi"];

export function TransportPage() {
  const { t } = useLanguage();
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [results, setResults] = useState<GeneratedTransport[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [typeFilter, setTypeFilter] = useState("all");
  const [searchedRoute, setSearchedRoute] = useState({ from: "", to: "" });

  const handleSearch = () => {
    const f = fromCity.trim();
    const tCity = toCity.trim();
    if (!f || !tCity) return;
    setResults(generateTransportForRoute(f, tCity));
    setSearchedRoute({ from: f, to: tCity });
    setHasSearched(true);
    setTypeFilter("all");
  };

  const handlePopularRoute = (from: string, to: string) => {
    setFromCity(from);
    setToCity(to);
    setResults(generateTransportForRoute(from, to));
    setSearchedRoute({ from, to });
    setHasSearched(true);
    setTypeFilter("all");
  };

  const filtered = results.filter(
    (r) => typeFilter === "all" || r.transportType === typeFilter,
  );

  const typeCounts = TYPE_ORDER.reduce(
    (acc, tp) => {
      acc[tp] = results.filter((r) => r.transportType === tp).length;
      return acc;
    },
    {} as Record<string, number>,
  );

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      flight: t("flight"),
      train: t("train"),
      bus: t("bus"),
      taxi: t("taxi"),
    };
    return labels[type] ?? type;
  };

  const distanceKm = results.length > 0 ? results[0].distanceKm : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display font-extrabold text-3xl md:text-4xl text-foreground mb-2">
          ✈️ {t("transportTitle")}
        </h1>
        <p className="text-muted-foreground mb-6">{t("transportSubtitle")}</p>

        {/* Route Search */}
        <div className="bg-gradient-to-r from-amber-50 to-yellow-100 rounded-2xl border border-amber-200 p-5 mb-6">
          <h2 className="font-display font-semibold text-base mb-3 text-foreground">
            🔍 {t("searchRoutes")}
          </h2>
          <div className="flex gap-3 flex-col sm:flex-row items-end">
            <div className="flex-1">
              <label
                htmlFor="transport-from"
                className="text-xs font-medium text-muted-foreground mb-1 block"
              >
                {t("fromCity")}
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={t("fromPlaceholder")}
                  value={fromCity}
                  onChange={(e) => setFromCity(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="pl-9 h-11 bg-white"
                  id="transport-from"
                  data-ocid="transport.from_input"
                />
              </div>
            </div>
            <div className="hidden sm:flex items-center pb-2">
              <ArrowRight className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <label
                htmlFor="transport-to"
                className="text-xs font-medium text-muted-foreground mb-1 block"
              >
                {t("toCity")}
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder={t("toPlaceholder")}
                  value={toCity}
                  onChange={(e) => setToCity(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="pl-9 h-11 bg-white"
                  id="transport-to"
                  data-ocid="transport.to_input"
                />
              </div>
            </div>
            <Button
              onClick={handleSearch}
              className="h-11 px-6 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 flex gap-2"
              data-ocid="transport.search_button"
            >
              <Search className="h-4 w-4" /> {t("searchRoutes")}
            </Button>
          </div>
        </div>

        {/* Popular Routes */}
        {!hasSearched && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h2 className="font-display font-bold text-lg mb-4 text-foreground">
              🌍 {t("popularRoutes")}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {POPULAR_ROUTES.map((route, i) => (
                <motion.button
                  key={`${route.from}-${route.to}`}
                  type="button"
                  onClick={() => handlePopularRoute(route.from, route.to)}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex flex-col items-center gap-1 p-4 rounded-xl border-2 border-amber-200 bg-white hover:border-primary hover:bg-amber-50 transition-all group"
                  data-ocid={`transport.popular_route.item.${i + 1}`}
                >
                  <span className="text-2xl">{route.emoji}</span>
                  <span className="text-xs font-semibold text-foreground text-center">
                    {route.from}
                  </span>
                  <ArrowRight className="h-3 w-3 text-muted-foreground group-hover:text-primary" />
                  <span className="text-xs font-semibold text-foreground text-center">
                    {route.to}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Results */}
        <AnimatePresence mode="wait">
          {hasSearched && (
            <motion.div
              key={`${searchedRoute.from}-${searchedRoute.to}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {/* Route header + filters */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <h2 className="font-display font-bold text-xl">
                    <span className="text-primary">{searchedRoute.from}</span>
                    <ArrowRight className="inline h-5 w-5 mx-1 text-muted-foreground" />
                    <span className="text-primary">{searchedRoute.to}</span>
                  </h2>
                  <div className="flex items-center gap-3 mt-0.5">
                    <p className="text-sm text-muted-foreground">
                      {results.length} {t("optionsFound")}
                    </p>
                    {distanceKm !== null && (
                      <Badge className="bg-amber-100 text-amber-700 border border-amber-200 text-xs flex items-center gap-1">
                        <Navigation className="h-3 w-3" />
                        {distanceKm.toLocaleString()} km
                      </Badge>
                    )}
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setHasSearched(false);
                    setFromCity("");
                    setToCity("");
                    setResults([]);
                  }}
                  data-ocid="transport.clear_button"
                >
                  ← {t("newSearch")}
                </Button>
              </div>

              {/* Type filter pills */}
              <div className="flex flex-wrap gap-2 mb-5">
                {(["all", ...TYPE_ORDER] as const).map((type) => (
                  <button
                    type="button"
                    key={type}
                    onClick={() => setTypeFilter(type)}
                    data-ocid="transport.type_filter.tab"
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
                      typeFilter === type
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card border-border text-muted-foreground hover:border-primary"
                    }`}
                  >
                    {type === "all"
                      ? `${t("allAlerts")} (${results.length})`
                      : `${type === "flight" ? "✈️" : type === "train" ? "🚆" : type === "bus" ? "🚌" : "🚕"} ${getTypeLabel(type)} (${typeCounts[type] ?? 0})`}
                  </button>
                ))}
              </div>

              {/* Mobile cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden">
                {filtered.map((tr, i) => (
                  <motion.div
                    key={tr.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    data-ocid={`transport.item.${i + 1}`}
                  >
                    <Card className="border-border hover:shadow-md transition-all">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <Badge
                            className={`text-xs ${TYPE_COLORS[tr.transportType] ?? ""}`}
                          >
                            {tr.emoji} {getTypeLabel(tr.transportType)}
                          </Badge>
                          <span className="font-bold text-secondary text-lg">
                            ${tr.price}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mb-3 font-semibold">
                          {tr.fromCity}
                          <ArrowRight className="h-4 w-4 text-accent" />
                          {tr.toCity}
                        </div>
                        <p className="text-xs text-muted-foreground flex items-center gap-1">
                          <Building2 className="h-3 w-3" /> {tr.provider}
                        </p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                          <Clock className="h-3 w-3" /> {tr.duration} •{" "}
                          {t("departs")} {tr.departureTime}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {tr.availableSeats} {t("seatsAvailable")}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Desktop table */}
              <div className="hidden md:block bg-card rounded-2xl border border-border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="font-semibold">
                        {t("type")}
                      </TableHead>
                      <TableHead className="font-semibold">
                        {t("provider")}
                      </TableHead>
                      <TableHead className="font-semibold">
                        {t("departure")}
                      </TableHead>
                      <TableHead className="font-semibold">
                        {t("duration")}
                      </TableHead>
                      <TableHead className="font-semibold">
                        {t("seats")}
                      </TableHead>
                      <TableHead className="font-semibold">
                        {t("price")}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((tr, i) => (
                      <TableRow
                        key={tr.id}
                        data-ocid={`transport.item.${i + 1}`}
                        className="hover:bg-muted/30 transition-colors"
                      >
                        <TableCell>
                          <Badge
                            className={`text-xs ${TYPE_COLORS[tr.transportType] ?? ""}`}
                          >
                            {tr.emoji} {getTypeLabel(tr.transportType)}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">
                          {tr.provider}
                        </TableCell>
                        <TableCell className="text-sm">
                          {tr.departureTime}
                        </TableCell>
                        <TableCell className="text-sm">{tr.duration}</TableCell>
                        <TableCell className="text-sm">
                          {tr.availableSeats}
                        </TableCell>
                        <TableCell>
                          <span className="font-bold text-secondary">
                            ${tr.price}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

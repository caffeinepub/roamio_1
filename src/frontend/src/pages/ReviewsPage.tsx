import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle2,
  Loader2,
  MapPin,
  Search,
  ShieldCheck,
  Star,
  ThumbsUp,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useLanguage } from "../context/LanguageContext";
import { useUser } from "../context/UserContext";
import { COUNTRIES } from "../data/countriesData";
import type { GeneratedGuide } from "../data/guideGenerator";
import { generateGuidesForCity } from "../data/guideGenerator";
import type { GeneratedHotel } from "../data/hotelGenerator";
import { generateHotelsForCity } from "../data/hotelGenerator";
import type { GeneratedTransport } from "../data/transportGenerator";
import { generateTransportForRoute } from "../data/transportGenerator";
import { useCreateReview, useHotelReviews } from "../hooks/useQueries";

type ReviewCategory = "hotels" | "guides" | "transport";

const SAMPLE_REVIEWERS = [
  {
    name: "Priya S.",
    comment:
      "Absolutely fantastic! Highly recommended for any traveller visiting this destination.",
    rating: 5,
    category: "hotels" as ReviewCategory,
  },
  {
    name: "James M.",
    comment:
      "Very comfortable and clean. Great value for money and excellent service throughout.",
    rating: 4,
    category: "hotels" as ReviewCategory,
  },
  {
    name: "Yuki T.",
    comment:
      "The guide was incredibly knowledgeable and made the tour so much fun for our family.",
    rating: 5,
    category: "guides" as ReviewCategory,
  },
  {
    name: "Maria G.",
    comment:
      "Smooth and comfortable journey. The driver was professional and arrived on time.",
    rating: 5,
    category: "transport" as ReviewCategory,
  },
  {
    name: "David K.",
    comment: "Solid service overall. Would book again for my next trip.",
    rating: 4,
    category: "hotels" as ReviewCategory,
  },
  {
    name: "Fatima A.",
    comment:
      "Our guide spoke perfect English and shared amazing local stories. Worth every penny!",
    rating: 5,
    category: "guides" as ReviewCategory,
  },
  {
    name: "Carlos R.",
    comment:
      "Clean bus, on time, very affordable. Best way to travel between cities.",
    rating: 4,
    category: "transport" as ReviewCategory,
  },
  {
    name: "Aisha N.",
    comment: "Lovely boutique hotel. Staff remembered my name after day one!",
    rating: 5,
    category: "hotels" as ReviewCategory,
  },
];

const CATEGORY_BADGE_COLORS: Record<ReviewCategory, string> = {
  hotels: "bg-blue-100 text-blue-700 border-blue-200",
  guides: "bg-green-100 text-green-700 border-green-200",
  transport: "bg-purple-100 text-purple-700 border-purple-200",
};

const CATEGORY_EMOJI: Record<ReviewCategory, string> = {
  hotels: "🏨",
  guides: "👤",
  transport: "🚗",
};

function StarRating({
  value,
  onChange,
}: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star)}
          className="transition-transform hover:scale-110"
          data-ocid={`reviews.star_${star}_toggle`}
        >
          <Star
            className={`h-7 w-7 ${
              star <= value
                ? "fill-amber-400 text-amber-400"
                : "text-muted-foreground"
            }`}
          />
        </button>
      ))}
    </div>
  );
}

function StarDisplay({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`h-4 w-4 ${
            s <= rating
              ? "fill-amber-400 text-amber-400"
              : "text-muted-foreground"
          }`}
        />
      ))}
    </div>
  );
}

function resolveCountry(query: string): string {
  const q = query.toLowerCase();
  const match = COUNTRIES.find(
    (c) =>
      c.name.toLowerCase() === q ||
      c.topCities.some((city) => city.toLowerCase() === q) ||
      c.states.some((s) => s.cities.some((city) => city.toLowerCase() === q)),
  );
  return match ? match.name : "International";
}

// ---------- Hotels Sub-panel ----------
function HotelsReviewPanel({
  onSubmit,
}: {
  onSubmit: (item: {
    name: string;
    comment: string;
    rating: number;
    target: string;
    category: ReviewCategory;
  }) => void;
}) {
  const { t } = useLanguage();
  const [searchInput, setSearchInput] = useState("");
  const [searchedCity, setSearchedCity] = useState("");
  const [results, setResults] = useState<GeneratedHotel[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [selected, setSelected] = useState<GeneratedHotel | null>(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const createReview = useCreateReview();
  const { userId } = useUser();

  const handleSearch = () => {
    const city = searchInput.trim();
    if (!city) return;
    const country = resolveCountry(city);
    setSearchedCity(city);
    setResults(generateHotelsForCity(city, country));
    setHasSearched(true);
    setSelected(null);
    setRating(0);
    setComment("");
  };

  const handleSubmit = async () => {
    if (!selected) {
      toast.error(t("selectToReview").replace("{type}", t("hotelsTitle")));
      return;
    }
    if (rating === 0) {
      toast.error(t("yourRating"));
      return;
    }
    if (!comment.trim()) {
      toast.error(t("writeReview"));
      return;
    }
    try {
      await createReview.mutateAsync({
        targetType: "hotel",
        review: {
          id: 0n,
          targetType: "hotel",
          targetId: 0n,
          userId,
          rating: BigInt(rating),
          comment,
          timestamp: 0n,
        },
      });
      onSubmit({
        name: userId.slice(0, 12),
        comment,
        rating,
        target: selected.name,
        category: "hotels",
      });
      toast.success(`${t("submitReview")} ✅`);
      setRating(0);
      setComment("");
    } catch {
      toast.error("Failed to submit review.");
    }
  };

  return (
    <div className="space-y-5">
      <div className="bg-gradient-to-r from-amber-50 to-yellow-100 rounded-xl border border-amber-200 p-4">
        <div className="flex gap-2 flex-col sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t("searchHotels")}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="pl-9 bg-white"
              data-ocid="reviews.hotel.search_input"
            />
          </div>
          <Button
            onClick={handleSearch}
            className="bg-primary text-primary-foreground"
            data-ocid="reviews.hotel.search_button"
          >
            {t("search")}
          </Button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {hasSearched && (
          <motion.div
            key={searchedCity}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <h3 className="font-semibold text-sm mb-2">
              {t("hotelsIn")}{" "}
              <span className="text-primary">{searchedCity}</span>
              <span className="text-muted-foreground font-normal ml-1">
                — {t("selectToReview").replace("{type}", "")}
              </span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {results.map((hotel, i) => (
                <motion.button
                  key={hotel.id}
                  type="button"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => setSelected(hotel)}
                  className={`text-left p-3 rounded-xl border-2 transition-all ${
                    selected?.id === hotel.id
                      ? "border-primary bg-primary/10 shadow-md"
                      : "border-border bg-card hover:border-primary/40 hover:bg-amber-50"
                  }`}
                  data-ocid={`reviews.hotel.item.${i + 1}`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-sm">{hotel.name}</div>
                      <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                        <MapPin className="h-2.5 w-2.5" /> {hotel.city}
                        <Badge
                          className="ml-1 text-xs px-1.5 py-0"
                          variant="outline"
                        >
                          {hotel.category}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-0.5">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-medium">
                          {hotel.rating}
                        </span>
                      </div>
                      <div className="text-xs text-muted-foreground">
                        ${hotel.pricePerNight}/{t("perNight")}
                      </div>
                    </div>
                  </div>
                  {selected?.id === hotel.id && (
                    <div className="flex items-center gap-1 text-xs text-primary mt-1.5 font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5" /> {t("confirmed")}
                    </div>
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {selected && (
        <div className="space-y-4">
          <Separator />
          <div>
            <Label className="text-sm font-medium mb-2 block">
              {t("yourRating")} — {selected.name}
            </Label>
            <StarRating value={rating} onChange={setRating} />
          </div>
          <div>
            <Label className="text-sm font-medium mb-2 block">
              {t("yourReview")}
            </Label>
            <Textarea
              placeholder={t("writeReview")}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              data-ocid="reviews.hotel.comment_textarea"
            />
          </div>
          <Button
            onClick={handleSubmit}
            disabled={createReview.isPending}
            className="w-full bg-primary text-primary-foreground font-semibold"
            data-ocid="reviews.hotel.submit_button"
          >
            {createReview.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : null}
            {t("submitReview")} 🏨
          </Button>
        </div>
      )}
    </div>
  );
}

// ---------- Guides Sub-panel ----------
function GuidesReviewPanel({
  onSubmit,
}: {
  onSubmit: (item: {
    name: string;
    comment: string;
    rating: number;
    target: string;
    category: ReviewCategory;
  }) => void;
}) {
  const { t } = useLanguage();
  const [searchInput, setSearchInput] = useState("");
  const [searchedCity, setSearchedCity] = useState("");
  const [results, setResults] = useState<GeneratedGuide[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [selected, setSelected] = useState<GeneratedGuide | null>(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const { userId } = useUser();

  const handleSearch = () => {
    const city = searchInput.trim();
    if (!city) return;
    setSearchedCity(city);
    setResults(generateGuidesForCity(city, city, "western-europe"));
    setHasSearched(true);
    setSelected(null);
    setRating(0);
    setComment("");
  };

  const handleSubmit = () => {
    if (!selected) {
      toast.error(t("selectToReview").replace("{type}", t("guidesTitle")));
      return;
    }
    if (rating === 0) {
      toast.error(t("yourRating"));
      return;
    }
    if (!comment.trim()) {
      toast.error(t("writeReview"));
      return;
    }
    onSubmit({
      name: userId.slice(0, 12),
      comment,
      rating,
      target: selected.name,
      category: "guides",
    });
    toast.success(`${t("submitReview")} ✅`);
    setRating(0);
    setComment("");
  };

  return (
    <div className="space-y-5">
      <div className="bg-gradient-to-r from-amber-50 to-yellow-100 rounded-xl border border-amber-200 p-4">
        <div className="flex gap-2 flex-col sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t("searchGuides")}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="pl-9 bg-white"
              data-ocid="reviews.guide.search_input"
            />
          </div>
          <Button
            onClick={handleSearch}
            className="bg-primary text-primary-foreground"
            data-ocid="reviews.guide.search_button"
          >
            {t("search")}
          </Button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {hasSearched && (
          <motion.div
            key={searchedCity}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <h3 className="font-semibold text-sm mb-2">
              {t("guidesIn")}{" "}
              <span className="text-primary">{searchedCity}</span>
              <span className="text-muted-foreground font-normal ml-1">
                — {t("selectToReview").replace("{type}", "")}
              </span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {results.slice(0, 6).map((guide, i) => (
                <motion.button
                  key={guide.name}
                  type="button"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => setSelected(guide)}
                  className={`text-left p-3 rounded-xl border-2 transition-all ${
                    selected?.name === guide.name
                      ? "border-primary bg-primary/10 shadow-md"
                      : "border-border bg-card hover:border-primary/40 hover:bg-amber-50"
                  }`}
                  data-ocid={`reviews.guide.item.${i + 1}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm">{guide.name}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {guide.specialties?.[0] ?? "General Tours"}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {guide.languages.join(" · ")}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      <div className="flex items-center gap-0.5">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-medium">
                          {guide.rating}
                        </span>
                      </div>
                      <Badge className="text-[10px] px-1.5 py-0 bg-green-100 text-green-700 border border-green-200 flex items-center gap-0.5">
                        <ShieldCheck className="h-2.5 w-2.5" />{" "}
                        {t("verifiedSafe")}
                      </Badge>
                    </div>
                  </div>
                  {selected?.name === guide.name && (
                    <div className="flex items-center gap-1 text-xs text-primary mt-1.5 font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5" /> {t("confirmed")}
                    </div>
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {selected && (
        <div className="space-y-4">
          <Separator />
          <div>
            <Label className="text-sm font-medium mb-2 block">
              {t("yourRating")} — {selected.name}
            </Label>
            <StarRating value={rating} onChange={setRating} />
          </div>
          <div>
            <Label className="text-sm font-medium mb-2 block">
              {t("yourReview")}
            </Label>
            <Textarea
              placeholder={t("writeReview")}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              data-ocid="reviews.guide.comment_textarea"
            />
          </div>
          <Button
            onClick={handleSubmit}
            className="w-full bg-primary text-primary-foreground font-semibold"
            data-ocid="reviews.guide.submit_button"
          >
            {t("submitReview")} 👤
          </Button>
        </div>
      )}
    </div>
  );
}

// ---------- Transport Sub-panel ----------
function TransportReviewPanel({
  onSubmit,
}: {
  onSubmit: (item: {
    name: string;
    comment: string;
    rating: number;
    target: string;
    category: ReviewCategory;
  }) => void;
}) {
  const { t } = useLanguage();
  const [searchInput, setSearchInput] = useState("");
  const [results, setResults] = useState<GeneratedTransport[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [selected, setSelected] = useState<GeneratedTransport | null>(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const { userId } = useUser();

  const handleSearch = () => {
    const input = searchInput.trim();
    if (!input) return;
    const parts = input.split(/\s+to\s+/i);
    const from = parts[0]?.trim() ?? input;
    const to = parts[1]?.trim() ?? "Nearby City";
    setResults(generateTransportForRoute(from, to));
    setHasSearched(true);
    setSelected(null);
    setRating(0);
    setComment("");
  };

  const handleSubmit = () => {
    if (!selected) {
      toast.error(t("selectToReview").replace("{type}", t("transport")));
      return;
    }
    if (rating === 0) {
      toast.error(t("yourRating"));
      return;
    }
    if (!comment.trim()) {
      toast.error(t("writeReview"));
      return;
    }
    const label = `${selected.provider} (${selected.fromCity}→${selected.toCity})`;
    onSubmit({
      name: userId.slice(0, 12),
      comment,
      rating,
      target: label,
      category: "transport",
    });
    toast.success(`${t("submitReview")} ✅`);
    setRating(0);
    setComment("");
  };

  return (
    <div className="space-y-5">
      <div className="bg-gradient-to-r from-amber-50 to-yellow-100 rounded-xl border border-amber-200 p-4">
        <div className="flex gap-2 flex-col sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={`${t("searchRoutes")} (e.g. "London to Paris")...`}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="pl-9 bg-white"
              data-ocid="reviews.transport.search_input"
            />
          </div>
          <Button
            onClick={handleSearch}
            className="bg-primary text-primary-foreground"
            data-ocid="reviews.transport.search_button"
          >
            {t("search")}
          </Button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {hasSearched && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <h3 className="font-semibold text-sm mb-2">
              {t("transport")} — {t("selectToReview").replace("{type}", "")}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {results.slice(0, 6).map((tr, i) => (
                <motion.button
                  key={tr.id}
                  type="button"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => setSelected(tr)}
                  className={`text-left p-3 rounded-xl border-2 transition-all ${
                    selected?.id === tr.id
                      ? "border-primary bg-primary/10 shadow-md"
                      : "border-border bg-card hover:border-primary/40 hover:bg-amber-50"
                  }`}
                  data-ocid={`reviews.transport.item.${i + 1}`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-sm">
                        {tr.emoji} {tr.provider}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                        {tr.fromCity} → {tr.toCity}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {tr.duration} · {t("departs")} {tr.departureTime}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-secondary">
                        ${tr.price}
                      </div>
                      <Badge
                        variant="outline"
                        className="text-xs px-1.5 py-0 mt-0.5"
                      >
                        {tr.transportType}
                      </Badge>
                    </div>
                  </div>
                  {selected?.id === tr.id && (
                    <div className="flex items-center gap-1 text-xs text-primary mt-1.5 font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5" /> {t("confirmed")}
                    </div>
                  )}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {selected && (
        <div className="space-y-4">
          <Separator />
          <div>
            <Label className="text-sm font-medium mb-2 block">
              {t("yourRating")} — {selected.provider}
            </Label>
            <StarRating value={rating} onChange={setRating} />
          </div>
          <div>
            <Label className="text-sm font-medium mb-2 block">
              {t("yourReview")}
            </Label>
            <Textarea
              placeholder={t("writeReview")}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              data-ocid="reviews.transport.comment_textarea"
            />
          </div>
          <Button
            onClick={handleSubmit}
            className="w-full bg-primary text-primary-foreground font-semibold"
            data-ocid="reviews.transport.submit_button"
          >
            {t("submitReview")} 🚗
          </Button>
        </div>
      )}
    </div>
  );
}

// ---------- Main Page ----------
export function ReviewsPage() {
  const { t } = useLanguage();
  const [submittedReviews, setSubmittedReviews] = useState<
    {
      name: string;
      comment: string;
      rating: number;
      target: string;
      category: ReviewCategory;
    }[]
  >([]);
  const { data: backendReviews } = useHotelReviews(null);

  const handleNewReview = (item: {
    name: string;
    comment: string;
    rating: number;
    target: string;
    category: ReviewCategory;
  }) => {
    setSubmittedReviews((prev) => [item, ...prev]);
  };

  const allDisplayReviews = [
    ...submittedReviews,
    ...(backendReviews ?? []).map((r) => ({
      name: r.userId.slice(0, 10),
      comment: r.comment,
      rating: Number(r.rating),
      target: "Hotel",
      category: "hotels" as ReviewCategory,
      isBackend: true,
    })),
    ...SAMPLE_REVIEWERS.map((r) => ({ ...r, target: "", isBackend: false })),
  ];

  const totalCount = allDisplayReviews.length;

  const getCategoryLabel = (cat: ReviewCategory) => {
    const labels: Record<ReviewCategory, string> = {
      hotels: t("hotelsTitle"),
      guides: t("guidesTitle"),
      transport: t("transport"),
    };
    return labels[cat];
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="font-display font-extrabold text-3xl md:text-4xl text-foreground mb-2">
          ⭐ {t("reviewsTitle")}
        </h1>
        <p className="text-muted-foreground mb-6">{t("reviewsSubtitle")}</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Write a Review */}
          <div>
            <Card className="border-border">
              <CardHeader className="pb-3">
                <CardTitle className="font-display text-lg">
                  ✍️ {t("submitReview")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="hotels">
                  <TabsList className="w-full mb-5 bg-amber-100 border border-amber-200">
                    <TabsTrigger
                      value="hotels"
                      className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs"
                      data-ocid="reviews.hotels.tab"
                    >
                      🏨 {t("hotels")}
                    </TabsTrigger>
                    <TabsTrigger
                      value="guides"
                      className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs"
                      data-ocid="reviews.guides.tab"
                    >
                      👤 {t("guides")}
                    </TabsTrigger>
                    <TabsTrigger
                      value="transport"
                      className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs"
                      data-ocid="reviews.transport.tab"
                    >
                      🚗 {t("transport")}
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="hotels">
                    <HotelsReviewPanel onSubmit={handleNewReview} />
                  </TabsContent>
                  <TabsContent value="guides">
                    <GuidesReviewPanel onSubmit={handleNewReview} />
                  </TabsContent>
                  <TabsContent value="transport">
                    <TransportReviewPanel onSubmit={handleNewReview} />
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Community Reviews */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-lg">
                💬 {t("communityReviews")}
              </h2>
              <Badge variant="outline" className="border-amber-300">
                <ThumbsUp className="h-3 w-3 mr-1" /> {totalCount}{" "}
                {t("reviewsTitle")}
              </Badge>
            </div>

            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
              {allDisplayReviews.map((r, i) => {
                const isNew = i < submittedReviews.length;
                return (
                  <motion.div
                    key={`${r.name}-${i}-${r.rating}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    data-ocid={`reviews.review.item.${i + 1}`}
                  >
                    <Card
                      className={`border-border ${isNew ? "border-primary/40 bg-amber-50" : ""}`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className="w-9 h-9 rounded-full bg-amber-400 text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
                            {r.name[0]?.toUpperCase() ?? "?"}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <span className="font-medium text-sm">
                                {r.name}
                              </span>
                              <StarDisplay rating={r.rating} />
                            </div>
                            <div className="flex items-center gap-2 mt-1 flex-wrap">
                              <Badge
                                className={`text-[10px] px-1.5 py-0 border ${CATEGORY_BADGE_COLORS[r.category]}`}
                              >
                                {CATEGORY_EMOJI[r.category]}{" "}
                                {getCategoryLabel(r.category)}
                              </Badge>
                              {r.target && (
                                <span className="text-xs text-muted-foreground truncate">
                                  {r.target}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-foreground/80 mt-1.5 leading-relaxed">
                              {r.comment}
                            </p>
                            {isNew && (
                              <Badge className="mt-1.5 bg-green-100 text-green-700 border border-green-200 text-xs">
                                <CheckCircle2 className="h-2.5 w-2.5 mr-1" />{" "}
                                {t("confirmed")}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

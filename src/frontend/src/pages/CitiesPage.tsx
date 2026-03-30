import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  BadgeCheck,
  ChefHat,
  DollarSign,
  Globe,
  Hotel,
  MapPin,
  Phone,
  Search,
  Shield,
  Star,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import {
  CONTINENTS,
  COUNTRIES,
  type Country,
  type CountryState,
  getCountriesByContinent,
  searchByCity,
  searchCountry,
} from "../data/countriesData";
import { generateGuidesForCity } from "../data/guideGenerator";
import {
  WORLD_CITIES,
  type WorldCity,
  searchCities,
} from "../data/worldCities";

const BUDGET_MULTIPLIERS: Record<string, number> = {
  budget: 0.6,
  midRange: 1.0,
  luxury: 2.4,
};

function SafetyStars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i <= rating
              ? "fill-amber-400 text-amber-400"
              : "text-muted-foreground/30"
          }`}
        />
      ))}
    </div>
  );
}

function CountryCard({
  country,
  onClick,
}: {
  country: Country;
  onClick: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="cursor-pointer"
      onClick={onClick}
    >
      <Card className="hover:shadow-lg border-border hover:border-amber-400 transition-all overflow-hidden h-full">
        <CardHeader className="pb-2 bg-gradient-to-br from-amber-50 to-yellow-100">
          <div className="text-5xl mb-1">{country.flag}</div>
          <CardTitle className="text-lg font-bold">{country.name}</CardTitle>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            <MapPin className="h-3 w-3" /> {country.capital}
          </p>
        </CardHeader>
        <CardContent className="pt-3 pb-4">
          <div className="flex flex-wrap gap-1 mb-2">
            {country.foodSpecialties.slice(0, 3).map((f) => (
              <Badge
                key={f}
                className="text-xs bg-amber-100 text-amber-800 border-amber-200"
              >
                {f}
              </Badge>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">{country.continent}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function CountryDetailView({
  country,
  onBack,
  onCityClick,
}: {
  country: Country;
  onBack: () => void;
  onCityClick: (city: string) => void;
}) {
  const [days, setDays] = useState(7);
  const [travelers, setTravelers] = useState(2);
  const [budgetStyle, setBudgetStyle] = useState<
    "budget" | "midRange" | "luxury"
  >("midRange");

  const avgBudget = 120;
  const mult = BUDGET_MULTIPLIERS[budgetStyle];
  const accomPerNight = Math.round(avgBudget * mult * 0.45);
  const foodPerDay = Math.round(avgBudget * mult * 0.25);
  const transportPerDay = Math.round(avgBudget * mult * 0.12);
  const activitiesPerDay = Math.round(avgBudget * mult * 0.18);
  const totalPerPerson =
    (accomPerNight + foodPerDay + transportPerDay + activitiesPerDay) * days;
  const grandTotal = totalPerPerson * travelers;

  // Try to find detailed world city data for the capital
  const cityData = WORLD_CITIES.find(
    (c) => c.country.toLowerCase() === country.name.toLowerCase(),
  );
  const guides = generateGuidesForCity(
    country.capital,
    country.name,
    country.continent,
  );

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -40 }}
        transition={{ duration: 0.3 }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="gap-1 text-amber-700 hover:bg-amber-100"
            data-ocid="cities.back_button"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
        </div>

        <div className="bg-gradient-to-r from-amber-400 to-yellow-300 rounded-2xl p-6 mb-6 text-amber-950">
          <div className="flex items-start gap-4">
            <span className="text-6xl">{country.flag}</span>
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-1">{country.name}</h1>
              <p className="text-amber-800 mb-3">{country.continent}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-white/40 rounded-xl p-2 text-center">
                  <p className="text-xs font-semibold uppercase tracking-wide">
                    Capital
                  </p>
                  <p className="font-bold text-sm">{country.capital}</p>
                </div>
                <div className="bg-white/40 rounded-xl p-2 text-center">
                  <p className="text-xs font-semibold uppercase tracking-wide">
                    Currency
                  </p>
                  <p className="font-bold text-sm">{country.currency}</p>
                </div>
                <div className="bg-white/40 rounded-xl p-2 text-center">
                  <p className="text-xs font-semibold uppercase tracking-wide">
                    Language
                  </p>
                  <p className="font-bold text-sm">{country.language}</p>
                </div>
                <div className="bg-white/40 rounded-xl p-2 text-center">
                  <p className="text-xs font-semibold uppercase tracking-wide">
                    Best Season
                  </p>
                  <p className="font-bold text-sm text-xs">
                    {country.bestSeason.split(",")[0]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview">
          <TabsList className="mb-6 flex flex-wrap gap-1 h-auto bg-amber-50 p-1 rounded-xl">
            <TabsTrigger
              value="overview"
              className="data-[state=active]:bg-amber-400 data-[state=active]:text-amber-950"
            >
              🗺️ Overview
            </TabsTrigger>
            <TabsTrigger
              value="states"
              className="data-[state=active]:bg-amber-400 data-[state=active]:text-amber-950"
            >
              🏙️ States & Cities
            </TabsTrigger>
            <TabsTrigger
              value="food"
              className="data-[state=active]:bg-amber-400 data-[state=active]:text-amber-950"
            >
              🍽️ Food & Cuisine
            </TabsTrigger>
            <TabsTrigger
              value="guides"
              className="data-[state=active]:bg-amber-400 data-[state=active]:text-amber-950"
            >
              👤 Local Guides
            </TabsTrigger>
            <TabsTrigger
              value="budget"
              className="data-[state=active]:bg-amber-400 data-[state=active]:text-amber-950"
            >
              💰 Budget
            </TabsTrigger>
            <TabsTrigger
              value="practical"
              className="data-[state=active]:bg-amber-400 data-[state=active]:text-amber-950"
            >
              ℹ️ Practical Info
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-amber-500" /> Top Attractions
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {(cityData?.highlights ?? country.highlights).map((h, i) => (
                    <motion.div
                      key={h}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="flex items-center gap-2 bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-xl p-3"
                    >
                      <MapPin className="h-4 w-4 text-amber-500 flex-shrink-0" />
                      <span className="text-sm font-medium">{h}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-3">
                  🏙️ Top Cities to Visit
                </h3>
                <div className="flex flex-wrap gap-2">
                  {country.topCities.map((city) => (
                    <button
                      key={city}
                      type="button"
                      onClick={() => onCityClick(city)}
                      className="px-4 py-2 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-full text-sm font-medium transition-colors border border-amber-200"
                    >
                      {city}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* States & Cities Tab */}
          <TabsContent value="states">
            <div className="space-y-6">
              {country.states.map((state) => (
                <div key={state.name}>
                  <h3 className="font-bold text-base text-amber-800 border-b border-amber-200 pb-2 mb-3 flex items-center gap-2">
                    <Globe className="h-4 w-4" /> {state.name}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {state.cities.map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => onCityClick(city)}
                        className="px-3 py-1.5 bg-white border border-amber-300 hover:bg-amber-50 hover:border-amber-500 text-sm rounded-lg transition-colors font-medium text-amber-900"
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Food & Cuisine Tab */}
          <TabsContent value="food">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {(cityData?.food
                ? cityData.food.map((f) => ({
                    name: f.name,
                    desc: f.description,
                    price: f.priceRange,
                  }))
                : country.foodSpecialties.map((f) => ({
                    name: f,
                    desc: "",
                    price: "",
                  }))
              ).map((food, i) => (
                <motion.div
                  key={food.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Card className="border-amber-200 hover:border-amber-400 hover:shadow-md transition-all h-full">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                          <ChefHat className="h-5 w-5 text-amber-600" />
                        </div>
                        <div>
                          <h4 className="font-bold text-base">{food.name}</h4>
                          {food.desc && (
                            <p className="text-sm text-muted-foreground mt-0.5">
                              {food.desc}
                            </p>
                          )}
                          {food.price && (
                            <Badge className="mt-1 text-xs bg-green-100 text-green-700 border-green-200">
                              {food.price}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Local Guides Tab */}
          <TabsContent value="guides">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {guides.map((guide, i) => (
                <motion.div
                  key={guide.name || String(i)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Card className="border-amber-200 hover:shadow-md transition-all">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-300 to-yellow-400 flex items-center justify-center text-xl flex-shrink-0">
                          <User className="h-6 w-6 text-amber-900" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="font-bold">{guide.name}</h4>
                            <Badge className="text-xs bg-green-100 text-green-700 border-green-200 gap-1">
                              <BadgeCheck className="h-3 w-3" /> Gov. Verified
                            </Badge>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {guide.license}
                          </p>
                          <SafetyStars rating={guide.rating} />
                        </div>
                      </div>
                      <div className="space-y-1 text-sm">
                        <p className="flex items-center gap-2">
                          <Phone className="h-3.5 w-3.5 text-amber-500" />
                          <span className="font-mono text-xs">
                            {guide.phone}
                          </span>
                        </p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {guide.languages.map((l: string) => (
                            <Badge
                              key={l}
                              className="text-xs bg-blue-100 text-blue-700 border-blue-200"
                            >
                              {l}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {guide.specialties.map((s: string) => (
                            <Badge
                              key={s}
                              className="text-xs bg-purple-100 text-purple-700 border-purple-200"
                            >
                              {s}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Budget Tab */}
          <TabsContent value="budget">
            <Card className="border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-amber-500" /> Trip Budget
                  Estimator
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                  <div>
                    <label className="text-sm font-medium block mb-1">
                      Days
                      <input
                        type="number"
                        min={1}
                        max={60}
                        value={days}
                        onChange={(e) => setDays(Number(e.target.value))}
                        className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400 mt-1"
                      />
                    </label>
                  </div>
                  <div>
                    <label className="text-sm font-medium block mb-1">
                      Travelers
                      <input
                        type="number"
                        min={1}
                        max={20}
                        value={travelers}
                        onChange={(e) => setTravelers(Number(e.target.value))}
                        className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400 mt-1"
                      />
                    </label>
                  </div>
                  <div>
                    <label className="text-sm font-medium block mb-1">
                      Style
                      <select
                        value={budgetStyle}
                        onChange={(e) =>
                          setBudgetStyle(
                            e.target.value as "budget" | "midRange" | "luxury",
                          )
                        }
                        className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400 bg-white"
                        data-ocid="cities.select"
                      >
                        <option value="budget">🎒 Budget</option>
                        <option value="midRange">🌟 Mid-Range</option>
                        <option value="luxury">💎 Luxury</option>
                      </select>
                    </label>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      label: "Accommodation",
                      value: accomPerNight,
                      unit: "/night",
                    },
                    { label: "Food", value: foodPerDay, unit: "/day" },
                    {
                      label: "Transport",
                      value: transportPerDay,
                      unit: "/day",
                    },
                    {
                      label: "Activities",
                      value: activitiesPerDay,
                      unit: "/day",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm text-muted-foreground">
                        {item.label}
                      </span>
                      <span className="font-semibold text-amber-700">
                        ${item.value}
                        {item.unit}
                      </span>
                    </div>
                  ))}
                  <div className="border-t border-amber-200 pt-3 flex items-center justify-between">
                    <span className="font-bold">
                      Total for {travelers} traveler{travelers > 1 ? "s" : ""} ×{" "}
                      {days} days
                    </span>
                    <span className="font-bold text-xl text-amber-600">
                      ${grandTotal.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    * Estimates based on average travel costs. Actual prices
                    vary by season and availability.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Practical Info Tab */}
          <TabsContent value="practical">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: "🏙️", label: "Capital City", value: country.capital },
                { icon: "💱", label: "Currency", value: country.currency },
                { icon: "🗣️", label: "Language", value: country.language },
                { icon: "🕐", label: "Timezone", value: country.timezone },
                { icon: "☀️", label: "Best Season", value: country.bestSeason },
                {
                  icon: "🛂",
                  label: "Visa Information",
                  value: country.visaInfo,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-amber-50 border border-amber-200 rounded-xl p-4"
                >
                  <span className="text-2xl block mb-1">{item.icon}</span>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                    {item.label}
                  </p>
                  <p className="font-semibold mt-0.5">{item.value}</p>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </motion.div>
    </AnimatePresence>
  );
}

function CityDetailView({
  city,
  onBack,
}: {
  city: WorldCity;
  onBack: () => void;
}) {
  const [days, setDays] = useState(5);
  const [travelers, setTravelers] = useState(2);
  const [budgetStyle, setBudgetStyle] = useState<
    "budget" | "midRange" | "luxury"
  >("midRange");

  const mult = BUDGET_MULTIPLIERS[budgetStyle];
  const base = city.avgDailyBudgetUSD;
  const accomPerNight = Math.round(base * mult * 0.45);
  const foodPerDay = Math.round(base * mult * 0.25);
  const transportPerDay = Math.round(base * mult * 0.12);
  const activitiesPerDay = Math.round(base * mult * 0.18);
  const totalPerPerson =
    (accomPerNight + foodPerDay + transportPerDay + activitiesPerDay) * days;
  const grandTotal = totalPerPerson * travelers;

  const guides = generateGuidesForCity(city.name, city.country, city.region);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="gap-1 text-amber-700 hover:bg-amber-100"
          data-ocid="cities.back_button"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
      </div>

      <div className="bg-gradient-to-r from-amber-400 to-yellow-300 rounded-2xl p-6 mb-6 text-amber-950">
        <div className="flex items-start gap-4">
          <span className="text-5xl">{city.name.charAt(0)}</span>
          <div className="flex-1">
            <h1 className="text-3xl font-bold">{city.name}</h1>
            <p className="text-amber-800 mb-3">
              {city.country} · {city.continent}
            </p>
            <p className="text-sm text-amber-900">{city.description}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              <Badge className="bg-white/40 text-amber-950 border-0">
                {city.language}
              </Badge>
              <Badge className="bg-white/40 text-amber-950 border-0">
                {city.currency}
              </Badge>
              <Badge className="bg-white/40 text-amber-950 border-0">
                Safety: {city.safetyRating}/5
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <Tabs defaultValue="overview">
        <TabsList className="mb-6 flex flex-wrap gap-1 h-auto bg-amber-50 p-1 rounded-xl">
          <TabsTrigger
            value="overview"
            className="data-[state=active]:bg-amber-400 data-[state=active]:text-amber-950"
          >
            🗺️ Overview
          </TabsTrigger>
          <TabsTrigger
            value="food"
            className="data-[state=active]:bg-amber-400 data-[state=active]:text-amber-950"
          >
            🍽️ Food
          </TabsTrigger>
          <TabsTrigger
            value="guides"
            className="data-[state=active]:bg-amber-400 data-[state=active]:text-amber-950"
          >
            👤 Guides
          </TabsTrigger>
          <TabsTrigger
            value="hotels"
            className="data-[state=active]:bg-amber-400 data-[state=active]:text-amber-950"
          >
            🏨 Hotels
          </TabsTrigger>
          <TabsTrigger
            value="budget"
            className="data-[state=active]:bg-amber-400 data-[state=active]:text-amber-950"
          >
            💰 Budget
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="space-y-4">
            <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-amber-500" /> Top Attractions
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {city.topAttractions.map((a, i) => (
                <div
                  key={a}
                  className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl p-3"
                >
                  <span className="w-6 h-6 rounded-full bg-amber-400 text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-sm font-medium">{a}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-center">
                <p className="text-xs text-muted-foreground">Best Season</p>
                <p className="font-bold text-sm capitalize">
                  {city.bestSeason}
                </p>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-center">
                <p className="text-xs text-muted-foreground">Budget Tier</p>
                <p className="font-bold text-sm capitalize">
                  {city.budgetTier}
                </p>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-center">
                <p className="text-xs text-muted-foreground">Safety</p>
                <SafetyStars rating={city.safetyRating} />
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-center">
                <p className="text-xs text-muted-foreground">Avg Daily</p>
                <p className="font-bold text-sm">${city.avgDailyBudgetUSD}</p>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="food">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {city.food.map((f, i) => (
              <motion.div
                key={f.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="border-amber-200 hover:border-amber-400 hover:shadow-md transition-all h-full">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                        <ChefHat className="h-5 w-5 text-amber-600" />
                      </div>
                      <div>
                        <h4 className="font-bold">{f.name}</h4>
                        <p className="text-sm text-muted-foreground mt-0.5">
                          {f.description}
                        </p>
                        <Badge className="mt-1 text-xs bg-green-100 text-green-700 border-green-200">
                          {f.priceRange}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="guides">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {guides.map((guide, i) => (
              <motion.div
                key={`guide-city-${guide.name}-${i}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <Card className="border-amber-200 hover:shadow-md transition-all">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-300 to-yellow-400 flex items-center justify-center flex-shrink-0">
                        <User className="h-6 w-6 text-amber-900" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-bold">{guide.name}</h4>
                          <Badge className="text-xs bg-green-100 text-green-700 border-green-200 gap-1">
                            <BadgeCheck className="h-3 w-3" /> Verified
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {guide.license}
                        </p>
                        <SafetyStars rating={guide.rating} />
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <p className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 text-amber-500" />
                        <span className="font-mono text-xs">{guide.phone}</span>
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {guide.languages.map((l: string) => (
                          <Badge
                            key={l}
                            className="text-xs bg-blue-100 text-blue-700 border-blue-200"
                          >
                            {l}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {guide.specialties.map((s: string) => (
                          <Badge
                            key={s}
                            className="text-xs bg-purple-100 text-purple-700 border-purple-200"
                          >
                            {s}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="hotels">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {city.hotels.map((hotel, i) => (
              <motion.div
                key={hotel.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Card className="border-amber-200 hover:shadow-md transition-all">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                        <Hotel className="h-5 w-5 text-amber-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-bold">{hotel.name}</h4>
                          <Badge className="text-xs bg-green-100 text-green-700 border-green-200 flex-shrink-0">
                            <Shield className="h-3 w-3 mr-1" /> Safe
                          </Badge>
                        </div>
                        <p className="text-amber-600 font-bold text-sm">
                          ${hotel.pricePerNight}/night
                        </p>
                        <div className="flex items-center gap-1 text-xs mt-1">
                          {["★", "★", "★", "★", "★"]
                            .slice(0, hotel.stars)
                            .map((_s, j) => (
                              <Star
                                key={`${hotel.name}-star-${j}`}
                                className="h-3 w-3 fill-amber-400 text-amber-400"
                              />
                            ))}
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {hotel.amenities.slice(0, 3).map((a) => (
                            <Badge
                              key={a}
                              className="text-xs bg-gray-100 text-gray-600 border-gray-200"
                            >
                              {a}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="budget">
          <Card className="border-amber-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-amber-500" /> Trip Budget
                Estimator for {city.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div>
                  <label className="text-sm font-medium block mb-1">
                    Days
                    <input
                      id="days2-input"
                      type="number"
                      min={1}
                      max={60}
                      value={days}
                      onChange={(e) => setDays(Number(e.target.value))}
                      className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400 mt-1"
                    />
                  </label>
                </div>
                <div>
                  <label className="text-sm font-medium block mb-1">
                    Travelers
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={travelers}
                      onChange={(e) => setTravelers(Number(e.target.value))}
                      className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-amber-400 mt-1"
                    />
                  </label>
                </div>
                <div>
                  <label className="text-sm font-medium block mb-1">
                    Style
                    <select
                      value={budgetStyle}
                      onChange={(e) =>
                        setBudgetStyle(
                          e.target.value as "budget" | "midRange" | "luxury",
                        )
                      }
                      className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:border-amber-400 mt-1"
                      data-ocid="cities.budget.select"
                    >
                      <option value="budget">🎒 Budget</option>
                      <option value="midRange">🌟 Mid-Range</option>
                      <option value="luxury">💎 Luxury</option>
                    </select>
                  </label>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  {
                    label: "Accommodation",
                    value: accomPerNight,
                    unit: "/night",
                  },
                  { label: "Food", value: foodPerDay, unit: "/day" },
                  { label: "Transport", value: transportPerDay, unit: "/day" },
                  {
                    label: "Activities",
                    value: activitiesPerDay,
                    unit: "/day",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between"
                  >
                    <span className="text-sm text-muted-foreground">
                      {item.label}
                    </span>
                    <span className="font-semibold text-amber-700">
                      ${item.value}
                      {item.unit}
                    </span>
                  </div>
                ))}
                <div className="border-t border-amber-200 pt-3 flex items-center justify-between">
                  <span className="font-bold">
                    Total for {travelers} traveler{travelers > 1 ? "s" : ""} ×{" "}
                    {days} days
                  </span>
                  <span className="font-bold text-xl text-amber-600">
                    ${grandTotal.toLocaleString()}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  * Estimates vary by season and availability.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}

type ViewState =
  | { type: "browse" }
  | { type: "country"; country: Country }
  | { type: "city"; city: WorldCity };

export function CitiesPage() {
  const { t } = useLanguage();
  const [view, setView] = useState<ViewState>({ type: "browse" });
  const [activeContinent, setActiveContinent] = useState("Europe");
  const [searchTab, setSearchTab] = useState<"browse" | "search">("browse");
  const [query, setQuery] = useState("");
  const [searchResult, setSearchResult] = useState<{
    country?: Country;
    city?: WorldCity;
    cityInCountry?: {
      country: Country;
      state: CountryState | null;
      city: string;
    };
    notFound?: boolean;
    query?: string;
  } | null>(null);

  const countriesInContinent = getCountriesByContinent(activeContinent);

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    const q = query.trim();
    if (!q) return;

    // 1. Check if it's a country
    const countryMatch = searchCountry(q);
    if (countryMatch) {
      setSearchResult({ country: countryMatch, query: q });
      return;
    }

    // 2. Check world cities detailed data
    const worldMatches = searchCities(q);
    if (worldMatches.length > 0) {
      setSearchResult({ city: worldMatches[0], query: q });
      return;
    }

    // 3. Check countriesData cities
    const cityInCountryMatch = searchByCity(q);
    if (cityInCountryMatch) {
      setSearchResult({ cityInCountry: cityInCountryMatch, query: q });
      return;
    }

    // 4. Not found — partial country match
    const words = q.split(" ");
    let nearestCountry: Country | undefined;
    for (const word of words) {
      nearestCountry = searchCountry(word);
      if (nearestCountry) break;
    }
    setSearchResult({ notFound: true, country: nearestCountry, query: q });
  };

  const handleSelectCountry = (country: Country) => {
    setView({ type: "country", country });
  };

  const handleCityClick = (cityName: string) => {
    const worldCity = WORLD_CITIES.find(
      (c) => c.name.toLowerCase() === cityName.toLowerCase(),
    );
    if (worldCity) {
      setView({ type: "city", city: worldCity });
    } else {
      // Search in search results mode
      setQuery(cityName);
      setSearchTab("search");
      setTimeout(() => handleSearch(), 50);
    }
  };

  // Render detail views
  if (view.type === "country") {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <CountryDetailView
          country={view.country}
          onBack={() => setView({ type: "browse" })}
          onCityClick={(city) => {
            const wc = WORLD_CITIES.find(
              (c) => c.name.toLowerCase() === city.toLowerCase(),
            );
            if (wc) setView({ type: "city", city: wc });
          }}
        />
      </div>
    );
  }

  if (view.type === "city") {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <CityDetailView
          city={view.city}
          onBack={() => setView({ type: "browse" })}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="font-bold text-3xl text-foreground mb-1">
          🌍 {t("cities")}
        </h1>
        <p className="text-muted-foreground">
          Browse {COUNTRIES.length}+ countries · Search any city, country, or
          attraction worldwide
        </p>
      </div>

      {/* Browse / Search Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          type="button"
          onClick={() => setSearchTab("browse")}
          data-ocid="cities.tab"
          className={`px-5 py-2 rounded-full font-medium text-sm transition-all border ${
            searchTab === "browse"
              ? "bg-amber-400 text-amber-950 border-amber-400 shadow-sm"
              : "bg-card border-border hover:border-amber-400"
          }`}
        >
          🗺️ Browse Countries
        </button>
        <button
          type="button"
          onClick={() => setSearchTab("search")}
          data-ocid="cities.search_input"
          className={`px-5 py-2 rounded-full font-medium text-sm transition-all border ${
            searchTab === "search"
              ? "bg-amber-400 text-amber-950 border-amber-400 shadow-sm"
              : "bg-card border-border hover:border-amber-400"
          }`}
        >
          🔍 Search
        </button>
      </div>

      {/* Browse Tab */}
      {searchTab === "browse" && (
        <div>
          {/* Continent Tabs */}
          <div className="flex flex-wrap gap-2 mb-6">
            {CONTINENTS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActiveContinent(c)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
                  activeContinent === c
                    ? "bg-amber-400 text-amber-950 border-amber-400"
                    : "bg-card border-border hover:border-amber-300"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {countriesInContinent.map((country, i) => (
              <motion.div
                key={country.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <CountryCard
                  country={country}
                  onClick={() => handleSelectCountry(country)}
                />
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Search Tab */}
      {searchTab === "search" && (
        <div>
          <form onSubmit={handleSearch} className="flex gap-2 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any country, city, or attraction... (e.g. Tokyo, Eiffel Tower, India)"
                className="pl-10 border-amber-300 focus:border-amber-500 h-12 text-base"
                data-ocid="cities.search_input"
              />
            </div>
            <Button
              type="submit"
              className="h-12 px-6 bg-amber-400 hover:bg-amber-500 text-amber-950 font-bold"
              data-ocid="cities.primary_button"
            >
              Search
            </Button>
          </form>

          {/* Search Results */}
          {searchResult && (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {searchResult.notFound && (
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-6">
                    <p className="font-semibold text-amber-800 mb-2">
                      We don't have detailed data for "{searchResult.query}" yet
                    </p>
                    {searchResult.country && (
                      <p className="text-sm text-muted-foreground mb-3">
                        But here's what we know about{" "}
                        {searchResult.country.name}:
                      </p>
                    )}
                    {searchResult.country && (
                      <CountryCard
                        country={searchResult.country}
                        onClick={() =>
                          handleSelectCountry(searchResult.country!)
                        }
                      />
                    )}
                  </div>
                )}

                {searchResult.country && !searchResult.notFound && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Found country:{" "}
                      <strong>{searchResult.country.name}</strong>
                    </p>
                    <CountryDetailView
                      country={searchResult.country}
                      onBack={() => setSearchResult(null)}
                      onCityClick={handleCityClick}
                    />
                  </div>
                )}

                {searchResult.city && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Showing detailed info for:{" "}
                      <strong>
                        {searchResult.city.name}, {searchResult.city.country}
                      </strong>
                    </p>
                    <CityDetailView
                      city={searchResult.city}
                      onBack={() => setSearchResult(null)}
                    />
                  </div>
                )}

                {searchResult.cityInCountry && (
                  <div>
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6">
                      <p className="font-semibold text-amber-800">
                        📍 {searchResult.cityInCountry.city}
                        {searchResult.cityInCountry.state && (
                          <span className="text-amber-600">
                            {" "}
                            · {searchResult.cityInCountry.state.name}
                          </span>
                        )}
                        <span className="text-amber-600">
                          {" "}
                          · {searchResult.cityInCountry.country.name}
                        </span>
                      </p>
                    </div>
                    <CountryDetailView
                      country={searchResult.cityInCountry.country}
                      onBack={() => setSearchResult(null)}
                      onCityClick={handleCityClick}
                    />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          )}

          {/* Suggested popular searches */}
          {!searchResult && (
            <div>
              <h3 className="font-bold text-base mb-3 text-muted-foreground">
                🔥 Popular Searches
              </h3>
              <div className="flex flex-wrap gap-2 mb-8">
                {[
                  "Paris",
                  "Tokyo",
                  "Dubai",
                  "New York",
                  "Bali",
                  "Rome",
                  "Barcelona",
                  "Istanbul",
                  "Bangkok",
                  "Sydney",
                  "Cairo",
                  "Maldives",
                ].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setQuery(s);
                      setTimeout(() => {
                        const q2 = s;
                        const country2 = searchCountry(q2);
                        if (country2) {
                          setSearchResult({ country: country2, query: q2 });
                          return;
                        }
                        const world2 = searchCities(q2);
                        if (world2.length > 0) {
                          setSearchResult({ city: world2[0], query: q2 });
                          return;
                        }
                        const city2 = searchByCity(q2);
                        if (city2) {
                          setSearchResult({ cityInCountry: city2, query: q2 });
                          return;
                        }
                        setSearchResult({ notFound: true, query: q2 });
                      }, 0);
                    }}
                    className="px-4 py-2 bg-amber-50 border border-amber-200 text-amber-800 rounded-full text-sm hover:bg-amber-100 hover:border-amber-400 transition-colors font-medium"
                  >
                    {s}
                  </button>
                ))}
              </div>

              <h3 className="font-bold text-base mb-3 text-muted-foreground">
                🌍 All Countries
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
                {COUNTRIES.map((c, i) => (
                  <motion.button
                    key={c.name}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.02 }}
                    type="button"
                    onClick={() => handleSelectCountry(c)}
                    className="flex items-center gap-2 px-3 py-2 bg-card border border-border rounded-xl hover:border-amber-400 hover:bg-amber-50 transition-all text-left"
                    data-ocid={`cities.item.${i + 1}`}
                  >
                    <span className="text-lg">{c.flag}</span>
                    <span className="text-sm font-medium truncate">
                      {c.name}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

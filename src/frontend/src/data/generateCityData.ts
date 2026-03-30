import type { WorldCity } from "./worldCities";

function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function pick<T>(arr: T[], hash: number): T {
  return arr[hash % arr.length];
}

const REGION_DATA: Record<
  string,
  {
    continent: string;
    currency: string;
    language: string;
    emoji: string;
    timezone: string;
  }
> = {
  "western-europe": {
    continent: "Europe",
    currency: "EUR",
    language: "Local European",
    emoji: "🏰",
    timezone: "CET (UTC+1)",
  },
  "eastern-europe": {
    continent: "Europe",
    currency: "Local Currency",
    language: "Local Slavic",
    emoji: "🏛️",
    timezone: "EET (UTC+2)",
  },
  "northern-europe": {
    continent: "Europe",
    currency: "Local Currency",
    language: "Nordic",
    emoji: "🌊",
    timezone: "CET (UTC+1)",
  },
  "southern-europe": {
    continent: "Europe",
    currency: "EUR",
    language: "Mediterranean",
    emoji: "🌞",
    timezone: "CET (UTC+1)",
  },
  "central-europe": {
    continent: "Europe",
    currency: "Local Currency",
    language: "Central European",
    emoji: "🏔️",
    timezone: "CET (UTC+1)",
  },
  "east-asia": {
    continent: "Asia",
    currency: "Local Currency",
    language: "East Asian",
    emoji: "⛩️",
    timezone: "UTC+8/+9",
  },
  "southeast-asia": {
    continent: "Asia",
    currency: "Local Currency",
    language: "Southeast Asian",
    emoji: "🌴",
    timezone: "UTC+7/+8",
  },
  "south-asia": {
    continent: "Asia",
    currency: "Local Currency",
    language: "South Asian",
    emoji: "🕌",
    timezone: "IST (UTC+5:30)",
  },
  "middle-east": {
    continent: "Asia",
    currency: "Local Currency",
    language: "Arabic",
    emoji: "🏜️",
    timezone: "UTC+3/+4",
  },
  "north-africa": {
    continent: "Africa",
    currency: "Local Currency",
    language: "Arabic/Berber",
    emoji: "🏺",
    timezone: "UTC+1/+2",
  },
  "east-africa": {
    continent: "Africa",
    currency: "Local Currency",
    language: "Swahili/English",
    emoji: "🦁",
    timezone: "EAT (UTC+3)",
  },
  "west-africa": {
    continent: "Africa",
    currency: "Local Currency",
    language: "French/English",
    emoji: "🌍",
    timezone: "WAT (UTC+1)",
  },
  "southern-africa": {
    continent: "Africa",
    currency: "Local Currency",
    language: "Bantu/English",
    emoji: "🏔️",
    timezone: "SAST (UTC+2)",
  },
  "north-america": {
    continent: "North America",
    currency: "USD",
    language: "English",
    emoji: "🗽",
    timezone: "EST/CST/PST",
  },
  "latin-america": {
    continent: "South America",
    currency: "Local Currency",
    language: "Spanish/Portuguese",
    emoji: "🌎",
    timezone: "UTC-3/-5",
  },
  oceania: {
    continent: "Oceania",
    currency: "AUD",
    language: "English",
    emoji: "🦘",
    timezone: "AEDT (UTC+11)",
  },
};

const REGION_DESCRIPTIONS: Record<string, string[]> = {
  "western-europe": [
    "A charming European city with centuries of history, cobbled streets, and vibrant café culture. Visitors enjoy world-class museums, beautiful architecture and excellent local cuisine.",
    "One of Europe's most welcoming cities, blending historic landmarks with modern energy. Excellent public transport, friendly locals and a thriving arts scene make it a joy to explore.",
  ],
  "east-asia": [
    "A captivating East Asian city where ancient traditions seamlessly blend with cutting-edge technology. Temples, markets and incredible street food await curious travelers.",
    "An extraordinary destination where history and modernity collide. Marvel at ancient palaces, explore bustling night markets and indulge in the region's famous cuisine.",
  ],
  "southeast-asia": [
    "A vibrant Southeast Asian city full of colour, spiritual energy and incredible street food. Beautiful temples, friendly people and exotic landscapes make it unforgettable.",
    "Lush, warm and welcoming — this Southeast Asian gem rewards visitors with stunning nature, incredible cuisine and deeply hospitable culture.",
  ],
  "south-asia": [
    "A mesmerising South Asian city of contrasts — ancient monuments beside modern bazaars, rich spices filling the air and a warmth in the people that stays with you long after you leave.",
    "One of South Asia's most culturally rich destinations. Historic monuments, fragrant food markets and vibrant street life create an experience like no other.",
  ],
  "middle-east": [
    "A fascinating Middle Eastern city where ancient culture meets modern ambition. Explore ornate mosques, bustling souks and indulge in the region's extraordinary hospitality.",
    "Steeped in millennia of history and blessed with desert sunsets, this Middle Eastern destination offers unique architecture, world-class cuisine and remarkable warmth.",
  ],
  "north-africa": [
    "A North African treasure of ancient ruins, vibrant medinas and fragrant spice markets. The blending of Berber, Arab and Mediterranean influences creates a uniquely magical atmosphere.",
  ],
  "east-africa": [
    "East Africa's wild heart — sweeping savanna landscapes, incredible wildlife and a rich tapestry of cultures. Safari adventures, local markets and warm hospitality await.",
  ],
  "north-america": [
    "A dynamic North American city with a rich cultural mix, stunning architecture and world-class dining. Outdoor adventures, vibrant neighbourhoods and friendly locals define the experience.",
  ],
  "latin-america": [
    "A passionate Latin American city of colour, music and extraordinary food. Colonial architecture, lively markets and warm-hearted locals make it one of the region's must-visit destinations.",
  ],
  oceania: [
    "A stunning Oceanian destination of golden beaches, unique wildlife and outdoor adventure. The relaxed lifestyle and spectacular natural scenery make it a dream destination.",
  ],
};

const GENERIC_FOODS: Record<
  string,
  { name: string; description: string; priceRange: string }[][]
> = {
  "east-asia": [
    [
      {
        name: "Local Noodles",
        description:
          "Handmade noodles in rich broth with local toppings — a beloved street staple",
        priceRange: "$3–$10",
      },
      {
        name: "Dim Sum",
        description:
          "Steamed and fried dumplings served in bamboo baskets — perfect for sharing",
        priceRange: "$5–$15",
      },
      {
        name: "Grilled Skewers",
        description:
          "Marinated meat and vegetables on skewers — a popular street food",
        priceRange: "$2–$6",
      },
      {
        name: "Rice Porridge",
        description:
          "Comforting congee with toppings — the classic East Asian breakfast",
        priceRange: "$2–$6",
      },
    ],
  ],
  "southeast-asia": [
    [
      {
        name: "Stir-Fried Noodles",
        description:
          "Rice noodles with local spices, vegetables and choice of protein",
        priceRange: "$2–$8",
      },
      {
        name: "Coconut Curry",
        description:
          "Fragrant coconut milk curry with local herbs and vegetables",
        priceRange: "$3–$10",
      },
      {
        name: "Fresh Spring Rolls",
        description:
          "Rice paper rolls with herbs, shrimp and sweet dipping sauce",
        priceRange: "$2–$6",
      },
      {
        name: "Tropical Fruit Platter",
        description:
          "Mango, papaya, dragon fruit and rambutan — nature's candy",
        priceRange: "$2–$5",
      },
    ],
  ],
  "south-asia": [
    [
      {
        name: "Biryani",
        description: "Aromatic slow-cooked spiced rice with meat or vegetables",
        priceRange: "$4–$12",
      },
      {
        name: "Street Chaat",
        description:
          "Tangy, crispy and spicy street snacks — a South Asian addiction",
        priceRange: "$1–$3",
      },
      {
        name: "Dal",
        description: "Slow-cooked lentils with spices and tempered with ghee",
        priceRange: "$2–$6",
      },
      {
        name: "Lassi",
        description:
          "Yoghurt drink — sweet, salty or mango-flavoured — a refreshing staple",
        priceRange: "$1–$3",
      },
    ],
  ],
  "middle-east": [
    [
      {
        name: "Mezze Platter",
        description:
          "Hummus, baba ganoush, tabbouleh and pita — the Middle Eastern spread",
        priceRange: "$8–$18",
      },
      {
        name: "Grilled Meats",
        description: "Marinated lamb and chicken kebabs with fragrant rice",
        priceRange: "$10–$25",
      },
      {
        name: "Flatbread",
        description: "Fresh-baked flatbread with za'atar and olive oil",
        priceRange: "$2–$5",
      },
      {
        name: "Baklava",
        description:
          "Layered filo pastry with nuts and honey syrup — a regional classic",
        priceRange: "$3–$8",
      },
    ],
  ],
  "western-europe": [
    [
      {
        name: "Local Cheese & Charcuterie",
        description:
          "Artisan cheeses and cured meats — a European picnic essential",
        priceRange: "$10–$25",
      },
      {
        name: "Hearty Stew",
        description:
          "Slow-cooked meat and vegetable stew — a European comfort classic",
        priceRange: "$12–$22",
      },
      {
        name: "Fresh Bread",
        description:
          "Crusty artisan bread from local bakeries — a morning ritual",
        priceRange: "$2–$5",
      },
      {
        name: "Local Wine",
        description:
          "The region produces excellent wines that pair perfectly with local food",
        priceRange: "$5–$20",
      },
    ],
  ],
  "north-africa": [
    [
      {
        name: "Tagine",
        description:
          "Slow-cooked meat or vegetable stew with North African spices",
        priceRange: "$5–$15",
      },
      {
        name: "Couscous",
        description:
          "Steamed semolina with vegetables and broth — a staple of the region",
        priceRange: "$4–$12",
      },
      {
        name: "Mint Tea",
        description:
          "Sweetened green tea poured with flair — hospitality in a glass",
        priceRange: "$1–$3",
      },
      {
        name: "Pastilla",
        description: "Flaky savoury-sweet pie with nuts and spiced meat",
        priceRange: "$8–$15",
      },
    ],
  ],
  "east-africa": [
    [
      {
        name: "Nyama Choma",
        description:
          "Charcoal-grilled meat — East Africa's ultimate social food",
        priceRange: "$8–$20",
      },
      {
        name: "Ugali",
        description:
          "Maize porridge — the East African staple served with stew and vegetables",
        priceRange: "$2–$5",
      },
      {
        name: "Mandazi",
        description:
          "Fried dough lightly spiced with cardamom — the East African doughnut",
        priceRange: "$1–$3",
      },
      {
        name: "Pilau Rice",
        description: "Spiced rice with whole spices — aromatic and satisfying",
        priceRange: "$3–$8",
      },
    ],
  ],
  "latin-america": [
    [
      {
        name: "Empanadas",
        description:
          "Stuffed pastry pockets baked or fried with local fillings",
        priceRange: "$2–$5",
      },
      {
        name: "Grilled Meats",
        description: "BBQ meats with local spices and chimichurri sauce",
        priceRange: "$12–$35",
      },
      {
        name: "Ceviche",
        description:
          "Fresh fish cured in citrus juice with chili and onion — a coastal classic",
        priceRange: "$8–$20",
      },
      {
        name: "Local Corn Dish",
        description: "Corn-based traditional dish unique to the region",
        priceRange: "$3–$8",
      },
    ],
  ],
  "north-america": [
    [
      {
        name: "BBQ",
        description:
          "Slow-smoked meats with regional sauces — America's great culinary tradition",
        priceRange: "$12–$30",
      },
      {
        name: "Burgers",
        description:
          "Juicy local burgers with regional toppings and craft beer",
        priceRange: "$10–$20",
      },
      {
        name: "Seafood",
        description:
          "Fresh local seafood prepared simply or with regional flavours",
        priceRange: "$15–$40",
      },
      {
        name: "Local Brew",
        description: "Craft beers and local spirits — a proud local tradition",
        priceRange: "$4–$10",
      },
    ],
  ],
  oceania: [
    [
      {
        name: "Seafood",
        description:
          "Ultra-fresh Pacific seafood — prawns, barramundi and local shellfish",
        priceRange: "$15–$40",
      },
      {
        name: "Flat White Coffee",
        description: "The region perfected this espresso-based coffee ritual",
        priceRange: "$4–$6",
      },
      {
        name: "Lamb",
        description:
          "Premium grass-fed local lamb — roasted or grilled to perfection",
        priceRange: "$18–$35",
      },
      {
        name: "Tropical Fruits",
        description:
          "Exotic local fruits unavailable anywhere else in the world",
        priceRange: "$3–$8",
      },
    ],
  ],
};

const BUDGET_TIERS: { tier: WorldCity["budgetTier"]; daily: number }[] = [
  { tier: "budget", daily: 45 },
  { tier: "moderate", daily: 90 },
  { tier: "expensive", daily: 150 },
  { tier: "luxury", daily: 220 },
];

const SEASONS: WorldCity["bestSeason"][] = [
  "summer",
  "winter",
  "spring",
  "autumn",
  "year-round",
];

const REGION_ATTRACTIONS: Record<string, string[]> = {
  "east-asia": [
    "Historic Temple District",
    "Night Market",
    "Ancient Palace",
    "Traditional Garden",
    "Waterfront Promenade",
    "Museum of History",
    "Local Food Street",
  ],
  "southeast-asia": [
    "Grand Temple Complex",
    "Floating Market",
    "Beach",
    "Night Bazaar",
    "Rice Terraces",
    "Traditional Village",
    "Waterfall Trek",
  ],
  "south-asia": [
    "Historic Fort",
    "Old City Bazaar",
    "Sacred Temple",
    "River Ghats",
    "Spice Market",
    "Royal Palace",
    "Local Art District",
  ],
  "middle-east": [
    "Historic Old City",
    "Central Souq",
    "Desert Experience",
    "Ancient Ruins",
    "Grand Mosque",
    "Museum of Islamic Art",
    "Waterfront Corniche",
  ],
  "north-africa": [
    "Ancient Medina",
    "Desert Safari",
    "Ruins Site",
    "Spice Market",
    "Local Hammam",
    "Historic Kasba",
    "Coastal Fortress",
  ],
  "western-europe": [
    "Old Town Square",
    "Cathedral",
    "National Museum",
    "Royal Palace",
    "City Park",
    "Local Market",
    "Art Gallery",
  ],
  "eastern-europe": [
    "Medieval Castle",
    "Old Town",
    "Cathedral",
    "Museum District",
    "Town Square",
    "Historic Bridge",
    "Fortress",
  ],
  "north-america": [
    "Downtown District",
    "Natural Park",
    "Local Museum",
    "Waterfront",
    "Historic Quarter",
    "Food Market",
    "Art District",
  ],
  "latin-america": [
    "Colonial Old Town",
    "Cathedral",
    "Central Plaza",
    "Archaeological Site",
    "Local Market",
    "Natural Reserve",
    "Coastal Promenade",
  ],
  "east-africa": [
    "National Park",
    "Maasai Village",
    "Wildlife Conservancy",
    "Local Market",
    "Historic Fort",
    "Botanical Garden",
    "Rift Valley Viewpoint",
  ],
  "southern-africa": [
    "Game Reserve",
    "Cape Point",
    "Historic Museum",
    "Waterfront",
    "Wine Estate",
    "Nature Reserve",
    "Historic Neighbourhood",
  ],
  oceania: [
    "National Park",
    "Beach",
    "Harbour",
    "Local Market",
    "Art Gallery",
    "Wildlife Sanctuary",
    "Scenic Drive",
  ],
};

const SAFETY_RATINGS = [3, 3, 4, 4, 4, 5];

export function generateCityForQuery(query: string, country = ""): WorldCity {
  const key = (query + country).toLowerCase();
  const h = hashStr(key);

  // Determine region based on country keywords or hash
  const regionKeys = Object.keys(REGION_DATA);
  const countryLower = country.toLowerCase();
  let region = regionKeys[h % regionKeys.length];

  // Try to infer region from common country names
  if (/japan|china|korea|taiwan|hong.?kong|mongolia/.test(countryLower))
    region = "east-asia";
  else if (
    /thailand|vietnam|indonesia|malaysia|philippines|cambodia|myanmar|laos|singapore/.test(
      countryLower,
    )
  )
    region = "southeast-asia";
  else if (/india|pakistan|bangladesh|nepal|sri.?lanka/.test(countryLower))
    region = "south-asia";
  else if (
    /saudi|uae|emirates|iran|iraq|jordan|lebanon|syria|oman|qatar|kuwait|bahrain|yemen/.test(
      countryLower,
    )
  )
    region = "middle-east";
  else if (/egypt|morocco|algeria|tunisia|libya/.test(countryLower))
    region = "north-africa";
  else if (
    /kenya|tanzania|ethiopia|uganda|rwanda|somalia|eritrea/.test(countryLower)
  )
    region = "east-africa";
  else if (
    /south.?africa|zimbabwe|mozambique|zambia|botswana|namibia/.test(
      countryLower,
    )
  )
    region = "southern-africa";
  else if (/nigeria|ghana|senegal|ivory|cameroon|mali/.test(countryLower))
    region = "west-africa";
  else if (/france|spain|italy|portugal|greece/.test(countryLower))
    region = "southern-europe";
  else if (
    /germany|austria|switzerland|belgium|netherlands|luxembourg/.test(
      countryLower,
    )
  )
    region = "western-europe";
  else if (/sweden|norway|denmark|finland|iceland/.test(countryLower))
    region = "northern-europe";
  else if (
    /poland|czech|hungary|romania|bulgaria|croatia|serbia|ukraine/.test(
      countryLower,
    )
  )
    region = "eastern-europe";
  else if (/usa|united.?states|canada|mexico/.test(countryLower))
    region = "north-america";
  else if (
    /brazil|argentina|chile|colombia|peru|venezuela|ecuador|bolivia|paraguay|uruguay/.test(
      countryLower,
    )
  )
    region = "latin-america";
  else if (/australia|new.?zealand|fiji|papua/.test(countryLower))
    region = "oceania";

  const regionInfo = REGION_DATA[region] || REGION_DATA["western-europe"];
  const descs =
    REGION_DESCRIPTIONS[region] || REGION_DESCRIPTIONS["western-europe"];
  const description = pick(descs, h);
  const foods = GENERIC_FOODS[region] || GENERIC_FOODS["western-europe"];
  const food = foods[h % foods.length];
  const attractions =
    REGION_ATTRACTIONS[region] || REGION_ATTRACTIONS["western-europe"];

  // Pick 5 attractions deterministically
  const topAttractions = attractions.slice(0, 5).map((a, i) => {
    const _variants = [`${query} ${a}`, `Historic ${a}`, `${a} of ${query}`];
    return i === 0 ? `${query} ${a}` : a;
  });

  const budgetEntry = BUDGET_TIERS[h % BUDGET_TIERS.length];
  const season = SEASONS[h % SEASONS.length];
  const safetyRating = SAFETY_RATINGS[h % SAFETY_RATINGS.length];

  return {
    name: query,
    country: country || regionInfo.continent,
    continent: regionInfo.continent,
    region,
    emoji: regionInfo.emoji,
    description,
    highlights: topAttractions,
    food,
    bestSeason: season,
    budgetTier: budgetEntry.tier,
    avgDailyBudgetUSD: budgetEntry.daily,
    currency: regionInfo.currency,
    language: regionInfo.language,
    timezone: regionInfo.timezone,
    safetyRating,
    topAttractions,
    hotels: [
      {
        name: `${query} Grand Hotel`,
        stars: 5,
        pricePerNight: budgetEntry.daily * 3,
        amenities: ["Pool", "Spa", "Restaurant", "Free WiFi", "Concierge"],
      },
      {
        name: `${query} City Inn`,
        stars: 3,
        pricePerNight: budgetEntry.daily,
        amenities: ["Free WiFi", "Restaurant", "24h Reception"],
      },
      {
        name: `${query} Budget Stay`,
        stars: 2,
        pricePerNight: Math.round(budgetEntry.daily * 0.4),
        amenities: ["Free WiFi", "Shared Kitchen", "Luggage Storage"],
      },
    ],
  };
}

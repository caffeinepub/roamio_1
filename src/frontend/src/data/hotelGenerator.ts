export interface GeneratedHotel {
  id: string;
  name: string;
  city: string;
  country: string;
  address: string;
  pricePerNight: number;
  rating: number;
  reviewCount: number;
  amenities: string[];
  category: string;
  verified: boolean;
  description: string;
  emoji: string;
}

function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function pick<T>(arr: T[], n: number): T {
  return arr[Math.abs(n) % arr.length];
}

const HOTEL_PATTERNS: Record<string, (city: string, h: number) => string> = {
  france: (city, h) => {
    const adj = pick(
      ["Grand", "Belle", "Lumière", "Royal", "Château", "Élégant"],
      h,
    );
    const noun = pick(["Hôtel", "Résidence", "Maison", "Palais"], h * 3);
    return `${noun} ${adj} ${city}`;
  },
  japan: (_city, h) => {
    const prefix = pick(
      ["Sakura", "Fuji", "Zen", "Kyoto", "Shinjuku", "Midori", "Hana", "Yuki"],
      h,
    );
    const suffix = pick(
      [
        "Palace Hotel",
        "Bay Inn",
        "Garden Resort",
        "Grand Hotel",
        "Ryokan",
        "Suites",
      ],
      h * 5,
    );
    return `${prefix} ${suffix}`;
  },
  "middle-east": (_city, h) => {
    const prefix = pick(
      ["Al", "Dubai", "Emirates", "Pearl", "Golden", "Desert"],
      h,
    );
    const suffix = pick(
      [
        "Palace Hotel",
        "Grand Resort",
        "Luxury Suites",
        "Royal Hotel",
        "Tower Hotel",
      ],
      h * 3,
    );
    return `${prefix} ${suffix}`;
  },
  india: (city, h) => {
    const prefix = pick(
      ["The", "Royal", "Heritage", "Taj", "Regal", "Mahal"],
      h,
    );
    const suffix = pick(
      [
        "Palace Hotel",
        "Heritage Inn",
        "Grand Hotel",
        "Retreat",
        "Suites",
        "Court",
      ],
      h * 7,
    );
    return `${prefix} ${city} ${suffix}`;
  },
  uk: (city, h) => {
    const prefix = pick(
      ["The", "Grand", "Royal", "Crown", "Victoria", "Mayfair"],
      h,
    );
    const suffix = pick(
      ["Hotel", "Arms", "Inn", "Lodge", "Manor", "House"],
      h * 5,
    );
    return `${prefix} ${city} ${suffix}`;
  },
  italy: (_city, h) => {
    const prefix = pick(
      ["Hotel", "Palazzo", "Villa", "Albergo", "La Residenza"],
      h,
    );
    const suffix = pick(
      ["Medici", "Roma", "Bella", "Venezia", "Colosseo", "Arte", "Sole"],
      h * 3,
    );
    return `${prefix} ${suffix}`;
  },
  spain: (city, h) => {
    const prefix = pick(["Hotel", "Casa", "Palacio", "Hotel", "Villa"], h);
    const suffix = pick(
      ["Real", "España", "Sol", "Dorado", "Playa", "Gran", "Luna"],
      h * 3,
    );
    return `${prefix} ${suffix} ${city}`;
  },
  usa: (city, h) => {
    const prefix = pick(
      ["The", "Grand", "Marriott", "Hilton", "Plaza", "Metro", "Skyline"],
      h,
    );
    const suffix = pick(
      ["Hotel", "Inn", "Suites", "Resort", "Tower", "Lodge"],
      h * 5,
    );
    return `${prefix} ${city} ${suffix}`;
  },
  generic: (city, h) => {
    const prefix = pick(
      [
        "The",
        "Grand",
        "Royal",
        "Imperial",
        "Central",
        "Park",
        "City",
        "Golden",
      ],
      h,
    );
    const suffix = pick(
      ["Hotel", "Inn", "Suites", "Resort", "Palace", "Lodge", "Grand"],
      h * 5,
    );
    return `${prefix} ${city} ${suffix}`;
  },
};

function detectRegion(country: string): string {
  const c = country.toLowerCase();
  if (["france", "monaco"].some((k) => c.includes(k))) return "france";
  if (["japan"].some((k) => c.includes(k))) return "japan";
  if (
    ["uae", "dubai", "saudi", "qatar", "oman", "kuwait", "bahrain"].some((k) =>
      c.includes(k),
    )
  )
    return "middle-east";
  if (["india", "nepal", "sri lanka"].some((k) => c.includes(k)))
    return "india";
  if (
    ["united kingdom", "england", "scotland", "wales", "uk"].some((k) =>
      c.includes(k),
    )
  )
    return "uk";
  if (["italy"].some((k) => c.includes(k))) return "italy";
  if (["spain"].some((k) => c.includes(k))) return "spain";
  if (["united states", "usa", "america"].some((k) => c.includes(k)))
    return "usa";
  return "generic";
}

const AMENITY_POOLS = [
  [
    "Free WiFi",
    "Swimming Pool",
    "Spa",
    "Fitness Center",
    "Restaurant",
    "Room Service",
    "Concierge",
  ],
  [
    "Free WiFi",
    "Airport Shuttle",
    "24/7 Front Desk",
    "Breakfast Included",
    "Bar",
    "Business Center",
  ],
  [
    "Free WiFi",
    "Rooftop Pool",
    "Spa & Wellness",
    "Fine Dining",
    "Butler Service",
    "Private Beach",
  ],
  [
    "Free WiFi",
    "Parking",
    "Breakfast Included",
    "Meeting Rooms",
    "Laundry",
    "AC",
  ],
  ["Free WiFi", "Garden", "Restaurant", "Terrace", "Bike Rental", "Tours Desk"],
];

const CATEGORIES = ["Budget", "Mid-Range", "Luxury", "Boutique"];
const CATEGORY_PRICE_RANGES: Record<string, [number, number]> = {
  Budget: [35, 80],
  "Mid-Range": [85, 200],
  Luxury: [220, 600],
  Boutique: [120, 280],
};

const DESCRIPTIONS = [
  (name: string, city: string) =>
    `${name} offers a perfect blend of comfort and convenience in the heart of ${city}. Guests enjoy modern amenities and easy access to top attractions.`,
  (name: string, city: string) =>
    `Experience the best of ${city} at ${name}. Our dedicated staff ensures a memorable stay with personalised service and world-class facilities.`,
  (name: string, city: string) =>
    `Nestled in a prime location in ${city}, ${name} is a haven for travellers seeking relaxation and adventure. Highly rated for cleanliness and hospitality.`,
  (name: string, city: string) =>
    `${name} stands as one of ${city}'s finest accommodations. With stunning views and impeccable service, it's the ideal base for exploring the city.`,
  (name: string, city: string) =>
    `A government-verified safe property, ${name} welcomes guests from around the world to the vibrant city of ${city}. Award-winning service and superb comfort.`,
];

const EMOJIS = ["🏨", "🏰", "🌟", "🏩", "🛎️", "🌴", "🏖️", "🗼"];

export function generateHotelsForCity(
  city: string,
  country: string,
): GeneratedHotel[] {
  const region = detectRegion(country);
  const nameFn = HOTEL_PATTERNS[region] || HOTEL_PATTERNS.generic;
  const hotels: GeneratedHotel[] = [];
  const count = 6 + (hashStr(`${city}-${country}`) % 3); // 6-8 hotels

  for (let i = 0; i < count; i++) {
    const h = hashStr(`${city}-${country}-hotel-${i}`);
    const name = nameFn(city, h + i * 13);
    const category = pick(CATEGORIES, h + i * 7);
    const [minP, maxP] = CATEGORY_PRICE_RANGES[category];
    const price = minP + (h % (maxP - minP));
    const rating = 3.5 + Math.round((h % 15) / 10) * 0.1 + (i < 3 ? 0.5 : 0);
    const clampedRating = Math.min(5.0, Math.max(3.5, rating));
    const amenityPool = pick(AMENITY_POOLS, h);
    const amenityCount = 4 + (h % 3);
    const amenities = amenityPool.slice(0, amenityCount);
    const description = pick(DESCRIPTIONS, h)(name, city);
    const streetNum = 1 + (h % 200);
    const streets = [
      "Main Street",
      "King's Road",
      "Grand Avenue",
      "Central Boulevard",
      "High Street",
      "Park Lane",
      "Victoria Road",
      "Palace Row",
    ];
    const street = pick(streets, h * 3);
    const address = `${streetNum} ${street}, ${city}`;
    const emoji = pick(EMOJIS, h);
    const reviewCount = 40 + (h % 960);

    hotels.push({
      id: `gen-${city}-${i}`,
      name,
      city,
      country,
      address,
      pricePerNight: price,
      rating: Math.round(clampedRating * 10) / 10,
      reviewCount,
      amenities,
      category,
      verified: h % 5 !== 0,
      description,
      emoji,
    });
  }

  return hotels;
}

export interface WorldCity {
  name: string;
  country: string;
  continent: string;
  region: string;
  emoji: string;
  description: string;
  highlights: string[];
  food: { name: string; description: string; priceRange: string }[];
  bestSeason: "summer" | "winter" | "spring" | "autumn" | "year-round";
  budgetTier: "budget" | "moderate" | "expensive" | "luxury";
  avgDailyBudgetUSD: number;
  currency: string;
  language: string;
  timezone: string;
  safetyRating: number;
  topAttractions: string[];
  hotels: {
    name: string;
    stars: number;
    pricePerNight: number;
    amenities: string[];
  }[];
}

export const WORLD_CITIES: WorldCity[] = [
  {
    name: "Paris",
    country: "France",
    continent: "Europe",
    region: "western-europe",
    emoji: "🗼",
    description:
      "The City of Light dazzles visitors with its iconic Eiffel Tower, world-class art museums, charming cafés, and romantic Seine River. Paris blends timeless elegance with a vibrant modern culture.",
    highlights: [
      "Eiffel Tower",
      "Louvre Museum",
      "Notre-Dame Cathedral",
      "Champs-Élysées",
      "Montmartre",
      "Versailles Palace",
      "Musée d'Orsay",
    ],
    food: [
      {
        name: "Croissant",
        description:
          "Buttery, flaky pastry best enjoyed fresh from a boulangerie",
        priceRange: "$1–$3",
      },
      {
        name: "Crêpes",
        description:
          "Thin pancakes with sweet or savory fillings, a French street staple",
        priceRange: "$4–$8",
      },
      {
        name: "Boeuf Bourguignon",
        description:
          "Slow-braised beef in Burgundy wine with mushrooms and pearl onions",
        priceRange: "$18–$35",
      },
      {
        name: "Escargots",
        description:
          "Snails baked in garlic-herb butter — a classic French delicacy",
        priceRange: "$12–$20",
      },
      {
        name: "Crème Brûlée",
        description: "Custard with a caramelised sugar crust, elegant and rich",
        priceRange: "$8–$14",
      },
    ],
    bestSeason: "spring",
    budgetTier: "expensive",
    avgDailyBudgetUSD: 180,
    currency: "EUR",
    language: "French",
    timezone: "CET (UTC+1)",
    safetyRating: 4,
    topAttractions: [
      "Eiffel Tower",
      "Louvre Museum",
      "Notre-Dame",
      "Palace of Versailles",
      "Montmartre",
    ],
    hotels: [
      {
        name: "Hotel du Louvre",
        stars: 5,
        pricePerNight: 450,
        amenities: ["Spa", "Restaurant", "Concierge", "Free WiFi"],
      },
      {
        name: "Citadines Saint-Germain",
        stars: 4,
        pricePerNight: 220,
        amenities: ["Free WiFi", "Kitchen", "Laundry"],
      },
      {
        name: "Generator Paris",
        stars: 3,
        pricePerNight: 80,
        amenities: ["Free WiFi", "Bar", "Luggage Storage"],
      },
    ],
  },
  {
    name: "Tokyo",
    country: "Japan",
    continent: "Asia",
    region: "east-asia",
    emoji: "🗾",
    description:
      "Tokyo is a breathtaking fusion of ultramodern and traditional — from neon-lit skyscrapers in Shinjuku to ancient temples in Asakusa. One of the world's safest and most efficient cities.",
    highlights: [
      "Shibuya Crossing",
      "Senso-ji Temple",
      "Shinjuku Gyoen",
      "Tsukiji Fish Market",
      "Akihabara",
      "Tokyo Tower",
      "Harajuku",
    ],
    food: [
      {
        name: "Sushi",
        description:
          "Fresh raw fish on seasoned rice, perfected over centuries in Tokyo",
        priceRange: "$5–$80",
      },
      {
        name: "Ramen",
        description:
          "Rich noodle soup in pork, chicken or miso broth, a Japanese comfort food",
        priceRange: "$8–$15",
      },
      {
        name: "Tempura",
        description: "Lightly battered and deep-fried seafood and vegetables",
        priceRange: "$15–$40",
      },
      {
        name: "Yakitori",
        description:
          "Grilled skewered chicken with tare sauce — best enjoyed at an izakaya",
        priceRange: "$10–$25",
      },
      {
        name: "Matcha Desserts",
        description: "Green tea ice cream, cakes and parfaits unique to Japan",
        priceRange: "$5–$12",
      },
    ],
    bestSeason: "spring",
    budgetTier: "expensive",
    avgDailyBudgetUSD: 160,
    currency: "JPY",
    language: "Japanese",
    timezone: "JST (UTC+9)",
    safetyRating: 5,
    topAttractions: [
      "Senso-ji Temple",
      "Shibuya Crossing",
      "Tokyo Skytree",
      "Shinjuku",
      "Akihabara",
    ],
    hotels: [
      {
        name: "Park Hyatt Tokyo",
        stars: 5,
        pricePerNight: 600,
        amenities: ["Spa", "Pool", "Multiple Restaurants", "Concierge"],
      },
      {
        name: "ANA InterContinental",
        stars: 4,
        pricePerNight: 280,
        amenities: ["Free WiFi", "Restaurant", "Fitness Center"],
      },
      {
        name: "Shinjuku Granbell Hotel",
        stars: 3,
        pricePerNight: 110,
        amenities: ["Free WiFi", "Bar", "Great Location"],
      },
    ],
  },
  {
    name: "London",
    country: "United Kingdom",
    continent: "Europe",
    region: "western-europe",
    emoji: "🎡",
    description:
      "London is a global metropolis where royal history meets cutting-edge culture. From Buckingham Palace to the Tate Modern, the city offers world-class museums, theatre, food, and parks.",
    highlights: [
      "Buckingham Palace",
      "Tower of London",
      "Big Ben",
      "British Museum",
      "London Eye",
      "Hyde Park",
      "Covent Garden",
    ],
    food: [
      {
        name: "Fish and Chips",
        description:
          "Battered fried fish with chunky chips — the quintessential British meal",
        priceRange: "$8–$18",
      },
      {
        name: "Sunday Roast",
        description:
          "Roast meat with Yorkshire pudding, roast potatoes and gravy",
        priceRange: "$15–$30",
      },
      {
        name: "Afternoon Tea",
        description:
          "Scones, finger sandwiches and cakes with fine teas — a British tradition",
        priceRange: "$30–$80",
      },
      {
        name: "Chicken Tikka Masala",
        description:
          "Britain's unofficial national dish — creamy spiced chicken curry",
        priceRange: "$12–$22",
      },
      {
        name: "Eton Mess",
        description: "A dessert of strawberries, cream and crushed meringue",
        priceRange: "$7–$12",
      },
    ],
    bestSeason: "summer",
    budgetTier: "expensive",
    avgDailyBudgetUSD: 190,
    currency: "GBP",
    language: "English",
    timezone: "GMT (UTC+0)",
    safetyRating: 4,
    topAttractions: [
      "Tower of London",
      "Buckingham Palace",
      "British Museum",
      "Big Ben",
      "London Eye",
    ],
    hotels: [
      {
        name: "The Savoy",
        stars: 5,
        pricePerNight: 700,
        amenities: ["Spa", "Restaurant", "River View", "Concierge"],
      },
      {
        name: "citizenM Tower of London",
        stars: 4,
        pricePerNight: 200,
        amenities: ["Free WiFi", "Bar", "Great Location"],
      },
      {
        name: "Generator London",
        stars: 3,
        pricePerNight: 60,
        amenities: ["Free WiFi", "Bar", "Social Spaces"],
      },
    ],
  },
  {
    name: "Dubai",
    country: "UAE",
    continent: "Asia",
    region: "middle-east",
    emoji: "🏙️",
    description:
      "Dubai is the jewel of the Middle East — a dazzling desert city of record-breaking skyscrapers, luxury malls, golden beaches, and desert adventures. It's a city where the impossible becomes reality.",
    highlights: [
      "Burj Khalifa",
      "Dubai Mall",
      "Palm Jumeirah",
      "Dubai Creek",
      "Desert Safari",
      "Burj Al Arab",
      "Dubai Marina",
    ],
    food: [
      {
        name: "Shawarma",
        description:
          "Spiced meat in flatbread with garlic sauce — Dubai's beloved street food",
        priceRange: "$3–$7",
      },
      {
        name: "Al Harees",
        description:
          "Slow-cooked wheat and meat porridge — a traditional Emirati dish",
        priceRange: "$10–$20",
      },
      {
        name: "Luqaimat",
        description:
          "Sweet deep-fried dumplings drizzled with date syrup and sesame",
        priceRange: "$4–$8",
      },
      {
        name: "Camel Meat",
        description:
          "Grilled camel — a unique local delicacy served in traditional restaurants",
        priceRange: "$20–$40",
      },
      {
        name: "Umm Ali",
        description:
          "An Egyptian-origin bread pudding with nuts, raisins and cream",
        priceRange: "$8–$15",
      },
    ],
    bestSeason: "winter",
    budgetTier: "luxury",
    avgDailyBudgetUSD: 250,
    currency: "AED",
    language: "Arabic",
    timezone: "GST (UTC+4)",
    safetyRating: 5,
    topAttractions: [
      "Burj Khalifa",
      "Dubai Mall",
      "Desert Safari",
      "Palm Jumeirah",
      "Gold Souk",
    ],
    hotels: [
      {
        name: "Burj Al Arab",
        stars: 5,
        pricePerNight: 1500,
        amenities: [
          "Private Beach",
          "Helipad",
          "Butler Service",
          "Multiple Restaurants",
        ],
      },
      {
        name: "JW Marriott Marina",
        stars: 5,
        pricePerNight: 400,
        amenities: ["Pool", "Spa", "Beach Access", "Free WiFi"],
      },
      {
        name: "Rove Downtown",
        stars: 3,
        pricePerNight: 100,
        amenities: ["Pool", "Free WiFi", "Gym", "Near Metro"],
      },
    ],
  },
  {
    name: "New York",
    country: "USA",
    continent: "North America",
    region: "north-america",
    emoji: "🗽",
    description:
      "The Big Apple never sleeps. New York City is the world's cultural capital — Times Square, Central Park, world-class museums, Broadway shows, and a food scene representing every nation on earth.",
    highlights: [
      "Statue of Liberty",
      "Central Park",
      "Times Square",
      "Brooklyn Bridge",
      "Metropolitan Museum",
      "Empire State Building",
      "High Line",
    ],
    food: [
      {
        name: "New York Pizza",
        description:
          "Foldable thin-crust slices with classic tomato and mozzarella",
        priceRange: "$3–$5",
      },
      {
        name: "NYC Bagel",
        description:
          "Dense, chewy bagels with cream cheese or lox — a morning staple",
        priceRange: "$4–$10",
      },
      {
        name: "Pastrami on Rye",
        description:
          "Thick-cut smoked pastrami on rye bread from a classic deli",
        priceRange: "$15–$25",
      },
      {
        name: "Cheesecake",
        description:
          "New York-style cheesecake is dense, creamy and absolutely iconic",
        priceRange: "$7–$12",
      },
      {
        name: "Hot Dog",
        description:
          "Street cart hot dogs are an NYC institution — simple and satisfying",
        priceRange: "$2–$5",
      },
    ],
    bestSeason: "autumn",
    budgetTier: "expensive",
    avgDailyBudgetUSD: 200,
    currency: "USD",
    language: "English",
    timezone: "EST (UTC-5)",
    safetyRating: 4,
    topAttractions: [
      "Statue of Liberty",
      "Central Park",
      "Times Square",
      "Empire State Building",
      "MoMA",
    ],
    hotels: [
      {
        name: "The Plaza Hotel",
        stars: 5,
        pricePerNight: 800,
        amenities: ["Spa", "Concierge", "Restaurant", "Central Park View"],
      },
      {
        name: "Marriott Marquis Times Square",
        stars: 4,
        pricePerNight: 350,
        amenities: ["Pool", "Gym", "Free WiFi", "Restaurant"],
      },
      {
        name: "Pod 51 Hotel",
        stars: 2,
        pricePerNight: 120,
        amenities: ["Free WiFi", "Rooftop", "Great Location"],
      },
    ],
  },
  {
    name: "Rome",
    country: "Italy",
    continent: "Europe",
    region: "southern-europe",
    emoji: "🏛️",
    description:
      "Rome is an open-air museum — the Colosseum, Vatican, Trevi Fountain and ancient Forum stand alongside vibrant trattorias, gelaterias and piazzas. The Eternal City rewards every visitor.",
    highlights: [
      "Colosseum",
      "Vatican Museums",
      "Trevi Fountain",
      "Roman Forum",
      "Pantheon",
      "Borghese Gallery",
      "Trastevere",
    ],
    food: [
      {
        name: "Cacio e Pepe",
        description:
          "Rome's signature pasta with just pecorino cheese and black pepper",
        priceRange: "$12–$22",
      },
      {
        name: "Supplì",
        description:
          "Fried rice balls filled with mozzarella and tomato — a Roman street snack",
        priceRange: "$2–$4",
      },
      {
        name: "Carbonara",
        description:
          "Pasta with eggs, guanciale and pecorino — no cream, ever!",
        priceRange: "$12–$22",
      },
      {
        name: "Gelato",
        description:
          "Italian ice cream — denser, creamier and more flavorful than regular ice cream",
        priceRange: "$3–$6",
      },
      {
        name: "Porchetta",
        description: "Slow-roasted herb-stuffed pork, served in a crusty roll",
        priceRange: "$5–$10",
      },
    ],
    bestSeason: "spring",
    budgetTier: "moderate",
    avgDailyBudgetUSD: 130,
    currency: "EUR",
    language: "Italian",
    timezone: "CET (UTC+1)",
    safetyRating: 4,
    topAttractions: [
      "Colosseum",
      "Vatican City",
      "Trevi Fountain",
      "Pantheon",
      "Roman Forum",
    ],
    hotels: [
      {
        name: "Hotel de Russie",
        stars: 5,
        pricePerNight: 600,
        amenities: ["Garden", "Spa", "Restaurant", "Free WiFi"],
      },
      {
        name: "Hotel Campo de' Fiori",
        stars: 4,
        pricePerNight: 180,
        amenities: ["Rooftop Terrace", "Free WiFi", "Bar"],
      },
      {
        name: "The Beehive",
        stars: 2,
        pricePerNight: 50,
        amenities: ["Free WiFi", "Garden", "Near Station"],
      },
    ],
  },
  {
    name: "Barcelona",
    country: "Spain",
    continent: "Europe",
    region: "southern-europe",
    emoji: "🏖️",
    description:
      "Barcelona is Gaudí's city — an extraordinary blend of surreal architecture, sandy beaches, tapas culture and electric nightlife. The capital of Catalonia is one of Europe's most vibrant destinations.",
    highlights: [
      "Sagrada Família",
      "Park Güell",
      "La Rambla",
      "Casa Batlló",
      "Gothic Quarter",
      "Barceloneta Beach",
      "Camp Nou",
    ],
    food: [
      {
        name: "Pa amb Tomàquet",
        description:
          "Bread rubbed with tomato and olive oil — Catalonia's simplest pleasure",
        priceRange: "$3–$6",
      },
      {
        name: "Patatas Bravas",
        description: "Crispy fried potatoes with spicy tomato or aioli sauce",
        priceRange: "$5–$9",
      },
      {
        name: "Jamón Ibérico",
        description:
          "Thinly sliced acorn-fed cured ham — Spain's finest delicacy",
        priceRange: "$15–$30",
      },
      {
        name: "Paella",
        description:
          "Saffron rice with seafood or meat — best enjoyed near the beach",
        priceRange: "$15–$35",
      },
      {
        name: "Crema Catalana",
        description:
          "Catalonia's version of crème brûlée with citrus and cinnamon",
        priceRange: "$6–$12",
      },
    ],
    bestSeason: "summer",
    budgetTier: "moderate",
    avgDailyBudgetUSD: 120,
    currency: "EUR",
    language: "Spanish/Catalan",
    timezone: "CET (UTC+1)",
    safetyRating: 4,
    topAttractions: [
      "Sagrada Família",
      "Park Güell",
      "Casa Batlló",
      "Gothic Quarter",
      "La Barceloneta",
    ],
    hotels: [
      {
        name: "W Barcelona",
        stars: 5,
        pricePerNight: 500,
        amenities: ["Beach Access", "Spa", "Pool", "Restaurant"],
      },
      {
        name: "Hotel Arts Barcelona",
        stars: 5,
        pricePerNight: 400,
        amenities: ["Pool", "Spa", "Sea View", "Free WiFi"],
      },
      {
        name: "Generator Barcelona",
        stars: 3,
        pricePerNight: 70,
        amenities: ["Pool", "Bar", "Free WiFi", "Social Spaces"],
      },
    ],
  },
  {
    name: "Bangkok",
    country: "Thailand",
    continent: "Asia",
    region: "southeast-asia",
    emoji: "🛕",
    description:
      "Bangkok is an assault on the senses in the best way — ornate golden temples beside chaotic street markets, tuk-tuks weaving through traffic, and world-class street food on every corner. Vibrant, affordable and unforgettable.",
    highlights: [
      "Grand Palace",
      "Wat Pho",
      "Chatuchak Market",
      "Khao San Road",
      "Chao Phraya River",
      "Jim Thompson House",
      "Lumpini Park",
    ],
    food: [
      {
        name: "Pad Thai",
        description:
          "Stir-fried rice noodles with shrimp, peanuts, egg and lime",
        priceRange: "$2–$8",
      },
      {
        name: "Tom Yum Goong",
        description: "Spicy and sour shrimp soup with lemongrass and galangal",
        priceRange: "$4–$12",
      },
      {
        name: "Mango Sticky Rice",
        description: "Sweet glutinous rice with fresh mango and coconut cream",
        priceRange: "$2–$5",
      },
      {
        name: "Som Tum",
        description:
          "Green papaya salad with chili, fish sauce, lime and peanuts",
        priceRange: "$2–$6",
      },
      {
        name: "Massaman Curry",
        description:
          "Mild, rich coconut curry with potatoes and peanuts — Persian-influenced",
        priceRange: "$4–$12",
      },
    ],
    bestSeason: "winter",
    budgetTier: "budget",
    avgDailyBudgetUSD: 60,
    currency: "THB",
    language: "Thai",
    timezone: "ICT (UTC+7)",
    safetyRating: 4,
    topAttractions: [
      "Grand Palace",
      "Wat Arun",
      "Chatuchak Market",
      "Floating Markets",
      "Khao San Road",
    ],
    hotels: [
      {
        name: "Mandarin Oriental Bangkok",
        stars: 5,
        pricePerNight: 400,
        amenities: ["River View", "Spa", "Pool", "Multiple Restaurants"],
      },
      {
        name: "Novotel Bangkok Sukhumvit",
        stars: 4,
        pricePerNight: 120,
        amenities: ["Pool", "Gym", "Free WiFi", "Restaurant"],
      },
      {
        name: "Lub d Bangkok Silom",
        stars: 3,
        pricePerNight: 30,
        amenities: ["Free WiFi", "Bar", "Social Areas"],
      },
    ],
  },
  {
    name: "Cairo",
    country: "Egypt",
    continent: "Africa",
    region: "north-africa",
    emoji: "🏺",
    description:
      "Cairo is where ancient civilisation meets bustling modern life. The Great Pyramids of Giza stand just outside the city, while the Egyptian Museum houses millennia of treasures. The Nile flows through it all.",
    highlights: [
      "Pyramids of Giza",
      "Sphinx",
      "Egyptian Museum",
      "Khan el-Khalili Bazaar",
      "Nile Cruise",
      "Islamic Cairo",
      "Coptic Cairo",
    ],
    food: [
      {
        name: "Koshari",
        description:
          "Egypt's beloved street food — rice, lentils, pasta, and spicy tomato sauce",
        priceRange: "$1–$3",
      },
      {
        name: "Ful Medames",
        description:
          "Slow-cooked fava beans with olive oil, lemon and cumin — the national breakfast",
        priceRange: "$1–$3",
      },
      {
        name: "Hawawshi",
        description:
          "Spiced minced meat baked inside crispy bread — a Cairo classic",
        priceRange: "$2–$5",
      },
      {
        name: "Mahshi",
        description: "Vegetables stuffed with spiced rice and herbs",
        priceRange: "$5–$12",
      },
      {
        name: "Om Ali",
        description: "Egyptian bread pudding with nuts, raisins and cream",
        priceRange: "$3–$8",
      },
    ],
    bestSeason: "winter",
    budgetTier: "budget",
    avgDailyBudgetUSD: 50,
    currency: "EGP",
    language: "Arabic",
    timezone: "EET (UTC+2)",
    safetyRating: 3,
    topAttractions: [
      "Pyramids of Giza",
      "Great Sphinx",
      "Egyptian Museum",
      "Khan el-Khalili",
      "Valley of the Kings (Luxor)",
    ],
    hotels: [
      {
        name: "Four Seasons Nile Plaza",
        stars: 5,
        pricePerNight: 350,
        amenities: ["Nile View", "Pool", "Spa", "Multiple Restaurants"],
      },
      {
        name: "Kempinski Nile Hotel",
        stars: 5,
        pricePerNight: 250,
        amenities: ["Pool", "Spa", "Free WiFi", "Restaurant"],
      },
      {
        name: "Pyramids View Inn",
        stars: 3,
        pricePerNight: 40,
        amenities: ["Pyramid View", "Free WiFi", "Rooftop"],
      },
    ],
  },
  {
    name: "Sydney",
    country: "Australia",
    continent: "Oceania",
    region: "oceania",
    emoji: "🦘",
    description:
      "Sydney is Australia's harbour city — the iconic Opera House, Bondi Beach, and the Harbour Bridge define its skyline. A sun-drenched, multicultural city with world-class food, beaches and outdoor adventure.",
    highlights: [
      "Sydney Opera House",
      "Bondi Beach",
      "Harbour Bridge",
      "Taronga Zoo",
      "Darling Harbour",
      "Blue Mountains",
      "Manly Beach",
    ],
    food: [
      {
        name: "Flat White",
        description:
          "Australia's iconic coffee — espresso with velvety microfoam milk",
        priceRange: "$4–$6",
      },
      {
        name: "Barramundi",
        description:
          "Grilled native Australian fish, often served with bush spices",
        priceRange: "$20–$40",
      },
      {
        name: "Meat Pie",
        description:
          "Flaky pastry filled with minced beef and gravy — the Aussie classic",
        priceRange: "$5–$8",
      },
      {
        name: "Lamington",
        description:
          "Sponge cake squares dipped in chocolate and rolled in coconut",
        priceRange: "$3–$6",
      },
      {
        name: "Avocado Toast",
        description: "Sydney helped make this global brunch trend famous",
        priceRange: "$10–$18",
      },
    ],
    bestSeason: "summer",
    budgetTier: "expensive",
    avgDailyBudgetUSD: 170,
    currency: "AUD",
    language: "English",
    timezone: "AEDT (UTC+11)",
    safetyRating: 5,
    topAttractions: [
      "Sydney Opera House",
      "Bondi Beach",
      "Harbour Bridge",
      "Blue Mountains",
      "Taronga Zoo",
    ],
    hotels: [
      {
        name: "Park Hyatt Sydney",
        stars: 5,
        pricePerNight: 700,
        amenities: ["Opera House View", "Pool", "Spa", "Restaurant"],
      },
      {
        name: "Sheraton Grand Sydney",
        stars: 5,
        pricePerNight: 350,
        amenities: ["Pool", "Gym", "Free WiFi", "Restaurant"],
      },
      {
        name: "YHA Sydney Harbour",
        stars: 2,
        pricePerNight: 45,
        amenities: ["Free WiFi", "Harbour View", "Social Areas"],
      },
    ],
  },
  {
    name: "Nairobi",
    country: "Kenya",
    continent: "Africa",
    region: "east-africa",
    emoji: "🦁",
    description:
      "Nairobi is the gateway to Africa's greatest wildlife. The only city in the world with a national park within its boundaries, Nairobi blends urban energy with breathtaking wildlife encounters and warm Kenyan hospitality.",
    highlights: [
      "Nairobi National Park",
      "Karen Blixen Museum",
      "Giraffe Centre",
      "Maasai Market",
      "David Sheldrick Elephant Orphanage",
      "Karura Forest",
      "Ngong Hills",
    ],
    food: [
      {
        name: "Nyama Choma",
        description:
          "Roasted goat or beef — Kenya's ultimate social food, best enjoyed with friends",
        priceRange: "$8–$20",
      },
      {
        name: "Ugali",
        description:
          "White maize porridge — the staple of Kenyan cuisine, served with stew",
        priceRange: "$2–$5",
      },
      {
        name: "Sukuma Wiki",
        description:
          "Sautéed collard greens with onion and tomatoes — healthy and delicious",
        priceRange: "$2–$5",
      },
      {
        name: "Mandazi",
        description:
          "East African fried dough similar to doughnuts, lightly spiced with cardamom",
        priceRange: "$1–$3",
      },
      {
        name: "Pilau Rice",
        description:
          "Spiced rice cooked with whole spices and meat — aromatic and filling",
        priceRange: "$4–$10",
      },
    ],
    bestSeason: "summer",
    budgetTier: "moderate",
    avgDailyBudgetUSD: 90,
    currency: "KES",
    language: "Swahili/English",
    timezone: "EAT (UTC+3)",
    safetyRating: 3,
    topAttractions: [
      "Nairobi National Park",
      "Giraffe Centre",
      "Elephant Orphanage",
      "Karen Blixen Museum",
      "Maasai Mara (day trip)",
    ],
    hotels: [
      {
        name: "Giraffe Manor",
        stars: 5,
        pricePerNight: 600,
        amenities: [
          "Giraffe Encounters",
          "Garden",
          "Full Board",
          "Safari Planning",
        ],
      },
      {
        name: "Nairobi Serena Hotel",
        stars: 5,
        pricePerNight: 250,
        amenities: ["Pool", "Spa", "Restaurant", "Free WiFi"],
      },
      {
        name: "Tribe Hotel Nairobi",
        stars: 4,
        pricePerNight: 150,
        amenities: ["Pool", "Restaurant", "Free WiFi", "Gym"],
      },
    ],
  },
  {
    name: "Istanbul",
    country: "Turkey",
    continent: "Europe/Asia",
    region: "middle-east",
    emoji: "🕌",
    description:
      "Istanbul is the only city in the world spanning two continents. The Hagia Sophia, Blue Mosque and Grand Bazaar are just the beginning — Istanbul's layered history, extraordinary food and Bosphorus views make it unmissable.",
    highlights: [
      "Hagia Sophia",
      "Blue Mosque",
      "Grand Bazaar",
      "Topkapi Palace",
      "Bosphorus Cruise",
      "Galata Tower",
      "Spice Bazaar",
    ],
    food: [
      {
        name: "Kebab",
        description:
          "Grilled meat skewers in dozens of varieties — doner, adana, shish",
        priceRange: "$5–$20",
      },
      {
        name: "Baklava",
        description:
          "Layers of filo pastry with nuts and honey syrup — Turkish dessert perfection",
        priceRange: "$3–$8",
      },
      {
        name: "Simit",
        description:
          "Sesame-crusted circular bread — Istanbul's iconic street breakfast",
        priceRange: "$0.50–$1",
      },
      {
        name: "Meze",
        description:
          "A spread of small appetiser plates — hummus, ezme, dolma and more",
        priceRange: "$8–$20",
      },
      {
        name: "Turkish Tea & Coffee",
        description:
          "Strong tulip-glass çay or thick Turkish coffee are inseparable from daily life",
        priceRange: "$1–$3",
      },
    ],
    bestSeason: "spring",
    budgetTier: "moderate",
    avgDailyBudgetUSD: 80,
    currency: "TRY",
    language: "Turkish",
    timezone: "TRT (UTC+3)",
    safetyRating: 4,
    topAttractions: [
      "Hagia Sophia",
      "Grand Bazaar",
      "Topkapi Palace",
      "Bosphorus Cruise",
      "Blue Mosque",
    ],
    hotels: [
      {
        name: "Four Seasons Sultanahmet",
        stars: 5,
        pricePerNight: 500,
        amenities: ["Historic Building", "Spa", "Restaurant", "Free WiFi"],
      },
      {
        name: "Ciragan Palace Kempinski",
        stars: 5,
        pricePerNight: 400,
        amenities: ["Bosphorus View", "Pool", "Spa", "Historic Palace"],
      },
      {
        name: "Hotel Niles Istanbul",
        stars: 3,
        pricePerNight: 70,
        amenities: ["Free WiFi", "Near Attractions", "Breakfast Included"],
      },
    ],
  },
  {
    name: "Mumbai",
    country: "India",
    continent: "Asia",
    region: "south-asia",
    emoji: "🇮🇳",
    description:
      "Mumbai is India's city of dreams — a chaotic, beautiful megacity where Bollywood glamour meets colonial heritage, street food culture and the endless energy of 20 million people. Gateway of India, Marine Drive and Dharavi tell its story.",
    highlights: [
      "Gateway of India",
      "Marine Drive",
      "Elephanta Caves",
      "Dharavi",
      "Colaba Causeway",
      "Chhatrapati Shivaji Terminus",
      "Juhu Beach",
    ],
    food: [
      {
        name: "Vada Pav",
        description:
          "Spiced potato fritter in a soft roll with chutneys — Mumbai's beloved street burger",
        priceRange: "$0.50–$1.50",
      },
      {
        name: "Pav Bhaji",
        description:
          "Mashed vegetable curry with buttery bread rolls — a Mumbai staple",
        priceRange: "$2–$5",
      },
      {
        name: "Mumbai Biryani",
        description:
          "Aromatic slow-cooked rice with meat, dum-style, with dried plums for sweetness",
        priceRange: "$5–$15",
      },
      {
        name: "Bhel Puri",
        description:
          "Puffed rice, vegetables and tangy sauces — the classic Mumbai beach snack",
        priceRange: "$1–$3",
      },
      {
        name: "Keema Pav",
        description:
          "Spiced minced lamb with soft rolls — a Irani café classic in Mumbai",
        priceRange: "$4–$8",
      },
    ],
    bestSeason: "winter",
    budgetTier: "budget",
    avgDailyBudgetUSD: 55,
    currency: "INR",
    language: "Hindi/Marathi/English",
    timezone: "IST (UTC+5:30)",
    safetyRating: 3,
    topAttractions: [
      "Gateway of India",
      "Elephanta Caves",
      "Marine Drive",
      "Siddhivinayak Temple",
      "Colaba Causeway",
    ],
    hotels: [
      {
        name: "Taj Mahal Palace",
        stars: 5,
        pricePerNight: 400,
        amenities: ["Historic Landmark", "Pool", "Spa", "Multiple Restaurants"],
      },
      {
        name: "JW Marriott Mumbai Juhu",
        stars: 5,
        pricePerNight: 250,
        amenities: ["Beach Access", "Pool", "Spa", "Free WiFi"],
      },
      {
        name: "Hotel Diplomat Mumbai",
        stars: 3,
        pricePerNight: 50,
        amenities: ["Free WiFi", "Restaurant", "Near Colaba"],
      },
    ],
  },
  {
    name: "Mexico City",
    country: "Mexico",
    continent: "North America",
    region: "latin-america",
    emoji: "🌮",
    description:
      "Mexico City is a cultural powerhouse — ancient Aztec temples sit beneath modern streets, world-class museums line Paseo de la Reforma, and the food scene is so extraordinary UNESCO listed it as Intangible Heritage.",
    highlights: [
      "Teotihuacán Pyramids",
      "Zócalo",
      "Frida Kahlo Museum",
      "Chapultepec Park",
      "Palacio de Bellas Artes",
      "Coyoacán",
      "Xochimilco",
    ],
    food: [
      {
        name: "Tacos al Pastor",
        description:
          "Marinated pork on a vertical spit with pineapple — Mexico City's signature taco",
        priceRange: "$1–$3",
      },
      {
        name: "Mole Poblano",
        description:
          "Complex chocolate-chili sauce over turkey or chicken — takes days to prepare",
        priceRange: "$8–$20",
      },
      {
        name: "Tamales",
        description:
          "Masa dough stuffed with meat or cheese, wrapped in corn husks and steamed",
        priceRange: "$2–$5",
      },
      {
        name: "Chiles en Nogada",
        description:
          "Stuffed poblano chiles in walnut cream sauce with pomegranate seeds",
        priceRange: "$12–$25",
      },
      {
        name: "Churros",
        description:
          "Fried dough pastry sprinkled with sugar and cinnamon, dipped in chocolate",
        priceRange: "$2–$5",
      },
    ],
    bestSeason: "spring",
    budgetTier: "budget",
    avgDailyBudgetUSD: 65,
    currency: "MXN",
    language: "Spanish",
    timezone: "CST (UTC-6)",
    safetyRating: 3,
    topAttractions: [
      "Teotihuacán",
      "Frida Kahlo Museum",
      "Zócalo",
      "Chapultepec Castle",
      "Palacio de Bellas Artes",
    ],
    hotels: [
      {
        name: "St. Regis Mexico City",
        stars: 5,
        pricePerNight: 350,
        amenities: ["Spa", "Restaurant", "Free WiFi", "City View"],
      },
      {
        name: "Hotel Condesa DF",
        stars: 4,
        pricePerNight: 200,
        amenities: [
          "Rooftop Pool",
          "Restaurant",
          "Free WiFi",
          "Stylish Design",
        ],
      },
      {
        name: "Hostel Home",
        stars: 2,
        pricePerNight: 25,
        amenities: ["Free WiFi", "Kitchen", "Social Areas"],
      },
    ],
  },
  {
    name: "Amsterdam",
    country: "Netherlands",
    continent: "Europe",
    region: "western-europe",
    emoji: "🚲",
    description:
      "Amsterdam's canal rings, narrow gabled houses and world-class museums make it one of Europe's most beautiful cities. Rent a bike, explore the Rijksmuseum, and end the day with herring and Dutch beer.",
    highlights: [
      "Rijksmuseum",
      "Anne Frank House",
      "Van Gogh Museum",
      "Canal Ring",
      "Vondelpark",
      "Jordaan Quarter",
      "Keukenhof Gardens",
    ],
    food: [
      {
        name: "Stroopwafel",
        description:
          "Two thin waffles with caramel syrup filling — best warm, placed on a hot cup",
        priceRange: "$1–$3",
      },
      {
        name: "Haring",
        description:
          "Raw Dutch herring served with onions and pickles — a local ritual",
        priceRange: "$4–$7",
      },
      {
        name: "Bitterballen",
        description:
          "Deep-fried crispy beef ragout balls — the perfect Dutch bar snack",
        priceRange: "$5–$10",
      },
      {
        name: "Poffertjes",
        description:
          "Tiny fluffy Dutch pancakes with powdered sugar and butter",
        priceRange: "$5–$8",
      },
      {
        name: "Dutch Cheese",
        description:
          "Aged Gouda and Edam are world-famous — visit a proper cheese shop",
        priceRange: "$3–$15",
      },
    ],
    bestSeason: "spring",
    budgetTier: "expensive",
    avgDailyBudgetUSD: 160,
    currency: "EUR",
    language: "Dutch",
    timezone: "CET (UTC+1)",
    safetyRating: 5,
    topAttractions: [
      "Rijksmuseum",
      "Anne Frank House",
      "Van Gogh Museum",
      "Canal Cruise",
      "Keukenhof",
    ],
    hotels: [
      {
        name: "Waldorf Astoria Amsterdam",
        stars: 5,
        pricePerNight: 600,
        amenities: ["Canal View", "Spa", "Restaurant", "Historic Building"],
      },
      {
        name: "Hotel V Nesplein",
        stars: 4,
        pricePerNight: 200,
        amenities: ["Free WiFi", "Bar", "Stylish Design", "Central Location"],
      },
      {
        name: "Stayokay Amsterdam Stadsdoelen",
        stars: 2,
        pricePerNight: 40,
        amenities: ["Free WiFi", "Canal View", "Social Areas"],
      },
    ],
  },
  {
    name: "Bali",
    country: "Indonesia",
    continent: "Asia",
    region: "southeast-asia",
    emoji: "🌴",
    description:
      "Bali is Indonesia's spiritual heart — terraced rice paddies, ancient Hindu temples, surf beaches and a thriving wellness scene. Ubud for culture, Seminyak for luxury, Canggu for surf — Bali has it all.",
    highlights: [
      "Uluwatu Temple",
      "Rice Terraces of Tegalalang",
      "Tanah Lot",
      "Ubud Monkey Forest",
      "Seminyak Beach",
      "Mount Batur",
      "Goa Gajah",
    ],
    food: [
      {
        name: "Nasi Goreng",
        description:
          "Indonesian fried rice with egg, kecap manis and crackers — a national dish",
        priceRange: "$2–$8",
      },
      {
        name: "Babi Guling",
        description:
          "Balinese spit-roasted suckling pig with spice rub — a ritual feast dish",
        priceRange: "$5–$15",
      },
      {
        name: "Satay",
        description:
          "Grilled skewered meat with peanut sauce — a beloved Indonesian staple",
        priceRange: "$3–$10",
      },
      {
        name: "Gado-Gado",
        description: "Salad of vegetables, tofu and eggs with peanut dressing",
        priceRange: "$3–$7",
      },
      {
        name: "Black Rice Pudding",
        description:
          "Balinese dessert of black glutinous rice with coconut cream",
        priceRange: "$3–$6",
      },
    ],
    bestSeason: "summer",
    budgetTier: "budget",
    avgDailyBudgetUSD: 55,
    currency: "IDR",
    language: "Balinese/Indonesian",
    timezone: "WITA (UTC+8)",
    safetyRating: 4,
    topAttractions: [
      "Uluwatu Temple",
      "Tegalalang Rice Terraces",
      "Tanah Lot",
      "Mount Batur",
      "Monkey Forest Ubud",
    ],
    hotels: [
      {
        name: "Four Seasons Sayan",
        stars: 5,
        pricePerNight: 600,
        amenities: ["Jungle View", "Infinity Pool", "Spa", "Restaurant"],
      },
      {
        name: "Katamama Seminyak",
        stars: 5,
        pricePerNight: 300,
        amenities: ["Pool", "Restaurant", "Free WiFi", "Artisan Design"],
      },
      {
        name: "The Layar Seminyak",
        stars: 3,
        pricePerNight: 80,
        amenities: ["Pool", "Free WiFi", "Kitchen"],
      },
    ],
  },
  {
    name: "Cape Town",
    country: "South Africa",
    continent: "Africa",
    region: "southern-africa",
    emoji: "🏔️",
    description:
      "Cape Town is one of the most beautiful cities on earth — Table Mountain presides over a city of pristine beaches, world-class wine estates, vibrant Bo-Kaap neighbourhood and the southernmost point of Africa.",
    highlights: [
      "Table Mountain",
      "Cape of Good Hope",
      "Robben Island",
      "V&A Waterfront",
      "Boulders Beach Penguins",
      "Bo-Kaap",
      "Chapman's Peak",
    ],
    food: [
      {
        name: "Braai",
        description:
          "South African BBQ — more than just grilling, it's a social institution",
        priceRange: "$10–$30",
      },
      {
        name: "Bobotie",
        description:
          "Spiced minced meat topped with egg custard — Cape Malay origin, South Africa's national dish",
        priceRange: "$8–$18",
      },
      {
        name: "Biltong",
        description:
          "Air-dried spiced meat — South Africa's answer to jerky, but far superior",
        priceRange: "$5–$15",
      },
      {
        name: "Boerewors",
        description: "Spiced beef and pork sausage, always enjoyed at a braai",
        priceRange: "$5–$12",
      },
      {
        name: "Cape Malay Curry",
        description:
          "Mildly spiced sweet-sour curry — a fusion of Malay, Indian and European flavours",
        priceRange: "$10–$20",
      },
    ],
    bestSeason: "summer",
    budgetTier: "moderate",
    avgDailyBudgetUSD: 100,
    currency: "ZAR",
    language: "Afrikaans/English/Xhosa",
    timezone: "SAST (UTC+2)",
    safetyRating: 3,
    topAttractions: [
      "Table Mountain",
      "Cape of Good Hope",
      "Robben Island",
      "Boulders Beach",
      "V&A Waterfront",
    ],
    hotels: [
      {
        name: "Belmond Mount Nelson",
        stars: 5,
        pricePerNight: 500,
        amenities: ["Mountain View", "Pool", "Spa", "Gardens"],
      },
      {
        name: "The Silo Hotel",
        stars: 5,
        pricePerNight: 700,
        amenities: ["Rooftop Pool", "Spa", "Art Gallery", "Waterfront View"],
      },
      {
        name: "POD Camps Bay",
        stars: 4,
        pricePerNight: 150,
        amenities: ["Sea View", "Pool", "Free WiFi", "Restaurant"],
      },
    ],
  },
  {
    name: "Singapore",
    country: "Singapore",
    continent: "Asia",
    region: "southeast-asia",
    emoji: "🦁",
    description:
      "Singapore is Asia's jewel — immaculately clean, impossibly efficient and dazzlingly beautiful. Marina Bay Sands, Gardens by the Bay, and the world's best hawker food culture make it a destination like no other.",
    highlights: [
      "Marina Bay Sands",
      "Gardens by the Bay",
      "Sentosa Island",
      "Chinatown",
      "Little India",
      "Orchard Road",
      "Singapore Zoo",
    ],
    food: [
      {
        name: "Hainanese Chicken Rice",
        description:
          "Poached chicken with fragrant rice, chili sauce and ginger — Singapore's national dish",
        priceRange: "$4–$10",
      },
      {
        name: "Chili Crab",
        description:
          "Mud crab in spicy tomato-egg sauce — the most iconic Singapore seafood dish",
        priceRange: "$30–$80",
      },
      {
        name: "Laksa",
        description:
          "Spicy coconut noodle soup — a Peranakan masterpiece with prawns and tofu",
        priceRange: "$4–$10",
      },
      {
        name: "Char Kway Teow",
        description:
          "Stir-fried flat rice noodles with cockles, eggs and dark soy sauce",
        priceRange: "$4–$8",
      },
      {
        name: "Kaya Toast",
        description:
          "Toasted bread with coconut egg jam and butter — the Singapore breakfast ritual",
        priceRange: "$3–$6",
      },
    ],
    bestSeason: "year-round",
    budgetTier: "expensive",
    avgDailyBudgetUSD: 150,
    currency: "SGD",
    language: "English/Mandarin/Malay/Tamil",
    timezone: "SGT (UTC+8)",
    safetyRating: 5,
    topAttractions: [
      "Marina Bay Sands",
      "Gardens by the Bay",
      "Sentosa",
      "Singapore Zoo",
      "Chinatown",
    ],
    hotels: [
      {
        name: "Marina Bay Sands",
        stars: 5,
        pricePerNight: 600,
        amenities: ["Infinity Pool", "Casino", "Shops", "Multiple Restaurants"],
      },
      {
        name: "The Fullerton Hotel",
        stars: 5,
        pricePerNight: 400,
        amenities: ["Heritage Building", "Pool", "Spa", "Restaurant"],
      },
      {
        name: "Checkin Capsule Hotel",
        stars: 2,
        pricePerNight: 40,
        amenities: ["Free WiFi", "Central Location", "Pod Design"],
      },
    ],
  },
  {
    name: "Prague",
    country: "Czech Republic",
    continent: "Europe",
    region: "eastern-europe",
    emoji: "🏰",
    description:
      "Prague is a fairy-tale city of medieval squares, Gothic towers and Baroque palaces — one of the best-preserved historic centres in Europe. Explore Charles Bridge at dawn, drink Czech beer and explore mysterious alleyways.",
    highlights: [
      "Prague Castle",
      "Charles Bridge",
      "Old Town Square",
      "Astronomical Clock",
      "Josefov Jewish Quarter",
      "Wenceslas Square",
      "Petřín Hill",
    ],
    food: [
      {
        name: "Svíčková",
        description:
          "Beef tenderloin in creamy root vegetable sauce with bread dumplings",
        priceRange: "$10–$18",
      },
      {
        name: "Trdelník",
        description:
          "Spit-roasted dough dusted with sugar and cinnamon — a popular street treat",
        priceRange: "$3–$6",
      },
      {
        name: "Czech Beer",
        description:
          "The world's finest lager — Pilsner Urquell and Kozel are national prides",
        priceRange: "$1.50–$4",
      },
      {
        name: "Vepřo-knedlo-zelo",
        description:
          "Roast pork with bread dumplings and sauerkraut — the quintessential Czech meal",
        priceRange: "$8–$16",
      },
      {
        name: "Svíčkový knedlík",
        description:
          "Bread dumplings — the staple side dish served with almost every Czech main",
        priceRange: "$3–$6",
      },
    ],
    bestSeason: "spring",
    budgetTier: "moderate",
    avgDailyBudgetUSD: 90,
    currency: "CZK",
    language: "Czech",
    timezone: "CET (UTC+1)",
    safetyRating: 5,
    topAttractions: [
      "Prague Castle",
      "Charles Bridge",
      "Old Town Square",
      "Astronomical Clock",
      "Josefov",
    ],
    hotels: [
      {
        name: "Four Seasons Prague",
        stars: 5,
        pricePerNight: 500,
        amenities: ["River View", "Spa", "Restaurant", "Free WiFi"],
      },
      {
        name: "Hotel Paris Prague",
        stars: 5,
        pricePerNight: 250,
        amenities: ["Historic Building", "Restaurant", "Free WiFi", "Bar"],
      },
      {
        name: "Sophie's Hostel",
        stars: 2,
        pricePerNight: 25,
        amenities: ["Free WiFi", "Kitchen", "Social Areas"],
      },
    ],
  },
  {
    name: "Kyoto",
    country: "Japan",
    continent: "Asia",
    region: "east-asia",
    emoji: "⛩️",
    description:
      "Kyoto is Japan's cultural soul — over a thousand temples, geisha traditions, bamboo groves and ancient tea ceremony culture. Best seen in cherry blossom season or autumn when the maple leaves turn crimson.",
    highlights: [
      "Fushimi Inari Shrine",
      "Arashiyama Bamboo Grove",
      "Kinkaku-ji (Golden Pavilion)",
      "Gion District",
      "Nishiki Market",
      "Philosopher's Path",
      "Ryoanji Rock Garden",
    ],
    food: [
      {
        name: "Kaiseki",
        description:
          "Multi-course Japanese haute cuisine — seasonal, artistic and deeply refined",
        priceRange: "$50–$200",
      },
      {
        name: "Tofu Cuisine",
        description:
          "Kyoto's famed yudofu (hot tofu) reflects the city's Buddhist heritage",
        priceRange: "$15–$35",
      },
      {
        name: "Matcha Everything",
        description:
          "Matcha ice cream, mochi, and parfaits — Kyoto is Japan's matcha capital",
        priceRange: "$4–$12",
      },
      {
        name: "Obanzai",
        description:
          "Traditional Kyoto home cooking — small vegetable-based dishes with seasonal produce",
        priceRange: "$15–$30",
      },
      {
        name: "Yatsuhashi",
        description:
          "Triangle-shaped sweet rice cakes filled with cinnamon paste — Kyoto's iconic souvenir",
        priceRange: "$3–$8",
      },
    ],
    bestSeason: "spring",
    budgetTier: "expensive",
    avgDailyBudgetUSD: 140,
    currency: "JPY",
    language: "Japanese",
    timezone: "JST (UTC+9)",
    safetyRating: 5,
    topAttractions: [
      "Fushimi Inari",
      "Arashiyama Bamboo Grove",
      "Kinkaku-ji",
      "Gion District",
      "Nishiki Market",
    ],
    hotels: [
      {
        name: "Aman Kyoto",
        stars: 5,
        pricePerNight: 1200,
        amenities: [
          "Forest Setting",
          "Onsen",
          "Traditional Design",
          "Concierge",
        ],
      },
      {
        name: "The Thousand Kyoto",
        stars: 5,
        pricePerNight: 400,
        amenities: ["Near Station", "Spa", "Restaurant", "Free WiFi"],
      },
      {
        name: "Piece Hostel Kyoto",
        stars: 2,
        pricePerNight: 35,
        amenities: ["Free WiFi", "Kitchen", "Social Areas"],
      },
    ],
  },
  {
    name: "Rio de Janeiro",
    country: "Brazil",
    continent: "South America",
    region: "latin-america",
    emoji: "🌊",
    description:
      "Rio de Janeiro is passion, samba and natural beauty. Christ the Redeemer overlooks Copacabana and Ipanema beaches, the Tijuca Rainforest rises behind the city, and Carnival turns it into the world's greatest party.",
    highlights: [
      "Christ the Redeemer",
      "Sugarloaf Mountain",
      "Copacabana Beach",
      "Ipanema Beach",
      "Santa Teresa",
      "Tijuca Forest",
      "Selarón Steps",
    ],
    food: [
      {
        name: "Churrasco",
        description:
          "Brazilian BBQ — grilled meats on skewers served at rodizio-style restaurants",
        priceRange: "$15–$40",
      },
      {
        name: "Feijoada",
        description:
          "Black bean stew with pork cuts — Brazil's iconic Saturday dish",
        priceRange: "$8–$20",
      },
      {
        name: "Açaí Bowl",
        description:
          "Thick frozen açaí topped with granola and banana — Rio's superfood staple",
        priceRange: "$5–$10",
      },
      {
        name: "Coxinha",
        description:
          "Teardrop-shaped chicken croquette with creamy catupiry cheese",
        priceRange: "$1–$3",
      },
      {
        name: "Caipirinha",
        description:
          "Brazil's national cocktail — cachaça, lime and sugar — essential in Rio",
        priceRange: "$5–$12",
      },
    ],
    bestSeason: "summer",
    budgetTier: "moderate",
    avgDailyBudgetUSD: 100,
    currency: "BRL",
    language: "Portuguese",
    timezone: "BRT (UTC-3)",
    safetyRating: 3,
    topAttractions: [
      "Christ the Redeemer",
      "Sugarloaf Mountain",
      "Copacabana",
      "Ipanema",
      "Carnival (Feb/Mar)",
    ],
    hotels: [
      {
        name: "Belmond Copacabana Palace",
        stars: 5,
        pricePerNight: 500,
        amenities: ["Beachfront", "Pool", "Spa", "Historic Building"],
      },
      {
        name: "Hotel Fasano Rio",
        stars: 5,
        pricePerNight: 400,
        amenities: ["Ipanema Beach View", "Pool", "Restaurant", "Free WiFi"],
      },
      {
        name: "Mama Ruisa Guest House",
        stars: 3,
        pricePerNight: 80,
        amenities: ["Garden", "Free WiFi", "Santa Teresa Views"],
      },
    ],
  },
  {
    name: "Marrakech",
    country: "Morocco",
    continent: "Africa",
    region: "north-africa",
    emoji: "🕌",
    description:
      "Marrakech is a sensory overload of colour, spice and sound. The ancient medina, Djemaa el-Fna square, hidden riads and the Atlas Mountains nearby make it one of Africa's most magical cities.",
    highlights: [
      "Djemaa el-Fna",
      "Koutoubia Mosque",
      "Majorelle Garden",
      "Medina Souks",
      "Bahia Palace",
      "Atlas Mountains",
      "Saadian Tombs",
    ],
    food: [
      {
        name: "Tagine",
        description:
          "Slow-cooked stew of meat or vegetables in a conical clay pot with fragrant spices",
        priceRange: "$5–$15",
      },
      {
        name: "Couscous",
        description:
          "Steamed semolina with vegetables and meat in broth — the Friday family meal",
        priceRange: "$5–$15",
      },
      {
        name: "Harira",
        description:
          "Tomato and lentil soup with coriander — Morocco's comforting staple",
        priceRange: "$2–$5",
      },
      {
        name: "Bastilla",
        description:
          "Flaky pigeon or chicken pie dusted with cinnamon and powdered sugar",
        priceRange: "$8–$18",
      },
      {
        name: "Fresh Orange Juice",
        description:
          "Ice-cold fresh-squeezed orange juice from Djemaa el-Fna — unmissable",
        priceRange: "$0.50–$1.50",
      },
    ],
    bestSeason: "spring",
    budgetTier: "budget",
    avgDailyBudgetUSD: 60,
    currency: "MAD",
    language: "Arabic/Berber/French",
    timezone: "WET (UTC+1)",
    safetyRating: 3,
    topAttractions: [
      "Djemaa el-Fna",
      "Majorelle Garden",
      "Koutoubia Mosque",
      "Medina Souks",
      "Bahia Palace",
    ],
    hotels: [
      {
        name: "La Mamounia",
        stars: 5,
        pricePerNight: 700,
        amenities: ["Gardens", "Pool", "Spa", "Casino", "Multiple Restaurants"],
      },
      {
        name: "Riad Yasmine",
        stars: 4,
        pricePerNight: 150,
        amenities: [
          "Rooftop Pool",
          "Riad Design",
          "Free WiFi",
          "Breakfast Included",
        ],
      },
      {
        name: "Riad Dar Darma",
        stars: 3,
        pricePerNight: 60,
        amenities: ["Courtyard", "Free WiFi", "Traditional Design"],
      },
    ],
  },
  {
    name: "Vienna",
    country: "Austria",
    continent: "Europe",
    region: "central-europe",
    emoji: "🎼",
    description:
      "Vienna is the city of music, coffee houses and imperial grandeur. Mozart, Beethoven and Strauss all called it home. The Habsburgs' legacy fills every street — palaces, art museums, and the world's most elegant café culture.",
    highlights: [
      "Schönbrunn Palace",
      "Belvedere",
      "St. Stephen's Cathedral",
      "Vienna Opera House",
      "Prater & Giant Wheel",
      "Naschmarkt",
      "Kunsthistorisches Museum",
    ],
    food: [
      {
        name: "Wiener Schnitzel",
        description: "Breaded and pan-fried veal — Vienna's most iconic dish",
        priceRange: "$15–$30",
      },
      {
        name: "Sachertorte",
        description:
          "Chocolate cake with apricot jam layer — the Sacher Hotel's legendary creation",
        priceRange: "$6–$12",
      },
      {
        name: "Apfelstrudel",
        description:
          "Thin flaky pastry with spiced apple filling — best warm with cream",
        priceRange: "$5–$10",
      },
      {
        name: "Tafelspitz",
        description:
          "Boiled prime beef in broth with root vegetables — Emperor Franz Joseph's favourite",
        priceRange: "$18–$35",
      },
      {
        name: "Viennese Coffee",
        description:
          "Melange, Einspänner, and Kapuziner — Vienna's café culture is UNESCO-listed",
        priceRange: "$3–$7",
      },
    ],
    bestSeason: "spring",
    budgetTier: "expensive",
    avgDailyBudgetUSD: 150,
    currency: "EUR",
    language: "German",
    timezone: "CET (UTC+1)",
    safetyRating: 5,
    topAttractions: [
      "Schönbrunn Palace",
      "Belvedere Palace",
      "St. Stephen's Cathedral",
      "Vienna Opera",
      "Naschmarkt",
    ],
    hotels: [
      {
        name: "Hotel Sacher Wien",
        stars: 5,
        pricePerNight: 500,
        amenities: ["Historic Landmark", "Spa", "Restaurant", "Free WiFi"],
      },
      {
        name: "Palais Hansen Kempinski",
        stars: 5,
        pricePerNight: 400,
        amenities: ["Historic Palace", "Pool", "Spa", "Restaurant"],
      },
      {
        name: "Wombat's Naschmarkt",
        stars: 2,
        pricePerNight: 30,
        amenities: ["Free WiFi", "Near Market", "Social Areas"],
      },
    ],
  },
  {
    name: "Seoul",
    country: "South Korea",
    continent: "Asia",
    region: "east-asia",
    emoji: "🇰🇷",
    description:
      "Seoul is K-pop, K-drama and K-food all rolled into one electrifying city. Ancient palaces sit beside towering glass skyscrapers, and street markets like Myeongdong offer the world's best skincare and fried chicken.",
    highlights: [
      "Gyeongbokgung Palace",
      "Myeongdong",
      "N Seoul Tower",
      "Bukchon Hanok Village",
      "Hongdae",
      "Insadong",
      "Han River Parks",
    ],
    food: [
      {
        name: "Korean BBQ",
        description:
          "Tabletop grilled beef and pork with dozens of banchan side dishes — essential",
        priceRange: "$15–$40",
      },
      {
        name: "Kimchi",
        description:
          "Fermented spicy cabbage — Korea's national condiment, served with everything",
        priceRange: "$1–$5",
      },
      {
        name: "Bibimbap",
        description:
          "Rice bowl topped with vegetables, meat, egg and gochujang sauce",
        priceRange: "$6–$15",
      },
      {
        name: "Korean Fried Chicken",
        description:
          "Double-fried ultra-crispy chicken with sweet-spicy sauce — world-class",
        priceRange: "$10–$20",
      },
      {
        name: "Tteokbokki",
        description:
          "Chewy rice cakes in spicy gochujang sauce — Seoul's beloved street food",
        priceRange: "$3–$7",
      },
    ],
    bestSeason: "autumn",
    budgetTier: "moderate",
    avgDailyBudgetUSD: 100,
    currency: "KRW",
    language: "Korean",
    timezone: "KST (UTC+9)",
    safetyRating: 5,
    topAttractions: [
      "Gyeongbokgung Palace",
      "N Seoul Tower",
      "Bukchon Hanok Village",
      "Myeongdong",
      "DMZ Tour",
    ],
    hotels: [
      {
        name: "Lotte Hotel Seoul",
        stars: 5,
        pricePerNight: 350,
        amenities: ["Spa", "Multiple Restaurants", "Shopping", "Free WiFi"],
      },
      {
        name: "Signiel Seoul",
        stars: 5,
        pricePerNight: 500,
        amenities: ["City View", "Pool", "Spa", "Free WiFi"],
      },
      {
        name: "Bunk Seoul Myeongdong",
        stars: 2,
        pricePerNight: 35,
        amenities: ["Free WiFi", "Central Location", "Pod Beds"],
      },
    ],
  },
  {
    name: "Buenos Aires",
    country: "Argentina",
    continent: "South America",
    region: "latin-america",
    emoji: "💃",
    description:
      "Buenos Aires is the Paris of South America — wide boulevards, European architecture, and a culture defined by tango, football, and the world's best steakhouses. The city's passion is palpable at every turn.",
    highlights: [
      "La Boca & Caminito",
      "Recoleta Cemetery",
      "Teatro Colón",
      "San Telmo Market",
      "Palermo Soho",
      "Casa Rosada",
      "Tigre Delta",
    ],
    food: [
      {
        name: "Asado",
        description:
          "Argentine BBQ — slow-grilled beef ribs and cuts over wood fire, a national religion",
        priceRange: "$15–$50",
      },
      {
        name: "Empanadas",
        description:
          "Baked or fried pastry pockets filled with beef, chicken or cheese",
        priceRange: "$2–$5",
      },
      {
        name: "Medialunas",
        description:
          "Argentine croissants — crescent-shaped, buttery and slightly sweet",
        priceRange: "$1–$3",
      },
      {
        name: "Dulce de Leche",
        description:
          "Caramel spread used in everything — cakes, pastries and straight from the jar",
        priceRange: "$2–$5",
      },
      {
        name: "Malbec Wine",
        description:
          "Argentina produces some of the world's finest Malbec, especially from Mendoza",
        priceRange: "$5–$20",
      },
    ],
    bestSeason: "spring",
    budgetTier: "budget",
    avgDailyBudgetUSD: 70,
    currency: "ARS",
    language: "Spanish",
    timezone: "ART (UTC-3)",
    safetyRating: 3,
    topAttractions: [
      "La Boca",
      "Teatro Colón",
      "Recoleta Cemetery",
      "San Telmo",
      "Tigre Delta",
    ],
    hotels: [
      {
        name: "Faena Hotel Buenos Aires",
        stars: 5,
        pricePerNight: 400,
        amenities: ["Spa", "Pool", "Casino", "Art Collection"],
      },
      {
        name: "Mine Hotel Boutique",
        stars: 4,
        pricePerNight: 120,
        amenities: ["Pool", "Free WiFi", "Palermo Location"],
      },
      {
        name: "Circus Hostel & Hotel",
        stars: 2,
        pricePerNight: 20,
        amenities: ["Free WiFi", "Rooftop", "Social Areas"],
      },
    ],
  },
  {
    name: "Reykjavik",
    country: "Iceland",
    continent: "Europe",
    region: "northern-europe",
    emoji: "🌋",
    description:
      "Reykjavik is the gateway to Iceland's otherworldly landscapes — Northern Lights, geysers, waterfalls, glaciers and geothermal hot springs, all within reach of a small, charming capital city.",
    highlights: [
      "Northern Lights",
      "Blue Lagoon",
      "Golden Circle",
      "Hallgrímskirkja Church",
      "Þingvellir National Park",
      "Geysir",
      "Gullfoss Waterfall",
    ],
    food: [
      {
        name: "Skyr",
        description:
          "Icelandic cultured dairy — thick, protein-rich and mildly tangy",
        priceRange: "$3–$6",
      },
      {
        name: "Lamb Soup",
        description:
          "Tender Icelandic lamb with root vegetables in a clear broth",
        priceRange: "$12–$20",
      },
      {
        name: "Hákarl",
        description:
          "Fermented Greenlandic shark — an acquired taste, Iceland's most unusual dish",
        priceRange: "$8–$15",
      },
      {
        name: "Hot Dog",
        description:
          "Pylsa with lamb — Reykjavik's hot dog stands are legendary, especially the Bæjarins Beztu stand",
        priceRange: "$3–$5",
      },
      {
        name: "Lobster Soup",
        description:
          "Creamy langoustine bisque — Iceland's lobster is exceptional quality",
        priceRange: "$15–$30",
      },
    ],
    bestSeason: "winter",
    budgetTier: "luxury",
    avgDailyBudgetUSD: 200,
    currency: "ISK",
    language: "Icelandic",
    timezone: "GMT (UTC+0)",
    safetyRating: 5,
    topAttractions: [
      "Blue Lagoon",
      "Northern Lights",
      "Golden Circle",
      "Þingvellir NP",
      "Hallgrímskirkja",
    ],
    hotels: [
      {
        name: "Ion Adventure Hotel",
        stars: 4,
        pricePerNight: 350,
        amenities: [
          "Northern Lights View",
          "Geothermal Pool",
          "Restaurant",
          "Free WiFi",
        ],
      },
      {
        name: "Fosshotel Reykjavik",
        stars: 4,
        pricePerNight: 200,
        amenities: ["City View", "Free WiFi", "Restaurant", "Bar"],
      },
      {
        name: "KEX Hostel",
        stars: 2,
        pricePerNight: 50,
        amenities: ["Free WiFi", "Bar", "Social Areas", "Harbour View"],
      },
    ],
  },
];

export function searchCities(query: string): WorldCity[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return WORLD_CITIES.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.country.toLowerCase().includes(q) ||
      c.continent.toLowerCase().includes(q) ||
      c.region.toLowerCase().includes(q),
  );
}

export function getCityByName(name: string): WorldCity | undefined {
  return WORLD_CITIES.find((c) => c.name.toLowerCase() === name.toLowerCase());
}

export function getCitiesBySeason(season: string): WorldCity[] {
  if (season === "year-round")
    return WORLD_CITIES.filter((c) => c.bestSeason === "year-round");
  return WORLD_CITIES.filter(
    (c) => c.bestSeason === season || c.bestSeason === "year-round",
  );
}

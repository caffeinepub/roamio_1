export interface GeneratedTransport {
  id: string;
  fromCity: string;
  toCity: string;
  transportType: "flight" | "train" | "bus" | "taxi";
  provider: string;
  price: number;
  duration: string;
  departureTime: string;
  availableSeats: number;
  emoji: string;
  distanceKm: number;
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

// City coordinates [lat, lon]
const CITY_COORDS: Record<string, [number, number]> = {
  london: [51.5, -0.1],
  paris: [48.9, 2.3],
  tokyo: [35.7, 139.7],
  osaka: [34.7, 135.5],
  "new york": [40.7, -74.0],
  miami: [25.8, -80.2],
  dubai: [25.2, 55.3],
  istanbul: [41.0, 28.97],
  mumbai: [19.1, 72.9],
  goa: [15.5, 73.8],
  sydney: [-33.9, 151.2],
  melbourne: [-37.8, 145.0],
  barcelona: [41.4, 2.2],
  madrid: [40.4, -3.7],
  singapore: [1.3, 103.8],
  bangkok: [13.8, 100.5],
  rome: [41.9, 12.5],
  amsterdam: [52.4, 4.9],
  berlin: [52.5, 13.4],
  vienna: [48.2, 16.4],
  prague: [50.1, 14.4],
  zurich: [47.4, 8.5],
  athens: [38.0, 23.7],
  cairo: [30.0, 31.2],
  nairobi: [-1.3, 36.8],
  johannesburg: [-26.2, 28.0],
  "cape town": [-33.9, 18.4],
  toronto: [43.7, -79.4],
  vancouver: [49.3, -123.1],
  "los angeles": [34.1, -118.2],
  chicago: [41.9, -87.6],
  "mexico city": [19.4, -99.1],
  "sao paulo": [-23.5, -46.6],
  "rio de janeiro": [-22.9, -43.2],
  "buenos aires": [-34.6, -58.4],
  bogota: [4.7, -74.1],
  lima: [-12.0, -77.0],
  kolkata: [22.6, 88.4],
  delhi: [28.6, 77.2],
  "new delhi": [28.6, 77.2],
  chennai: [13.1, 80.3],
  bangalore: [12.9, 77.6],
  bengaluru: [12.9, 77.6],
  karachi: [24.9, 67.0],
  lahore: [31.5, 74.3],
  dhaka: [23.8, 90.4],
  kathmandu: [27.7, 85.3],
  colombo: [6.9, 79.9],
  "kuala lumpur": [3.1, 101.7],
  jakarta: [-6.2, 106.8],
  manila: [14.6, 121.0],
  "ho chi minh city": [10.8, 106.7],
  "ho chi minh": [10.8, 106.7],
  hanoi: [21.0, 105.8],
  yangon: [16.8, 96.2],
  "phnom penh": [11.6, 104.9],
  seoul: [37.6, 127.0],
  beijing: [39.9, 116.4],
  shanghai: [31.2, 121.5],
  guangzhou: [23.1, 113.3],
  "hong kong": [22.3, 114.2],
  taipei: [25.0, 121.5],
  riyadh: [24.7, 46.7],
  jeddah: [21.5, 39.2],
  "abu dhabi": [24.5, 54.4],
  doha: [25.3, 51.5],
  tehran: [35.7, 51.4],
  islamabad: [33.7, 73.1],
  tashkent: [41.3, 69.3],
  almaty: [43.3, 76.9],
  tbilisi: [41.7, 44.8],
  baku: [40.4, 49.9],
  casablanca: [33.6, -7.6],
  tunis: [36.8, 10.2],
  "addis ababa": [9.0, 38.7],
  lagos: [6.5, 3.4],
  accra: [5.6, -0.2],
  "dar es salaam": [-6.8, 39.3],
  kampala: [0.3, 32.6],
  marrakech: [31.6, -8.0],
  zanzibar: [-6.2, 39.2],
  maldives: [4.2, 73.5],
  bali: [-8.3, 115.1],
  phuket: [8.0, 98.3],
  "chiang mai": [18.8, 99.0],
  santorini: [36.4, 25.4],
  petra: [30.3, 35.5],
  kyoto: [35.0, 135.8],
  lisbon: [38.7, -9.1],
  dublin: [53.3, -6.3],
  edinburgh: [55.9, -3.2],
  brussels: [50.8, 4.4],
  copenhagen: [55.7, 12.6],
  stockholm: [59.3, 18.1],
  oslo: [59.9, 10.8],
  helsinki: [60.2, 25.0],
  warsaw: [52.2, 21.0],
  budapest: [47.5, 19.1],
  bucharest: [44.4, 26.1],
  sofia: [42.7, 23.3],
  zagreb: [45.8, 16.0],
  venice: [45.4, 12.3],
  milan: [45.5, 9.2],
  florence: [43.8, 11.3],
  munich: [48.1, 11.6],
  frankfurt: [50.1, 8.7],
  hamburg: [53.6, 10.0],
};

function haversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371; // Earth radius km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

const AIRLINES = [
  "Emirates",
  "British Airways",
  "Qatar Airways",
  "Air India",
  "ANA",
  "Lufthansa",
  "Singapore Airlines",
  "Turkish Airlines",
  "Air France",
  "Delta Air Lines",
  "United Airlines",
  "KLM",
  "Cathay Pacific",
  "Etihad Airways",
  "Thai Airways",
];

const TRAINS = [
  "Eurostar",
  "Shinkansen",
  "Amtrak",
  "Indian Railways",
  "Deutsche Bahn",
  "SNCF TGV",
  "Renfe AVE",
  "Trenitalia",
  "IRCTC Express",
  "VIA Rail",
  "Intercity Express",
  "Thalys Rail",
];

const BUSES = [
  "FlixBus",
  "Greyhound",
  "RedBus Coach",
  "National Express",
  "Megabus",
  "KSRTC Deluxe",
  "OurBus",
  "Eurolines",
  "BlaBlaBus",
  "StarBus Express",
];

const TAXIS = [
  "City Transfer Pro",
  "AirportLink",
  "Executive Cars",
  "Metro Transfers",
  "TravelXpress",
  "Premier Cabs",
];

const DEPARTURES = [
  "06:00",
  "07:30",
  "08:15",
  "09:00",
  "10:45",
  "11:20",
  "12:00",
  "13:30",
  "14:00",
  "15:45",
  "16:30",
  "17:00",
  "18:30",
  "19:15",
  "20:00",
  "21:30",
  "22:00",
];

export function generateTransportForRoute(
  fromCity: string,
  toCity: string,
): GeneratedTransport[] {
  const fromKey = fromCity.toLowerCase();
  const toKey = toCity.toLowerCase();
  const key = `${fromKey}-${toKey}`;
  const h = hashStr(key);

  // Get coordinates
  const coordsFrom = CITY_COORDS[fromKey];
  const coordsTo = CITY_COORDS[toKey];

  let distanceKm: number;
  if (coordsFrom && coordsTo) {
    distanceKm = haversineDistance(
      coordsFrom[0],
      coordsFrom[1],
      coordsTo[0],
      coordsTo[1],
    );
  } else {
    // Fallback: hash-based "distance" between 150 and 8000 km
    distanceKm = 150 + (h % 7851);
  }

  // Minimum distance sanity check
  if (distanceKm < 5) distanceKm = 5;

  const results: GeneratedTransport[] = [];

  // --- FLIGHTS (only if > 300 km) ---
  if (distanceKm > 300) {
    const numFlights = (h % 2) + 2;
    for (let i = 0; i < numFlights; i++) {
      // Flight speed ~850 km/h + 1.5h airport overhead
      const baseMinutes = Math.round((distanceKm / 850) * 60 + 90);
      const variation = ((h * (i + 3)) % 20) - 10; // ±10 min variation
      const durationMin = Math.max(60, baseMinutes + variation);
      const basePrice = Math.round(
        distanceKm * 0.15 + 40 + ((h * (i + 7)) % 80),
      );
      results.push({
        id: `flight-${key}-${i}`,
        fromCity,
        toCity,
        transportType: "flight",
        provider: pick(AIRLINES, h * (i + 3)),
        price: basePrice,
        duration: formatDuration(durationMin),
        departureTime: pick(DEPARTURES, h + i * 3),
        availableSeats: 5 + ((h * (i + 1)) % 120),
        emoji: "✈️",
        distanceKm,
      });
    }
  }

  // --- TRAINS (only if < 1500 km) ---
  if (distanceKm < 1500) {
    const numTrains = distanceKm < 800 ? 2 : 1;
    for (let i = 0; i < numTrains; i++) {
      const baseMinutes = Math.round((distanceKm / 120) * 60);
      const variation = (h * (i + 5)) % 30;
      const durationMin = baseMinutes + variation;
      const basePrice = Math.round(
        distanceKm * 0.08 + 10 + ((h * (i + 11)) % 40),
      );
      results.push({
        id: `train-${key}-${i}`,
        fromCity,
        toCity,
        transportType: "train",
        provider: pick(TRAINS, h * (i + 5)),
        price: basePrice,
        duration: formatDuration(durationMin),
        departureTime: pick(DEPARTURES, h * 2 + i * 5),
        availableSeats: 10 + ((h * (i + 2)) % 80),
        emoji: "🚆",
        distanceKm,
      });
    }
  }

  // --- BUSES (only if < 800 km) ---
  if (distanceKm < 800) {
    const numBuses = distanceKm < 300 ? 2 : 1;
    for (let i = 0; i < numBuses; i++) {
      const baseMinutes = Math.round((distanceKm / 70) * 60);
      const variation = (h * (i + 7)) % 30;
      const durationMin = baseMinutes + variation;
      const basePrice = Math.round(
        distanceKm * 0.03 + 5 + ((h * (i + 13)) % 20),
      );
      results.push({
        id: `bus-${key}-${i}`,
        fromCity,
        toCity,
        transportType: "bus",
        provider: pick(BUSES, h * (i + 7)),
        price: Math.max(5, basePrice),
        duration: formatDuration(durationMin),
        departureTime: pick(DEPARTURES, h * 3 + i * 7),
        availableSeats: 20 + ((h * (i + 3)) % 40),
        emoji: "🚌",
        distanceKm,
      });
    }
  }

  // --- TAXIS/TRANSFERS (only if < 200 km) ---
  if (distanceKm < 200) {
    const numTaxis = (h % 2) + 1;
    for (let i = 0; i < numTaxis; i++) {
      const baseMinutes = Math.round((distanceKm / 60) * 60);
      const variation = (h * (i + 9)) % 20;
      const durationMin = baseMinutes + variation;
      const basePrice = Math.round(
        distanceKm * 0.5 + 10 + ((h * (i + 17)) % 30),
      );
      results.push({
        id: `taxi-${key}-${i}`,
        fromCity,
        toCity,
        transportType: "taxi",
        provider: pick(TAXIS, h * (i + 9)),
        price: basePrice,
        duration: formatDuration(durationMin),
        departureTime: "On demand",
        availableSeats: 1 + ((h * (i + 1)) % 4),
        emoji: "🚕",
        distanceKm,
      });
    }
  }

  // If no results at all (same city or extreme case), add a taxi
  if (results.length === 0) {
    results.push({
      id: `taxi-${key}-0`,
      fromCity,
      toCity,
      transportType: "taxi",
      provider: pick(TAXIS, h),
      price: Math.max(10, Math.round(distanceKm * 0.5)),
      duration: formatDuration(
        Math.max(10, Math.round((distanceKm / 60) * 60)),
      ),
      departureTime: "On demand",
      availableSeats: 4,
      emoji: "🚕",
      distanceKm,
    });
  }

  return results;
}

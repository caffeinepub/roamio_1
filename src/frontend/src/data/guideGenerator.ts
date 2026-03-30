export interface GeneratedGuide {
  name: string;
  phone: string;
  license: string;
  bio: string;
  languages: string[];
  specialties: string[];
  pricePerDay: number;
  rating: number;
  experience: number;
  photo: string;
}

const REGION_NAMES: Record<string, { first: string[]; last: string[] }> = {
  "east-asia": {
    first: [
      "Kenji",
      "Hiroshi",
      "Yuki",
      "Sakura",
      "Takeshi",
      "Aiko",
      "Wei",
      "Li Na",
      "Jae-Won",
      "Min-Ji",
      "Dong-Hyun",
      "Mei",
      "Ryu",
      "Hana",
    ],
    last: [
      "Tanaka",
      "Suzuki",
      "Yamamoto",
      "Chen",
      "Wang",
      "Kim",
      "Park",
      "Lee",
      "Liu",
      "Zhang",
      "Ito",
      "Nakamura",
    ],
  },
  "southeast-asia": {
    first: [
      "Somchai",
      "Niran",
      "Malee",
      "Budi",
      "Sari",
      "Nguyen",
      "Linh",
      "Arjun",
      "Reza",
      "Ayu",
      "Suphan",
      "Kanya",
      "Phuc",
      "Maya",
    ],
    last: [
      "Charoenwong",
      "Srisuk",
      "Santoso",
      "Wijaya",
      "Nguyen",
      "Tran",
      "Phạm",
      "Kusuma",
      "Prasetyo",
      "Mahendra",
    ],
  },
  "south-asia": {
    first: [
      "Arjun",
      "Priya",
      "Rajesh",
      "Sunita",
      "Vikram",
      "Anjali",
      "Ravi",
      "Deepa",
      "Mohammed",
      "Fatima",
      "Rohit",
      "Kavya",
      "Amit",
      "Neha",
    ],
    last: [
      "Sharma",
      "Patel",
      "Singh",
      "Kumar",
      "Gupta",
      "Verma",
      "Rao",
      "Nair",
      "Menon",
      "Iyer",
      "Reddy",
      "Kapoor",
    ],
  },
  "middle-east": {
    first: [
      "Ahmed",
      "Fatima",
      "Omar",
      "Layla",
      "Hassan",
      "Amira",
      "Khalid",
      "Noor",
      "Youssef",
      "Salma",
      "Tariq",
      "Hana",
      "Samir",
      "Rania",
    ],
    last: [
      "Al-Rashid",
      "Al-Hassan",
      "Al-Mansour",
      "Al-Farsi",
      "Al-Zahra",
      "Qureshi",
      "Ibrahim",
      "Al-Sayed",
      "Khalil",
      "Abdallah",
    ],
  },
  "north-africa": {
    first: [
      "Karim",
      "Amira",
      "Youssef",
      "Samia",
      "Tarek",
      "Nadia",
      "Hassan",
      "Fatima",
      "Omar",
      "Layla",
      "Rachid",
      "Soraya",
      "Hamid",
      "Zineb",
    ],
    last: [
      "Ben Ali",
      "El Fassi",
      "Benali",
      "Berrada",
      "El Mansouri",
      "Belkacem",
      "Boudiaf",
      "Ouali",
      "Cherif",
      "Tazi",
    ],
  },
  "east-africa": {
    first: [
      "Amara",
      "Kofi",
      "Aisha",
      "Juma",
      "Zawadi",
      "Baraka",
      "Amani",
      "Farida",
      "Simba",
      "Zara",
      "Abdi",
      "Halima",
      "Tendo",
      "Imani",
    ],
    last: [
      "Kamau",
      "Odhiambo",
      "Mwangi",
      "Otieno",
      "Ndungu",
      "Wanjiku",
      "Mutua",
      "Njoroge",
      "Abubakar",
      "Hassan",
    ],
  },
  "west-africa": {
    first: [
      "Kwame",
      "Abena",
      "Kofi",
      "Ama",
      "Yaw",
      "Akosua",
      "Seun",
      "Ngozi",
      "Emeka",
      "Chisom",
      "Tobi",
      "Funmi",
      "Bayo",
      "Sade",
    ],
    last: [
      "Mensah",
      "Asante",
      "Osei",
      "Addo",
      "Okafor",
      "Eze",
      "Nwosu",
      "Adeyemi",
      "Babatunde",
      "Olawale",
    ],
  },
  "western-europe": {
    first: [
      "Lucas",
      "Sophie",
      "Nicolas",
      "Emma",
      "Thomas",
      "Alice",
      "Hugo",
      "Charlotte",
      "Paul",
      "Isabelle",
      "Lukas",
      "Hannah",
      "Finn",
      "Elena",
    ],
    last: [
      "Dubois",
      "Martin",
      "Muller",
      "Schmidt",
      "Becker",
      "Weber",
      "Meyer",
      "Wagner",
      "Fischer",
      "Koch",
      "Laurent",
      "Bernard",
    ],
  },
  "eastern-europe": {
    first: [
      "Aleksei",
      "Natasha",
      "Dmitri",
      "Olga",
      "Ivan",
      "Katarzyna",
      "Piotr",
      "Agnieszka",
      "Andrei",
      "Irina",
      "Jan",
      "Monika",
      "Tomas",
      "Eva",
    ],
    last: [
      "Kowalski",
      "Nowak",
      "Petrov",
      "Ivanov",
      "Novak",
      "Horvat",
      "Popescu",
      "Ionescu",
      "Kovalenko",
      "Shevchenko",
    ],
  },
  "southern-europe": {
    first: [
      "Marco",
      "Sofia",
      "Luca",
      "Isabella",
      "Giorgio",
      "Valentina",
      "Matteo",
      "Giulia",
      "Antonio",
      "Rosa",
      "Carlos",
      "Maria",
      "Juan",
      "Carmen",
    ],
    last: [
      "Rossi",
      "Ferrari",
      "Esposito",
      "Romano",
      "Colombo",
      "Ricci",
      "Garcia",
      "Martinez",
      "Lopez",
      "Sanchez",
      "Costa",
      "Silva",
    ],
  },
  "north-america": {
    first: [
      "James",
      "Emily",
      "Michael",
      "Jessica",
      "Robert",
      "Ashley",
      "William",
      "Sarah",
      "David",
      "Amanda",
      "Daniel",
      "Stephanie",
    ],
    last: [
      "Johnson",
      "Williams",
      "Brown",
      "Jones",
      "Miller",
      "Davis",
      "Wilson",
      "Taylor",
      "Anderson",
      "Thomas",
      "Jackson",
      "White",
    ],
  },
  "latin-america": {
    first: [
      "Carlos",
      "Ana",
      "Luis",
      "Valentina",
      "Miguel",
      "Camila",
      "Diego",
      "Gabriela",
      "Alejandro",
      "Sofia",
      "Rodrigo",
      "Maria",
      "Paulo",
      "Isabela",
    ],
    last: [
      "Santos",
      "Oliveira",
      "Pereira",
      "Costa",
      "Souza",
      "Ferreira",
      "Rodriguez",
      "Gonzalez",
      "Hernandez",
      "Lopez",
      "Chavez",
      "Torres",
    ],
  },
  oceania: {
    first: [
      "Liam",
      "Olivia",
      "Noah",
      "Charlotte",
      "Jack",
      "Emma",
      "James",
      "Sophia",
      "Mason",
      "Amelia",
      "Ethan",
      "Mia",
      "Aroha",
      "Tane",
    ],
    last: [
      "Smith",
      "Jones",
      "Williams",
      "Brown",
      "Wilson",
      "Taylor",
      "Johnson",
      "White",
      "Martin",
      "Thompson",
      "Te Reo",
      "Ngata",
    ],
  },
  "northern-europe": {
    first: [
      "Lars",
      "Ingrid",
      "Erik",
      "Astrid",
      "Magnus",
      "Freya",
      "Bjorn",
      "Sigrid",
      "Anders",
      "Karin",
      "Gunnar",
      "Helga",
      "Olaf",
      "Solveig",
    ],
    last: [
      "Andersen",
      "Hansen",
      "Jensen",
      "Pedersen",
      "Nilsson",
      "Eriksson",
      "Larsson",
      "Karlsson",
      "Svensson",
      "Berg",
    ],
  },
  "central-europe": {
    first: [
      "Stefan",
      "Maria",
      "Josef",
      "Anna",
      "Franz",
      "Elisabeth",
      "Karl",
      "Katharina",
      "Hans",
      "Gertrude",
      "Werner",
      "Brigitte",
    ],
    last: [
      "Huber",
      "Gruber",
      "Bauer",
      "Wagner",
      "Müller",
      "Schmid",
      "Koch",
      "Berger",
      "Maier",
      "Lehner",
    ],
  },
  "southern-africa": {
    first: [
      "Sipho",
      "Nomvula",
      "Thabo",
      "Zanele",
      "Mandla",
      "Nomsa",
      "Bongani",
      "Nompumelelo",
      "Lwazi",
      "Busisiwe",
      "Sifiso",
      "Nokukhanya",
    ],
    last: [
      "Dlamini",
      "Nkosi",
      "Khumalo",
      "Mthembu",
      "Zulu",
      "Sithole",
      "Mkhize",
      "Buthelezi",
      "Shabalala",
      "Ntuli",
    ],
  },
};

const PHONE_FORMATS: Record<string, (h: number) => string> = {
  "east-asia": (h) =>
    `+81-${70 + (h % 30)}-${1000 + (h % 9000)}-${1000 + ((h * 7) % 9000)}`,
  "southeast-asia": (h) =>
    `+66-${80 + (h % 20)}-${100 + (h % 900)}-${1000 + (h % 9000)}`,
  "south-asia": (h) => `+91-${70000 + (h % 30000)}-${10000 + (h % 90000)}`,
  "middle-east": (h) =>
    `+971-5${h % 5}-${100 + (h % 900)}-${1000 + (h % 9000)}`,
  "north-africa": (h) => `+212-${600 + (h % 400)}-${100000 + (h % 900000)}`,
  "east-africa": (h) => `+254-${700 + (h % 300)}-${100000 + (h % 900000)}`,
  "west-africa": (h) =>
    `+233-${200 + (h % 800)}-${100 + (h % 900)}-${1000 + (h % 9000)}`,
  "western-europe": (h) =>
    `+33-${600 + (h % 400)}-${100 + (h % 900)}-${1000 + (h % 9000)}`,
  "eastern-europe": (h) =>
    `+48-${500 + (h % 500)}-${100 + (h % 900)}-${100 + (h % 900)}`,
  "southern-europe": (h) => `+39-${310 + (h % 690)}-${1000000 + (h % 9000000)}`,
  "north-america": (h) =>
    `+1-${200 + (h % 800)}-${100 + (h % 900)}-${1000 + (h % 9000)}`,
  "latin-america": (h) =>
    `+55-${11 + (h % 89)}-${90000 + (h % 10000)}-${1000 + (h % 9000)}`,
  oceania: (h) =>
    `+61-${400 + (h % 600)}-${100 + (h % 900)}-${100 + (h % 900)}`,
  "northern-europe": (h) =>
    `+46-${700 + (h % 300)}-${100 + (h % 900)}-${1000 + (h % 9000)}`,
  "central-europe": (h) => `+43-${660 + (h % 340)}-${1000000 + (h % 9000000)}`,
  "southern-africa": (h) =>
    `+27-${60 + (h % 40)}-${100 + (h % 900)}-${1000 + (h % 9000)}`,
};

const LICENSE_AUTHORITIES: Record<string, string> = {
  "east-asia": "Ministry of Tourism & Culture",
  "southeast-asia": "Tourism Authority",
  "south-asia": "Ministry of Tourism",
  "middle-east": "Department of Tourism & Commerce",
  "north-africa": "National Tourism Board",
  "east-africa": "Tourism Regulatory Authority",
  "west-africa": "Ghana Tourism Authority",
  "western-europe": "National Tourist Board",
  "eastern-europe": "Ministry of Tourism",
  "southern-europe": "Regional Tourism Ministry",
  "north-america": "Tourism & Commerce Board",
  "latin-america": "Ministry of Tourism",
  oceania: "Tourism Australia / NZ",
  "northern-europe": "Nordic Tourism Board",
  "central-europe": "Federal Tourism Ministry",
  "southern-africa": "SA Tourism Board",
};

const SPECIALTIES = [
  ["Historical Sites", "Cultural Tours", "Walking Tours"],
  ["Food Tours", "Market Tours", "Culinary Experiences"],
  ["Adventure & Hiking", "Nature Tours", "Wildlife Safaris"],
  ["Photography Tours", "Sunset Tours", "Scenic Routes"],
  ["Night Life", "Entertainment", "Local Music & Dance"],
  ["Family Tours", "Kid-Friendly Activities", "Educational Tours"],
];

const GUIDE_BIO_TEMPLATES = [
  (name: string, city: string) =>
    `${name} was born and raised in ${city} and has been guiding tourists for over {exp} years. Known for detailed knowledge of local history and hidden gems, ${name} speaks {lang} and loves sharing the authentic side of the city.`,
  (name: string, city: string) =>
    `A certified tourism professional with {exp} years of experience, ${name} specialises in immersive cultural experiences in ${city}. Passionate about food, history and ensuring every visitor leaves with unforgettable memories.`,
  (name: string, city: string) =>
    `${name} is a government-licensed guide who has shown thousands of visitors the beauty of ${city}. With {exp} years of experience, ${name} offers personalised tours that go beyond the tourist trail.`,
];

function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function pick<T>(arr: T[], n: number): T {
  return arr[n % arr.length];
}

function generateLicenseNumber(h: number): string {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const l1 = letters[h % letters.length];
  const l2 = letters[(h * 7) % letters.length];
  const num = 10000 + (h % 90000);
  return `${l1}${l2}-${num}`;
}

export function generateGuidesForCity(
  cityName: string,
  country: string,
  region: string,
): GeneratedGuide[] {
  const names = REGION_NAMES[region] || REGION_NAMES["western-europe"];
  const phoneFn = PHONE_FORMATS[region] || PHONE_FORMATS["western-europe"];
  const authority = LICENSE_AUTHORITIES[region] || "National Tourism Authority";

  const guides: GeneratedGuide[] = [];
  for (let i = 0; i < 3; i++) {
    const h = hashStr(`${cityName}-${country}-guide-${i}`);
    const firstName = pick(names.first, h + i);
    const lastName = pick(names.last, h * 3 + i);
    const name = `${firstName} ${lastName}`;
    const exp = 5 + (h % 16);
    const langList = ["English", "Local Language"];
    if (h % 3 === 0) langList.push("Spanish");
    if (h % 4 === 0) langList.push("French");
    if (h % 5 === 0) langList.push("German");

    const specialtyGroup = pick(SPECIALTIES, h + i);
    const bioTemplate = pick(GUIDE_BIO_TEMPLATES, h + i);
    const bio = bioTemplate(name, cityName)
      .replace("{exp}", String(exp))
      .replace("{lang}", langList.join(", "));

    const basePrice = 60 + (h % 140);
    const rating = 4.0 + (h % 10) / 10;

    guides.push({
      name,
      phone: phoneFn(h),
      license: `${authority} | License #${generateLicenseNumber(h)}`,
      bio,
      languages: langList,
      specialties: specialtyGroup,
      pricePerDay: basePrice,
      rating: Math.round(rating * 10) / 10,
      experience: exp,
      photo: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=F59E0B&color=fff&size=128`,
    });
  }
  return guides;
}

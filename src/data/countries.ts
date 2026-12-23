export type CountryPlace = {
  name: string;
  note: string;
};

/**
 * Country catalogue module.
 *
 * Callers ask for a country, the featured set, or the destinations directory.
 * The raw catalogue, slug index, and grouping rules stay inside this module.
 */

export type CountryGuide = {
  slug: string;
  name: string;
  kind: "country" | "region";
  region: "international" | "domestic";
  featured: boolean;
  tagline: string;
  intro: string;
  image: string;
  imageAlt: string;
  credit?: string;
  bestTime: string;
  bestTimeNote: string;
  days: string;
  daysNote: string;
  budget: string;
  budgetNote: string;
  flights: string;
  flightsNote: string;
  places: CountryPlace[];
  requirements: string[];
  matchTerms: string[];
  includeEuropeCircuits?: boolean;
};

const SCHENGEN_REQUIREMENTS = [
  "Indian passport, valid three months after return.",
  "Schengen visa for most Indian travellers.",
  "Travel insurance that meets Schengen rules.",
  "Funds and leave letters for the visa file.",
];

const COUNTRIES: CountryGuide[] = [
  {
    slug: "france",
    name: "France",
    kind: "country",
    region: "international",
    featured: true,
    tagline: "Paris light, slow tables, and days that do not rush the city.",
    intro:
      "France works best when Paris is allowed to breathe — a market morning, a long lunch, one museum done properly. Many of our journeys pair it with Switzerland, so the pace can shift from streets to mountains without feeling like two separate trips.",
    image: "/trips/swiss-and-paris-paris.jpg",
    imageAlt: "The Eiffel Tower above the Seine at dusk",
    bestTime: "April–June, September–October",
    bestTimeNote:
      "Spring and early autumn keep Paris walkable. July and August are lively and crowded. December is for lights, shorter days, and indoor evenings.",
    days: "6–9 days",
    daysNote:
      "Six days suits Paris alone. Eight or nine days lets you add the Loire, Provence, or a Swiss rail stretch without rushing.",
    budget: "₹2.2–3.8 lakh",
    budgetNote:
      "Indicative land cost per person for a considered stay, before international flights. Our Paris journeys currently start around ₹2.5 lakh.",
    flights: "₹55,000–95,000",
    flightsNote:
      "Typical return economy from Delhi or Mumbai. Peak summer and Christmas sit at the higher end.",
    places: [
      { name: "Paris", note: "Neighbourhoods, museums, and evenings along the Seine." },
      { name: "Versailles", note: "A half-day of gardens if you want the palace without losing the city." },
      { name: "Loire Valley", note: "Châteaux and quiet roads, best with a private driver." },
      { name: "Provence", note: "Markets, stone villages, and a slower southern rhythm." },
      { name: "Nice and the Riviera", note: "Sea light, old towns, and easy day trips." },
      { name: "Lyon", note: "For travellers who care about food more than monuments." },
    ],
    requirements: SCHENGEN_REQUIREMENTS,
    matchTerms: ["paris", "france"],
    includeEuropeCircuits: true,
  },
  {
    slug: "switzerland",
    name: "Switzerland",
    kind: "country",
    region: "international",
    featured: true,
    tagline: "Rail, lakes, and mountain towns paced for Indian families.",
    intro:
      "Switzerland is a country of connections. The journey is often the view — lake steamers, panoramic trains, and villages where lunch can last as long as the weather allows. We plan it around comfort, Indian meals where they matter, and enough free hours that the Alps are not a checklist.",
    image: "/trips/panoramic-switzerland-switzerland-and-paris.jpg",
    imageAlt: "An Alpine village and waterfall in Switzerland",
    bestTime: "June–September, December–February",
    bestTimeNote:
      "Summer opens high trails and lake days. Winter is for snow villages and shorter daylight. May and October are quieter, with some mountain lifts closed.",
    days: "6–8 days",
    daysNote:
      "A week covers two or three bases — often Lucerne or Interlaken, a mountain day, and Zurich or Geneva. Add Paris if you have ten days.",
    budget: "₹2.4–4.2 lakh",
    budgetNote:
      "Indicative land cost per person. Swiss rail and mountain tickets are a real part of the budget. Our Switzerland and Paris journeys start around ₹1.8–2.5 lakh.",
    flights: "₹55,000–1,00,000",
    flightsNote:
      "Typical return economy into Zurich or Geneva from Delhi or Mumbai.",
    places: [
      { name: "Lucerne", note: "Lake walks, old town, and an easy first base." },
      { name: "Interlaken and Jungfrau", note: "Mountain railways and high viewpoints." },
      { name: "Zermatt", note: "Matterhorn days, best with a clear forecast and a slower pace." },
      { name: "Lake Geneva", note: "Lausanne, Montreux, and vineyard towns." },
      { name: "Zurich", note: "A calm arrival city with good Indian food options." },
      { name: "Bernese Oberland", note: "Villages, waterfalls, and scenic trains." },
    ],
    requirements: SCHENGEN_REQUIREMENTS,
    matchTerms: ["switzerland", "swiss", "zurich"],
    includeEuropeCircuits: true,
  },
  {
    slug: "italy",
    name: "Italy",
    kind: "country",
    region: "international",
    featured: true,
    tagline: "Rome, Florence, the lakes, and the south when you want quiet.",
    intro:
      "Italy rewards a short list. Two cities done well beat five cities in a week. We shape it around meals, walking, and the kind of stay that makes a family or a couple feel looked after — from Rome and Florence to the lakes, Amalfi, or quieter Apulia.",
    image: "/countries/italy.jpg",
    imageAlt: "The Trevi Fountain in Rome",
    credit: "Photograph via Wikimedia Commons",
    bestTime: "April–June, September–October",
    bestTimeNote:
      "Late spring and early autumn are the kind months. July and August are hot in the cities and busy on the coast. Winter suits Rome and Florence if you prefer museums to beaches.",
    days: "8–11 days",
    daysNote:
      "Eight days covers Rome and Florence, or Rome and the Amalfi Coast. Eleven days can add Venice or the lakes without turning the trip into transfers.",
    budget: "₹2.3–4.0 lakh",
    budgetNote:
      "Indicative land cost per person for a boutique pace. Coastal stays in peak season sit higher.",
    flights: "₹55,000–95,000",
    flightsNote:
      "Typical return economy into Rome, Milan, or Venice from Delhi or Mumbai.",
    places: [
      { name: "Rome", note: "Ancient streets, long lunches, and evenings in Trastevere." },
      { name: "Florence", note: "Renaissance rooms, leather, and day trips into Tuscany." },
      { name: "Venice", note: "Best with an early start and one unhurried evening." },
      { name: "Amalfi Coast", note: "Cliff towns, boats, and a slower coastal base." },
      { name: "Lake Como", note: "Ferries, gardens, and quiet hotel days." },
      { name: "Apulia", note: "White towns, olive country, and a less hurried south." },
    ],
    requirements: SCHENGEN_REQUIREMENTS,
    matchTerms: ["italy", "rome", "venice", "milan", "florence", "apulia", "amalfi"],
    includeEuropeCircuits: true,
  },
  {
    slug: "spain",
    name: "Spain",
    kind: "country",
    region: "international",
    featured: true,
    tagline: "Barcelona light, Madrid tables, and Andalusian evenings.",
    intro:
      "Spain is generous with time if you let it be. Barcelona and Madrid can share a trip, or Andalusia can hold the whole week — courtyards, late dinners, and trains that make the distances feel civilised. We plan around heat, meal times, and who you are travelling with.",
    image: "/countries/spain.jpg",
    imageAlt: "The Alhambra in Granada at dawn",
    credit: "Photograph via Wikimedia Commons",
    bestTime: "April–June, September–October",
    bestTimeNote:
      "Spring and autumn suit walking cities. July and August are hot inland and busy on the coast. Winter is mild in the south and quieter in Barcelona.",
    days: "7–10 days",
    daysNote:
      "A week covers Barcelona and Madrid, or a slower Andalusian loop. Ten days can add Seville, Granada, and a coast evening.",
    budget: "₹2.0–3.5 lakh",
    budgetNote:
      "Indicative land cost per person. Spain is often kinder on the budget than Switzerland or Scandinavia.",
    flights: "₹55,000–95,000",
    flightsNote:
      "Typical return economy into Barcelona or Madrid from Delhi or Mumbai.",
    places: [
      { name: "Barcelona", note: "Gaudí, the Gothic Quarter, and late evenings by the sea." },
      { name: "Madrid", note: "Museums, markets, and neighbourhood tables." },
      { name: "Seville", note: "Orange trees, river light, and flamenco without the rush." },
      { name: "Granada", note: "The Alhambra, best booked ahead and visited slowly." },
      { name: "Córdoba", note: "The Mezquita and a quieter Andalusian day." },
      { name: "Mallorca", note: "Coves and old towns if the trip wants sea air." },
    ],
    requirements: SCHENGEN_REQUIREMENTS,
    matchTerms: ["spain", "barcelona", "madrid", "seville", "andalusia", "mallorca"],
    includeEuropeCircuits: true,
  },
  {
    slug: "turkey",
    name: "Turkey",
    kind: "country",
    region: "international",
    featured: true,
    tagline: "Istanbul crossings, Cappadocia mornings, and the Aegean coast.",
    intro:
      "Turkey sits close enough for a first international journey and rich enough for a longer one. Istanbul can hold four days on its own. Add Cappadocia for balloons and cave stays, or the coast if the brief is slower and warmer.",
    image: "/trips/discover-wonders-of-turkey-turkey.jpg",
    imageAlt: "The Blue Mosque in Istanbul",
    bestTime: "April–June, September–October",
    bestTimeNote:
      "Spring and autumn are comfortable in Istanbul and Cappadocia. Summer is hot inland and lively on the coast. Winter is quieter, with cooler Cappadocia mornings.",
    days: "6–10 days",
    daysNote:
      "Six days suits Istanbul and Cappadocia. Ten or eleven days can follow the coast toward Kuşadası or Pamukkale. Our Turkey journeys currently run 5–11 days.",
    budget: "₹1.1–2.2 lakh",
    budgetNote:
      "Indicative land cost per person. Our Turkey journeys currently start around ₹85,000.",
    flights: "₹30,000–65,000",
    flightsNote:
      "Typical return economy into Istanbul from Delhi or Mumbai.",
    places: [
      { name: "Istanbul", note: "Mosques, bazaars, Bosphorus ferries, and neighbourhood dinners." },
      { name: "Cappadocia", note: "Cave hotels, valleys, and early balloon mornings." },
      { name: "Pamukkale", note: "White terraces and Hierapolis, often as a day from the coast." },
      { name: "Ephesus", note: "The ancient city, usually paired with Kuşadası or Selçuk." },
      { name: "Kuşadası", note: "A coastal pause after the inland route." },
      { name: "Antalya", note: "Sea, old harbour, and a warmer southern base." },
    ],
    requirements: [
      "A valid Indian passport.",
      "Turkey e-Visa or sticker visa, depending on the passport and other visas held.",
      "Travel insurance is strongly advised.",
      "Carry some local currency for markets; cards work widely in cities.",
    ],
    matchTerms: ["turkey", "istanbul", "cappadocia", "kusadasi", "kuşadası"],
  },
  {
    slug: "greece",
    name: "Greece",
    kind: "country",
    region: "international",
    featured: true,
    tagline: "Athens first, then an island paced for the people travelling.",
    intro:
      "Greece is at its best with one city and one island, not a ferry every morning. Athens gives the history. Santorini, Crete, or a quieter island gives the light. We choose the island around the occasion — honeymoon, family, or a slower friends’ trip.",
    image: "/countries/greece.jpg",
    imageAlt: "White houses and a windmill in Oia, Santorini",
    credit: "Photograph via Wikimedia Commons",
    bestTime: "May–June, September–October",
    bestTimeNote:
      "Late spring and September keep the sea warm without August crowds. July and August are peak island season. Winter is quieter, with fewer ferries.",
    days: "7–10 days",
    daysNote:
      "A week covers Athens and one island. Ten days can add a second island or a slower Crete stay.",
    budget: "₹2.1–3.8 lakh",
    budgetNote:
      "Indicative land cost per person. Santorini in peak season sits at the higher end.",
    flights: "₹55,000–1,00,000",
    flightsNote:
      "Typical return economy into Athens from Delhi or Mumbai. Island hops are usually separate.",
    places: [
      { name: "Athens", note: "The Acropolis, neighbourhoods, and a first or last city night." },
      { name: "Santorini", note: "Caldera views, best with a stay that is not only the sunset point." },
      { name: "Crete", note: "Beaches, old towns, and enough space for a family week." },
      { name: "Mykonos", note: "If the brief wants energy, kept to a short stay." },
      { name: "Naxos or Paros", note: "Softer island days when Santorini feels too staged." },
      { name: "Delphi or Meteora", note: "Mainland days for travellers who want more than the islands." },
    ],
    requirements: SCHENGEN_REQUIREMENTS,
    matchTerms: ["greece", "athens", "santorini", "crete", "mykonos"],
    includeEuropeCircuits: true,
  },
  {
    slug: "czechia",
    name: "Czechia",
    kind: "country",
    region: "international",
    featured: true,
    tagline: "Prague bridges, castle light, and an easy Central European base.",
    intro:
      "Prague is often the first stop on our Central Europe journeys. It is walkable, photogenic, and kind to families who want history without long transfers. We usually pair it with Vienna or Budapest when the trip has a week or more.",
    image: "/trips/prague-vienna-and-budapest-tour-package-prague-budapest.jpg",
    imageAlt: "Charles Bridge and Prague Castle above the Vltava",
    bestTime: "April–June, September–October",
    bestTimeNote:
      "Spring and autumn are ideal for walking. December is festive and cold. Summer is busy on Charles Bridge.",
    days: "4–7 days",
    daysNote:
      "Four days is enough for Prague alone. Seven days matches our Prague, Vienna and Budapest journey.",
    budget: "₹1.4–2.4 lakh",
    budgetNote:
      "Indicative land cost per person. Our Prague, Vienna and Budapest journey currently starts around ₹1.2 lakh.",
    flights: "₹50,000–90,000",
    flightsNote:
      "Typical return economy into Prague from Delhi or Mumbai.",
    places: [
      { name: "Prague Old Town", note: "Squares, the astronomical clock, and evening walks." },
      { name: "Charles Bridge", note: "Best early, before the day crowds arrive." },
      { name: "Prague Castle", note: "A half-day of courtyards and views over the city." },
      { name: "Český Krumlov", note: "A day or overnight if you want a smaller Bohemian town." },
      { name: "Karlovy Vary", note: "Spa town quiet, if the pace wants a pause." },
      { name: "Kutná Hora", note: "A short trip for travellers curious beyond Prague." },
    ],
    requirements: SCHENGEN_REQUIREMENTS,
    matchTerms: ["prague", "czech", "czechia", "budapest"],
    includeEuropeCircuits: true,
  },
  {
    slug: "japan",
    name: "Japan",
    kind: "country",
    region: "international",
    featured: true,
    tagline: "Temple mornings, train corridors, and cities that reward attention.",
    intro:
      "Japan is precise and generous at once. Tokyo for energy, Kyoto for quiet, and a rail pass or reserved seats that keep the days calm. We plan around meal preferences, walking stamina, and the season — cherry blossom, autumn leaves, or a quieter winter.",
    image: "/trips/japan-japan.jpg",
    imageAlt: "A Kyoto lane at dusk with a pagoda beyond",
    bestTime: "March–April, October–November",
    bestTimeNote:
      "Cherry blossom and autumn colour are the celebrated windows, and they book early. Summer is humid. Winter is crisp, with snow in the north.",
    days: "8–12 days",
    daysNote:
      "Eight days covers Tokyo and Kyoto. Twelve days can add Osaka, Hakone, or Hiroshima. Our Japan journeys currently run 7–8 days.",
    budget: "₹2.0–3.8 lakh",
    budgetNote:
      "Indicative land cost per person. Our Japan journeys currently start around ₹1.2 lakh, with longer stays higher.",
    flights: "₹45,000–90,000",
    flightsNote:
      "Typical return economy into Tokyo or Osaka from Delhi or Mumbai.",
    places: [
      { name: "Tokyo", note: "Neighbourhoods, food, and one or two considered sights a day." },
      { name: "Kyoto", note: "Temples, gardens, and early starts before the lanes fill." },
      { name: "Osaka", note: "Street food and an easy rail base." },
      { name: "Hakone", note: "Onsen air and Fuji views when the weather allows." },
      { name: "Nara", note: "A gentle day of deer parks and temple halls." },
      { name: "Hiroshima and Miyajima", note: "If the journey has room for a quieter western stretch." },
    ],
    requirements: [
      "A valid Indian passport.",
      "Indian passport holders generally need a Japan visa. We help with the itinerary and supporting papers.",
      "Visit Japan Web registration is useful for arrival.",
      "Carry a card that works internationally; cash is still useful in smaller places.",
      "Travel insurance is strongly advised.",
    ],
    matchTerms: ["japan", "tokyo", "kyoto", "osaka"],
  },
  {
    slug: "indonesia",
    name: "Indonesia",
    kind: "country",
    region: "international",
    featured: true,
    tagline: "Bali temples, island water, and days that stay unhurried.",
    intro:
      "Most of our Indonesia journeys begin in Bali — Ubud for quiet, the coast for water, and Nusa Lembongan or the Gilis if the group wants an island hop. We plan around traffic, temple etiquette, and the pace a honeymoon or family actually wants.",
    image: "/trips/discover-bali-bali.jpg",
    imageAlt: "Kelingking Beach cliffs and turquoise water in Bali",
    bestTime: "April–October",
    bestTimeNote:
      "The drier months are the easier window. November to March brings more rain, still workable with a flexible plan. July and August are busiest.",
    days: "6–9 days",
    daysNote:
      "Six days suits Ubud and one coast. Eight or nine days can add Lembongan or a slower second base. Our Bali journeys currently run 5–6 days.",
    budget: "₹70,000–1.6 lakh",
    budgetNote:
      "Indicative land cost per person. Our Bali journeys currently start around ₹40,000.",
    flights: "₹25,000–55,000",
    flightsNote:
      "Typical return economy into Bali from Delhi, Mumbai, or Bengaluru.",
    places: [
      { name: "Ubud", note: "Rice terraces, temples, and a quieter inland base." },
      { name: "Uluwatu", note: "Cliffs, sunset, and a more polished coast stay." },
      { name: "Seminyak or Canggu", note: "Cafés, beaches, and easier evenings." },
      { name: "Nusa Penida", note: "Day-trip cliffs and coves, weather permitting." },
      { name: "Nusa Lembongan", note: "A slower island pause across the water." },
      { name: "Gili Islands", note: "If the brief wants snorkelling and fewer cars." },
    ],
    requirements: [
      "A valid Indian passport, usually with six months’ validity.",
      "Indian travellers typically use Visa on Arrival or the official e-VOA. Confirm the current rule before departure.",
      "A return or onward ticket is usually asked for.",
      "Travel insurance is strongly advised.",
      "Temple visits need covered shoulders and knees.",
    ],
    matchTerms: ["bali", "indonesia", "lembongan", "gili", "lombok"],
  },
  {
    slug: "united-arab-emirates",
    name: "United Arab Emirates",
    kind: "country",
    region: "international",
    featured: true,
    tagline: "Dubai ease, desert evenings, and a short flight from India.",
    intro:
      "The UAE is often the first overseas trip for a family, or a polished pause between longer journeys. Dubai can be spectacle or restraint — we plan it around children, shopping, desert time, and how much city energy you actually want.",
    image: "/trips/amazing-dubai-dubai.jpg",
    imageAlt: "The Dubai skyline and Burj Khalifa at sunset",
    bestTime: "November–March",
    bestTimeNote:
      "Winter is the comfortable season for walking and desert evenings. Summer is very hot; indoor plans and early starts matter.",
    days: "4–6 days",
    daysNote:
      "Five days covers Dubai well. Six can add Abu Dhabi without turning the trip into a rush. Our Dubai journey currently runs 5 days.",
    budget: "₹70,000–1.6 lakh",
    budgetNote:
      "Indicative land cost per person. Our Dubai journey currently starts around ₹46,000.",
    flights: "₹15,000–40,000",
    flightsNote:
      "Typical return economy from most major Indian cities. Fares move quickly around holidays.",
    places: [
      { name: "Downtown Dubai", note: "The fountain, the mall, and an easy first base." },
      { name: "Old Dubai", note: "Creek abras, spice and gold souks, and a different scale of city." },
      { name: "Desert evening", note: "Dunes, dinner, and a night away from the towers." },
      { name: "Palm and Marina", note: "Sea air and a more resort-like stay." },
      { name: "Abu Dhabi", note: "Sheikh Zayed Grand Mosque and a calmer capital day." },
      { name: "Sharjah", note: "Museums and a quieter cultural half-day." },
    ],
    requirements: [
      "A valid Indian passport.",
      "Indian passport holders generally need a UAE visa arranged in advance, unless they qualify for a visa on arrival with an eligible residence permit. We confirm the current rule.",
      "Travel insurance is advised.",
      "Dress modestly for mosques and some public places.",
    ],
    matchTerms: ["dubai", "uae", "abu dhabi", "emirates"],
  },
  {
    slug: "singapore",
    name: "Singapore",
    kind: "country",
    region: "international",
    featured: true,
    tagline: "A clean, easy city — gardens, hawker tables, and family days.",
    intro:
      "Singapore is often planned as a short, comfortable journey, sometimes with a cruise. It is kind to first-time international travellers and to families who want good food, short transfers, and days that do not depend on a car.",
    image: "/trips/dreamland-singapore-singapore.jpg",
    imageAlt: "Singapore skyline and waterfront",
    bestTime: "February–April, July–September",
    bestTimeNote:
      "Singapore is warm all year. These months are often a little drier. Rain can arrive any afternoon, so plans stay flexible.",
    days: "4–6 days",
    daysNote:
      "Five days is comfortable. Cruise itineraries run longer. Our Singapore journeys currently run 5–8 days.",
    budget: "₹90,000–1.8 lakh",
    budgetNote:
      "Indicative land cost per person. Our Singapore journeys currently start around ₹68,000.",
    flights: "₹18,000–42,000",
    flightsNote:
      "Typical return economy from major Indian cities.",
    places: [
      { name: "Marina Bay", note: "Gardens, the bay, and an easy evening walk." },
      { name: "Gardens by the Bay", note: "Cloud Forest and the Supertrees, best later in the day." },
      { name: "Chinatown and hawker centres", note: "The city’s real table culture." },
      { name: "Sentosa", note: "If the group wants beaches and attractions." },
      { name: "Little India and Kampong Glam", note: "Colour, food, and shorter neighbourhood walks." },
      { name: "Night Safari or the Zoo", note: "A family favourite when the trip allows a slower day." },
    ],
    requirements: [
      "A valid Indian passport, usually with six months’ validity.",
      "Indian passport holders generally need a Singapore visa arranged before travel.",
      "SG Arrival Card submission is usually required before arrival.",
      "Travel insurance is advised.",
    ],
    matchTerms: ["singapore", "genting"],
  },
  {
    slug: "georgia",
    name: "Georgia",
    kind: "country",
    region: "international",
    featured: true,
    tagline: "Tbilisi courtyards, wine country, and Caucasus mountain roads.",
    intro:
      "Georgia is for travellers who want something rarer without a punishing flight. Tbilisi is warm and walkable. Kakheti is wine and long lunches. Kazbegi is the mountain day. We keep the driving sensible and the evenings unhurried.",
    image: "/countries/georgia.jpg",
    imageAlt: "Tbilisi old town and Narikala fortress at dusk",
    credit: "Photograph via Wikimedia Commons",
    bestTime: "May–June, September–October",
    bestTimeNote:
      "Late spring and early autumn suit both the city and the mountains. Summer is warmer and busier. Winter can close or slow some mountain roads.",
    days: "6–8 days",
    daysNote:
      "A week covers Tbilisi, Kakheti, and Kazbegi. Six days works if you keep to two bases.",
    budget: "₹1.2–2.2 lakh",
    budgetNote:
      "Indicative land cost per person. Georgia is often gentler on the budget than Western Europe.",
    flights: "₹35,000–70,000",
    flightsNote:
      "Typical return economy into Tbilisi from Delhi or Mumbai, sometimes with one stop.",
    places: [
      { name: "Tbilisi", note: "Old town balconies, sulphur baths, and long dinners." },
      { name: "Mtskheta", note: "An easy half-day of churches and river views." },
      { name: "Kakheti", note: "Wine estates, Sighnaghi, and a slower countryside night." },
      { name: "Kazbegi", note: "The mountain road and Gergeti Trinity Church." },
      { name: "Gudauri", note: "High Caucasus air, and snow in winter." },
      { name: "Uplistsikhe", note: "Rock-hewn streets on the way west, if the route allows." },
    ],
    requirements: [
      "A valid Indian passport.",
      "Indian passport holders generally need a Georgia e-Visa or a qualifying visa from another country. We confirm the current rule.",
      "Travel insurance is advised.",
      "Mountain roads need daylight and a driver who knows the season.",
    ],
    matchTerms: ["georgia", "tbilisi", "kakheti", "kazbegi"],
  },
  {
    slug: "austria",
    name: "Austria",
    kind: "country",
    region: "international",
    featured: false,
    tagline: "Vienna rooms, coffee houses, and an elegant Central European pause.",
    intro:
      "Vienna is often the middle chapter of a Prague–Vienna–Budapest journey. It rewards a slower day — a palace, a concert if the dates allow, and an evening that does not need a plan.",
    image: "/countries/austria.jpg",
    imageAlt: "The Hofburg palace facade in Vienna",
    credit: "Photograph via Wikimedia Commons",
    bestTime: "April–June, September–October",
    bestTimeNote: "Spring and autumn are comfortable for walking. December is Christmas markets and cold evenings.",
    days: "3–5 days",
    daysNote: "Three days suits Vienna alone. It usually sits inside a 7-day Central Europe journey.",
    budget: "₹1.6–2.8 lakh",
    budgetNote: "Indicative land cost per person for a Vienna-focused stay.",
    flights: "₹50,000–90,000",
    flightsNote: "Typical return economy into Vienna from Delhi or Mumbai.",
    places: [
      { name: "Innere Stadt", note: "The historic centre, best on foot." },
      { name: "Schönbrunn", note: "Palace rooms and gardens." },
      { name: "Hofburg", note: "Imperial rooms and the Spanish Riding School if dates align." },
      { name: "Belvedere", note: "Art and gardens, a quieter afternoon." },
      { name: "Naschmarkt", note: "A food walk rather than a formal lunch plan." },
      { name: "Wachau Valley", note: "A day of river towns if the trip has room." },
    ],
    requirements: SCHENGEN_REQUIREMENTS,
    matchTerms: ["austria", "vienna"],
    includeEuropeCircuits: true,
  },
  {
    slug: "hungary",
    name: "Hungary",
    kind: "country",
    region: "international",
    featured: false,
    tagline: "Budapest baths, river light, and a warm close to Central Europe.",
    intro:
      "Budapest is usually the last city on our Central Europe route. The Danube, the baths, and ruin-bar evenings give the trip a different energy from Prague or Vienna.",
    image: "/countries/hungary.jpg",
    imageAlt: "The Hungarian Parliament Building reflected in the Danube",
    credit: "Photograph via Wikimedia Commons",
    bestTime: "April–June, September–October",
    bestTimeNote: "Spring and autumn are the kind walking seasons. Winter is cold, with baths as the indoor pleasure.",
    days: "3–4 days",
    daysNote: "Three days is enough for Budapest. It usually shares a week with Prague and Vienna.",
    budget: "₹1.3–2.3 lakh",
    budgetNote: "Indicative land cost per person. Hungary is often kinder on the budget than Vienna.",
    flights: "₹50,000–90,000",
    flightsNote: "Typical return economy into Budapest from Delhi or Mumbai.",
    places: [
      { name: "Parliament and the Danube", note: "Best at dusk, from the river or the Buda side." },
      { name: "Buda Castle", note: "Views, courtyards, and a slower morning." },
      { name: "Széchenyi or Gellért Baths", note: "A thermal afternoon, planned around the group." },
      { name: "Jewish Quarter", note: "Ruin bars and evening walks, if that suits the trip." },
      { name: "Fisherman’s Bastion", note: "A short viewpoint, early if you can." },
      { name: "Szentendre", note: "A Danube town day if you want to leave the city." },
    ],
    requirements: SCHENGEN_REQUIREMENTS,
    matchTerms: ["hungary", "budapest"],
    includeEuropeCircuits: true,
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    kind: "country",
    region: "international",
    featured: false,
    tagline: "London neighbourhoods, and Britain beyond if the days allow.",
    intro:
      "The UK is a separate visa journey from Schengen, so it works best as its own trip or as a carefully planned add-on. London can hold a week. The countryside needs more days and a slower brief.",
    image: "/countries/united-kingdom.jpg",
    imageAlt: "Tower Bridge in London at night",
    credit: "Photograph via Wikimedia Commons",
    bestTime: "May–September",
    bestTimeNote: "Late spring to early autumn gives longer days. Winter is darker, with museums and theatre instead of parks.",
    days: "6–9 days",
    daysNote: "A week is right for London. Nine days can add Bath, the Cotswolds, or Edinburgh.",
    budget: "₹2.4–4.2 lakh",
    budgetNote: "Indicative land cost per person. London stays are a large part of the budget.",
    flights: "₹50,000–95,000",
    flightsNote: "Typical return economy into London from Delhi or Mumbai.",
    places: [
      { name: "London", note: "Neighbourhoods over a packed monument list." },
      { name: "Westminster and the South Bank", note: "A first orientation day." },
      { name: "Bath", note: "Stone streets and a calmer English day." },
      { name: "Cotswolds", note: "Villages, best with a driver." },
      { name: "Edinburgh", note: "If the journey wants Scotland." },
      { name: "Lake District", note: "For a slower nature stretch." },
    ],
    requirements: [
      "A valid Indian passport.",
      "Indian passport holders need a UK visa. This is separate from a Schengen visa.",
      "Travel insurance is advised.",
      "Start the visa early; appointment and decision times vary.",
    ],
    matchTerms: ["london", "england", "united kingdom", "uk", "scotland"],
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    kind: "country",
    region: "international",
    featured: false,
    tagline: "Kuala Lumpur ease, highlands, and Langkawi water.",
    intro:
      "Malaysia is a comfortable first or second international journey — short flights, familiar food options, and a mix of city, hills, and island. We plan it around family pace and how much beach time the group wants.",
    image: "/trips/cameron-highlands-kuala-lumpur-malaysia.jpg",
    imageAlt: "The Petronas Towers in Kuala Lumpur at dusk",
    bestTime: "December–February, June–August",
    bestTimeNote: "Weather differs by coast. These windows are often easier for Kuala Lumpur and Langkawi, though rain is always possible.",
    days: "5–7 days",
    daysNote: "Six days covers Kuala Lumpur and Langkawi or the highlands. Our Malaysia journeys currently run 4–6 days.",
    budget: "₹60,000–1.4 lakh",
    budgetNote: "Indicative land cost per person. Our Malaysia journeys currently start around ₹30,000.",
    flights: "₹18,000–40,000",
    flightsNote: "Typical return economy into Kuala Lumpur from major Indian cities.",
    places: [
      { name: "Kuala Lumpur", note: "Towers, Batu Caves, and neighbourhood food." },
      { name: "Cameron Highlands", note: "Tea country and cooler air." },
      { name: "Langkawi", note: "Island days and a slower close." },
      { name: "Penang", note: "George Town streets and hawker food." },
      { name: "Malacca", note: "A heritage day if the route allows." },
      { name: "Putrajaya", note: "A short architectural pause outside the capital." },
    ],
    requirements: [
      "A valid Indian passport.",
      "Indian travellers should check the current Malaysia entry rule — visa-free windows have changed before.",
      "Malaysia Digital Arrival Card is usually required.",
      "Travel insurance is advised.",
    ],
    matchTerms: ["malaysia", "kuala", "langkawi", "cameron"],
  },
  {
    slug: "vietnam",
    name: "Vietnam",
    kind: "country",
    region: "international",
    featured: false,
    tagline: "Saigon energy, or a slower north if the days allow.",
    intro:
      "Vietnam can be a short southern journey or a longer north-to-south line. Our current itineraries lean toward Saigon and a compact first visit. We plan around heat, food, and how much city walking feels right.",
    image: "/trips/vibrant-vietnam-vietnam.jpg",
    imageAlt: "Vietnam journey landscape",
    bestTime: "December–April",
    bestTimeNote: "The south is generally drier in these months. The north is cooler in winter and wetter later in the year.",
    days: "5–8 days",
    daysNote: "Five days suits Ho Chi Minh City and nearby days. Eight days can add Hanoi or Hoi An. Our Vietnam journeys currently run 4–5 days.",
    budget: "₹80,000–1.6 lakh",
    budgetNote: "Indicative land cost per person. Our Vietnam journeys currently start around ₹69,000.",
    flights: "₹22,000–48,000",
    flightsNote: "Typical return economy into Ho Chi Minh City or Hanoi from major Indian cities.",
    places: [
      { name: "Ho Chi Minh City", note: "Markets, coffee, and a lively first base." },
      { name: "Mekong Delta", note: "A day of river life outside the city." },
      { name: "Hanoi", note: "Old Quarter lanes and a different northern rhythm." },
      { name: "Ha Long Bay", note: "If the trip has room for an overnight boat." },
      { name: "Hoi An", note: "Lantern evenings and a slower central stay." },
      { name: "Hue", note: "Imperial history between Hoi An and the north." },
    ],
    requirements: [
      "A valid Indian passport, usually with six months’ validity.",
      "Indian passport holders generally need a Vietnam e-Visa. Apply with the correct entry port.",
      "Travel insurance is advised.",
    ],
    matchTerms: ["vietnam", "saigon", "hanoi", "ho chi minh"],
  },
  {
    slug: "nepal",
    name: "Nepal",
    kind: "country",
    region: "international",
    featured: false,
    tagline: "Kathmandu temples, Pokhara water, and Himalayan air.",
    intro:
      "Nepal is close, familiar in some ways, and still a different country in others. A week can hold Kathmandu and Pokhara. Trekking needs more days, fitness, and a different plan.",
    image: "/trips/nepal-nepal.jpg",
    imageAlt: "A temple reflected on still water in Nepal",
    bestTime: "October–November, March–April",
    bestTimeNote: "These months usually bring clearer mountain views. Monsoon is greener and less reliable for flights to mountain towns.",
    days: "6–8 days",
    daysNote: "A week covers Kathmandu and Pokhara. Our Nepal journey currently runs 8 days.",
    budget: "₹55,000–1.2 lakh",
    budgetNote: "Indicative land cost per person. Our Nepal journey currently starts around ₹40,000.",
    flights: "₹10,000–28,000",
    flightsNote: "Typical return economy into Kathmandu from major Indian cities.",
    places: [
      { name: "Kathmandu", note: "Durbar squares, Boudhanath, and Pashupatinath." },
      { name: "Bhaktapur", note: "A quieter heritage day outside the capital." },
      { name: "Pokhara", note: "Lakeside evenings and mountain views when the sky clears." },
      { name: "Sarangkot", note: "An early viewpoint above Pokhara." },
      { name: "Nagarkot", note: "A ridge stay if you want sunrise closer to Kathmandu." },
      { name: "Chitwan", note: "If the journey wants jungle rather than only mountains." },
    ],
    requirements: [
      "Indian citizens can usually enter Nepal with a valid passport or voter ID. Carry the original.",
      "No visa is generally required for Indian travellers, but entry rules should still be checked before travel.",
      "Travel insurance is advised, especially if the plan includes altitude.",
    ],
    matchTerms: ["nepal", "kathmandu", "pokhara"],
  },
  {
    slug: "egypt",
    name: "Egypt",
    kind: "country",
    region: "international",
    featured: false,
    tagline: "Cairo’s monuments, Nile light, and a journey built around heat and timing.",
    intro:
      "Egypt is a history journey first. Cairo and Giza need early starts. A Nile stretch or a Red Sea pause changes the pace. We plan around crowds, heat, and how much walking the group wants.",
    image: "/trips/egypt-egypt.jpg",
    imageAlt: "The Sphinx and the Pyramid of Khafre at Giza",
    bestTime: "October–April",
    bestTimeNote: "Cooler months are kinder for temple days. Summer is very hot, especially inland.",
    days: "7–9 days",
    daysNote: "A week covers Cairo and a Nile or Red Sea chapter. Our Egypt journey currently runs 7 days.",
    budget: "₹1.0–2.0 lakh",
    budgetNote: "Indicative land cost per person. Our Egypt journey currently starts around ₹70,000.",
    flights: "₹30,000–60,000",
    flightsNote: "Typical return economy into Cairo from Delhi or Mumbai.",
    places: [
      { name: "Giza", note: "Pyramids and the Sphinx, best early." },
      { name: "Cairo", note: "The Egyptian Museum or Grand Egyptian Museum, and old city walks." },
      { name: "Luxor", note: "Karnak, the Valley of the Kings, and Nile evenings." },
      { name: "Aswan", note: "A quieter Nile town and Philae." },
      { name: "Abu Simbel", note: "A long day or short flight if the route allows." },
      { name: "Hurghada or Sharm", note: "A sea close if the trip wants rest after the monuments." },
    ],
    requirements: [
      "A valid Indian passport, usually with six months’ validity.",
      "Indian passport holders generally need an Egypt visa or e-Visa. Confirm the current rule.",
      "Travel insurance is advised.",
      "Modest dress is expected at religious sites.",
    ],
    matchTerms: ["egypt", "cairo", "luxor", "giza"],
  },
  {
    slug: "south-africa",
    name: "South Africa",
    kind: "country",
    region: "international",
    featured: false,
    tagline: "Cape Town light, garden-route air, and safari if the days allow.",
    intro:
      "South Africa is a longer-haul journey and worth the days. Cape Town can hold a week on its own. Safari needs a different lodge plan and a clearer brief about comfort and wildlife.",
    image: "/trips/south-africa-south-africa.jpg",
    imageAlt: "A river canyon and green mountains in South Africa",
    bestTime: "October–April for Cape Town; May–September for many safari areas",
    bestTimeNote: "Cape Town’s summer is warm and windy. Safari seasons vary by park. We match the month to the brief.",
    days: "8–12 days",
    daysNote: "Eight days suits Cape Town and the Cape. Twelve days can add safari. Our South Africa journey currently runs 7 days.",
    budget: "₹2.8–5.0 lakh",
    budgetNote: "Indicative land cost per person. Safari lodges raise the figure quickly. Our South Africa journey currently starts around ₹2.5 lakh.",
    flights: "₹50,000–95,000",
    flightsNote: "Typical return economy into Johannesburg or Cape Town from Delhi or Mumbai.",
    places: [
      { name: "Cape Town", note: "Table Mountain, the waterfront, and neighbourhood days." },
      { name: "Cape Peninsula", note: "Chapman’s Peak, Cape Point, and penguins at Boulders." },
      { name: "Winelands", note: "Stellenbosch or Franschhoek for a slower day." },
      { name: "Garden Route", note: "Coastal towns if the trip has more than a week." },
      { name: "Kruger or a private reserve", note: "Safari days, planned around lodge style." },
      { name: "Johannesburg", note: "Usually an arrival or safari gateway rather than the heart of the trip." },
    ],
    requirements: [
      "A valid Indian passport.",
      "Indian passport holders generally need a South Africa visa. Start early.",
      "Travel insurance is strongly advised.",
      "Some safari areas need malaria advice from a doctor.",
    ],
    matchTerms: ["south africa", "cape town", "kruger"],
  },
  {
    slug: "canada",
    name: "Canada",
    kind: "country",
    region: "international",
    featured: false,
    tagline: "Rockies lakes, long daylight, and a journey that needs visa time.",
    intro:
      "Canada is a visa-led journey. The Rockies — Banff, Lake Louise, and the Icefields — are the usual first brief. Cities can come before or after if the days and the visa allow.",
    image: "/trips/canada-tour-package-america.jpg",
    imageAlt: "Moraine Lake and the Canadian Rockies",
    bestTime: "June–September",
    bestTimeNote: "Summer opens the mountain roads and lake colour. Winter is for snow and ski towns, with shorter days.",
    days: "8–12 days",
    daysNote: "Ten days suits the Rockies well. Our Canada journey currently runs 7 days.",
    budget: "₹2.6–4.5 lakh",
    budgetNote: "Indicative land cost per person. Our Canada journey currently starts around ₹1.32 lakh.",
    flights: "₹70,000–1,40,000",
    flightsNote: "Typical return economy into Vancouver or Calgary from Delhi or Mumbai.",
    places: [
      { name: "Banff", note: "The usual Rockies base." },
      { name: "Lake Louise and Moraine Lake", note: "Early starts, and seasonal access rules." },
      { name: "Icefields Parkway", note: "A full scenic driving day." },
      { name: "Jasper", note: "A quieter northern Rockies town." },
      { name: "Vancouver", note: "If the journey begins or ends on the west coast." },
      { name: "Toronto or Niagara", note: "An eastern add-on when the visa and days allow." },
    ],
    requirements: [
      "A valid Indian passport.",
      "Indian passport holders need a Canada visa. Processing times vary, so start early.",
      "Travel insurance is strongly advised.",
      "Some lakes and parks need timed access or shuttle bookings in peak season.",
    ],
    matchTerms: ["canada", "america", "banff", "vancouver"],
  },
  {
    slug: "hong-kong",
    name: "Hong Kong",
    kind: "country",
    region: "international",
    featured: false,
    tagline: "Harbour nights, island ferries, and a compact city journey.",
    intro:
      "Hong Kong works as a short, vivid city trip — skyline, food, and a day on the water or up to the Peak. It can also sit beside a wider East Asia plan.",
    image: "/trips/hong-kong-hong-kong.jpg",
    imageAlt: "Hong Kong harbour and skyline",
    bestTime: "October–December, March–April",
    bestTimeNote: "Autumn and spring are more comfortable. Summer is hot, humid, and in typhoon season.",
    days: "4–6 days",
    daysNote: "Five days is enough for the city and one slower day. Our Hong Kong journey currently runs 6 days.",
    budget: "₹1.0–2.0 lakh",
    budgetNote: "Indicative land cost per person. Our Hong Kong journey currently starts around ₹70,000.",
    flights: "₹22,000–48,000",
    flightsNote: "Typical return economy from major Indian cities.",
    places: [
      { name: "Victoria Harbour", note: "The skyline, best from the water or Tsim Sha Tsui." },
      { name: "Victoria Peak", note: "A clear evening if the weather allows." },
      { name: "Central and Sheung Wan", note: "Streets, trams, and food." },
      { name: "Lantau", note: "The Big Buddha and a different scale of island." },
      { name: "Star Ferry", note: "The simplest harbour crossing." },
      { name: "Temple Street or local markets", note: "An evening of street energy." },
    ],
    requirements: [
      "A valid Indian passport.",
      "Indian passport holders generally need to complete Hong Kong’s pre-arrival registration. Confirm the current rule.",
      "Travel insurance is advised.",
    ],
    matchTerms: ["hong kong"],
  },
  {
    slug: "philippines",
    name: "Philippines",
    kind: "country",
    region: "international",
    featured: false,
    tagline: "Island water, warm hospitality, and a journey built around boat days.",
    intro:
      "The Philippines is an island country, so the plan depends on which water you want — and how many internal flights feel reasonable. We keep the hops few and the beach days real.",
    image: "/trips/philippines-discovery-trail-philippines.jpg",
    imageAlt: "Philippines island travel",
    bestTime: "December–May",
    bestTimeNote: "The drier months are the easier window. Typhoon risk rises later in the year.",
    days: "7–10 days",
    daysNote: "A week covers Manila and one island region. Our Philippines journey currently runs 7 days.",
    budget: "₹90,000–1.8 lakh",
    budgetNote: "Indicative land cost per person. Our Philippines journey currently starts around ₹59,000.",
    flights: "₹25,000–55,000",
    flightsNote: "Typical return economy into Manila from major Indian cities. Island flights are extra.",
    places: [
      { name: "Manila", note: "Usually a gateway night rather than the heart of the trip." },
      { name: "Palawan", note: "Lagoons and island-hopping, with boat days planned around weather." },
      { name: "El Nido", note: "Limestone islands and a slower beach base." },
      { name: "Coron", note: "Lakes, wrecks, and clear water." },
      { name: "Cebu", note: "A second island option with waterfalls and nearby shores." },
      { name: "Bohol", note: "Chocolate Hills and quieter island days." },
    ],
    requirements: [
      "A valid Indian passport, usually with six months’ validity.",
      "Indian travellers should check the current Philippines entry rule before booking.",
      "Travel insurance is advised.",
      "Island transfers depend on weather; keep a buffer day where you can.",
    ],
    matchTerms: ["philippines", "palawan", "manila", "cebu"],
  },
  {
    slug: "brazil",
    name: "Brazil",
    kind: "country",
    region: "international",
    featured: false,
    tagline: "Rio’s coast and forest, composed when the brief asks for South America.",
    intro:
      "Brazil is not a fixed catalogue journey for us yet. When a family or a couple wants Rio, we compose it around neighbourhoods, the coast, and how much city energy feels right.",
    image: "/countries/brazil.jpg",
    imageAlt: "Christ the Redeemer above Rio de Janeiro",
    credit: "Photograph via Wikimedia Commons",
    bestTime: "May–October",
    bestTimeNote: "These months are often drier and milder in Rio. Carnival is festive and crowded, and needs a different plan.",
    days: "8–12 days",
    daysNote: "Ten days suits Rio and one further region, such as Iguazu, without rushing.",
    budget: "₹2.8–4.8 lakh",
    budgetNote: "Indicative land cost per person for a composed journey.",
    flights: "₹80,000–1,50,000",
    flightsNote: "Typical return economy into São Paulo or Rio from Delhi or Mumbai, usually with a connection.",
    places: [
      { name: "Rio de Janeiro", note: "Christ the Redeemer, Sugarloaf, and beach neighbourhoods." },
      { name: "Ipanema and Leblon", note: "A calmer coastal base." },
      { name: "Santa Teresa", note: "Hills, studios, and older Rio." },
      { name: "Iguazu Falls", note: "If the journey can take a domestic flight." },
      { name: "Paraty", note: "A colonial coast town for a slower chapter." },
      { name: "São Paulo", note: "Usually a gateway, or a food city if that is the brief." },
    ],
    requirements: [
      "A valid Indian passport.",
      "Indian passport holders generally need a Brazil visa. Start early.",
      "Travel insurance is strongly advised.",
      "Check current health guidance before travel.",
    ],
    matchTerms: ["brazil", "rio"],
  },
  {
    slug: "argentina",
    name: "Argentina",
    kind: "country",
    region: "international",
    featured: false,
    tagline: "Buenos Aires evenings, and Patagonia when the days are long enough.",
    intro:
      "Argentina asks for time. Buenos Aires can hold a city week. Patagonia is a different journey — glaciers, wind, and distances that need a calm plan.",
    image: "/countries/argentina.jpg",
    imageAlt: "Perito Moreno Glacier in Patagonia",
    credit: "Photograph via Wikimedia Commons",
    bestTime: "October–April",
    bestTimeNote: "Southern spring to autumn suits Patagonia. Buenos Aires is pleasant in spring and autumn.",
    days: "10–14 days",
    daysNote: "Ten days can cover Buenos Aires and one Patagonian base. Two weeks is kinder.",
    budget: "₹3.0–5.2 lakh",
    budgetNote: "Indicative land cost per person. Patagonia lodges raise the figure.",
    flights: "₹90,000–1,60,000",
    flightsNote: "Typical return economy into Buenos Aires from Delhi or Mumbai, usually with connections.",
    places: [
      { name: "Buenos Aires", note: "Neighbourhoods, steak, and late evenings." },
      { name: "San Telmo and La Boca", note: "Older streets, best with a local sense of timing." },
      { name: "El Calafate", note: "The base for Perito Moreno Glacier." },
      { name: "El Chaltén", note: "Walking country, if the group wants trails." },
      { name: "Mendoza", note: "Wine country and Andes light." },
      { name: "Iguazu", note: "The falls, often combined with a wider South America plan." },
    ],
    requirements: [
      "A valid Indian passport.",
      "Indian passport holders generally need an Argentina visa unless a qualifying exemption applies. Confirm before booking.",
      "Travel insurance is strongly advised.",
    ],
    matchTerms: ["argentina", "buenos", "patagonia"],
  },
  {
    slug: "peru",
    name: "Peru",
    kind: "country",
    region: "international",
    featured: false,
    tagline: "Lima tables, Cusco altitude, and Machu Picchu with enough acclimatising days.",
    intro:
      "Peru is an altitude journey as much as a sightseeing one. Cusco needs slower first days. Machu Picchu needs tickets and a calm morning. We do not rush the Andes.",
    image: "/countries/peru.jpg",
    imageAlt: "Machu Picchu terraces and peaks",
    credit: "Photograph via Wikimedia Commons",
    bestTime: "May–September",
    bestTimeNote: "The drier Andean months are the usual window. February can close the Inca Trail for maintenance.",
    days: "9–12 days",
    daysNote: "Ten days allows Lima, Cusco, the Sacred Valley, and Machu Picchu without skipping acclimatisation.",
    budget: "₹2.8–4.8 lakh",
    budgetNote: "Indicative land cost per person for a composed journey.",
    flights: "₹90,000–1,60,000",
    flightsNote: "Typical return economy into Lima from Delhi or Mumbai, usually with connections.",
    places: [
      { name: "Lima", note: "Coast, food, and a gentler first night before altitude." },
      { name: "Cusco", note: "The Andean base, planned with rest days." },
      { name: "Sacred Valley", note: "Pisac, Ollantaytambo, and lower altitude nights." },
      { name: "Machu Picchu", note: "Timed entry, usually from Aguas Calientes." },
      { name: "Maras and Moray", note: "Salt pans and terraces in the valley." },
      { name: "Rainbow Mountain", note: "Only if the group is acclimatised and wants a long day." },
    ],
    requirements: [
      "A valid Indian passport.",
      "Indian passport holders generally need a Peru visa unless a qualifying exemption applies. Confirm before booking.",
      "Travel insurance with altitude cover is strongly advised.",
      "Machu Picchu tickets and train seats should be secured early in peak months.",
    ],
    matchTerms: ["peru", "machu", "cusco", "lima"],
  },
  {
    slug: "kashmir",
    name: "Kashmir",
    kind: "region",
    region: "domestic",
    featured: true,
    tagline: "Dal Lake mornings, meadow days, and mountain air close to home.",
    intro:
      "Kashmir changes with the month — tulips, summer meadows, autumn chinars, winter snow. We plan Srinagar, Gulmarg, Pahalgam, and Sonmarg around weather, road time, and whether the group wants houseboats, hotels, or both.",
    image: "/countries/kashmir.jpg",
    imageAlt: "Shikaras on Dal Lake with snow mountains beyond",
    credit: "Photograph via Wikimedia Commons",
    bestTime: "March–October, December–February",
    bestTimeNote: "Spring brings gardens. Summer is for meadows. Winter is snow and shorter days. Roads and gondolas depend on weather.",
    days: "5–7 days",
    daysNote: "Six days covers Srinagar and two valleys. Our Kashmir journeys currently run 6–8 days.",
    budget: "₹35,000–80,000",
    budgetNote: "Indicative land cost per person. Our Kashmir journeys currently start around ₹30,000.",
    flights: "₹6,000–18,000",
    flightsNote: "Typical return airfare into Srinagar from major Indian cities.",
    places: [
      { name: "Srinagar", note: "Dal Lake, gardens, and old city walks." },
      { name: "Gulmarg", note: "Meadows, gondola, and snow in winter." },
      { name: "Pahalgam", note: "River valleys and a gentler mountain base." },
      { name: "Sonmarg", note: "A day of high meadows when the road is open." },
      { name: "Doodhpathri or Yusmarg", note: "Quieter valleys if you want fewer crowds." },
      { name: "Gulmarg to Tangmarg", note: "Village air beyond the main gondola crowds." },
    ],
    requirements: [
      "A government photo ID for Indian travellers. Carry the original.",
      "Postpaid mobile connections are the reliable choice; prepaid SIMs from outside often do not work.",
      "Weather can change road and gondola plans. Keep a buffer.",
      "Warm layers even in summer evenings.",
    ],
    matchTerms: ["kashmir", "srinagar", "gulmarg"],
  },
  {
    slug: "kerala",
    name: "Kerala",
    kind: "region",
    region: "domestic",
    featured: false,
    tagline: "Backwaters, tea hills, and a slower south Indian week.",
    intro:
      "Kerala is a pace journey — a houseboat night, a hill station, and coast if the group wants it. We plan around monsoon, meals, and how much road time feels kind.",
    image: "/trips/kerala-kerala.jpg",
    imageAlt: "A houseboat on the Kerala backwaters",
    bestTime: "September–March",
    bestTimeNote: "After the monsoon, the backwaters and hills are lush. Summer is warmer. Peak monsoon is dramatic and wet.",
    days: "5–7 days",
    daysNote: "Six days covers Kochi or a coast, Munnar, and Alleppey. Our Kerala journey currently runs 5 days.",
    budget: "₹30,000–70,000",
    budgetNote: "Indicative land cost per person. Our Kerala journey currently starts around ₹35,500.",
    flights: "₹5,000–16,000",
    flightsNote: "Typical return airfare into Kochi from major Indian cities.",
    places: [
      { name: "Kochi", note: "Fort Kochi streets and an easy arrival." },
      { name: "Munnar", note: "Tea hills and cooler air." },
      { name: "Alleppey", note: "Backwater houseboat or a quieter lakeside stay." },
      { name: "Kumarakom", note: "A calmer lake base." },
      { name: "Thekkady", note: "Spice country and forest edges." },
      { name: "Varkala or Kovalam", note: "If the trip wants a coast close." },
    ],
    requirements: [
      "A government photo ID for Indian travellers.",
      "Monsoon and hill roads can slow transfers.",
      "Houseboat plans should match the group size and comfort expected.",
    ],
    matchTerms: ["kerala", "kochi", "munnar", "alleppey"],
  },
  {
    slug: "goa",
    name: "Goa",
    kind: "region",
    region: "domestic",
    featured: false,
    tagline: "North energy or south quiet — Goa depends on the brief.",
    intro:
      "Goa is not one trip. North Goa is livelier. South Goa is slower. We choose the base around the occasion, the season, and whether the group wants beaches, old churches, or both.",
    image: "/trips/goa-goa.jpg",
    imageAlt: "A Goa beach and palms",
    bestTime: "November–February",
    bestTimeNote: "The dry, cooler months are the usual window. Monsoon is green and quiet, with rough seas.",
    days: "4–6 days",
    daysNote: "Five days is enough for one coast and a few unplanned hours. Our Goa journey currently runs 4 days.",
    budget: "₹25,000–60,000",
    budgetNote: "Indicative land cost per person. Our Goa journey currently starts around ₹25,000.",
    flights: "₹4,000–14,000",
    flightsNote: "Typical return airfare into Goa from major Indian cities.",
    places: [
      { name: "South Goa beaches", note: "Slower shores for families and couples." },
      { name: "Old Goa", note: "Churches and a quieter heritage morning." },
      { name: "Panjim and Fontainhas", note: "Latin Quarter lanes and an evening walk." },
      { name: "North Goa", note: "If the group wants markets and more nightlife." },
      { name: "Spice plantation", note: "A half-day inland." },
      { name: "Divar or Chorao", note: "Island quiet away from the main beaches." },
    ],
    requirements: [
      "A government photo ID for Indian travellers.",
      "Peak December dates need earlier stays.",
      "Beach plans change with monsoon and local rules.",
    ],
    matchTerms: ["goa"],
  },
  {
    slug: "himachal",
    name: "Himachal Pradesh",
    kind: "region",
    region: "domestic",
    featured: false,
    tagline: "Shimla, Manali, and hill roads planned around weather.",
    intro:
      "Himachal is a road journey. Manali, Shimla, and Dalhousie can share a trip if the days are honest about driving time. We plan around altitude, season, and whether the group wants snow, orchards, or a quieter ridge town.",
    image: "/trips/shimla-manali-dalhousie-himachal-pradesh.jpg",
    imageAlt: "Himachal hill country",
    bestTime: "March–June, September–November",
    bestTimeNote: "Spring and autumn are comfortable. Summer is busy. Winter is snow in the higher towns, with slower roads.",
    days: "6–8 days",
    daysNote: "A week covers two hill bases. Our Himachal journey currently runs 8 days; shorter Manali trips run about 4 days.",
    budget: "₹25,000–65,000",
    budgetNote: "Indicative land cost per person. Our Himachal journeys currently start around ₹7,500–25,000 depending on length.",
    flights: "₹5,000–16,000",
    flightsNote: "Typical return airfare into Chandigarh or Kullu, or a road journey from Delhi or Chandigarh.",
    places: [
      { name: "Shimla", note: "Ridge walks and a classic first hill town." },
      { name: "Manali", note: "Valley base for Solang, Old Manali, and day roads." },
      { name: "Dalhousie", note: "A quieter colonial hill town." },
      { name: "Dharamshala and McLeod Ganj", note: "If the brief wants Kangra rather than the Manali road." },
      { name: "Kasol or Tirthan", note: "River valleys for a slower stay." },
      { name: "Spiti", note: "Only with enough days, season, and a different road plan." },
    ],
    requirements: [
      "A government photo ID for Indian travellers.",
      "Hill roads need daylight and a buffer for weather.",
      "Rohtang or Atal Tunnel plans depend on permits and season.",
    ],
    matchTerms: ["himachal", "manali", "shimla", "dalhousie"],
  },
  {
    slug: "ladakh",
    name: "Ladakh",
    kind: "region",
    region: "domestic",
    featured: false,
    tagline: "High desert, monastery mornings, and days that respect altitude.",
    intro:
      "Ladakh is beautiful and demanding. Acclimatisation is part of the itinerary, not a footnote. We plan Leh, Nubra, and Pangong around oxygen, road permits, and how the group feels on day two.",
    image: "/trips/leh-ladakh-ladakh.jpg",
    imageAlt: "A high Himalayan peak under a clear sky",
    bestTime: "June–September",
    bestTimeNote: "The main road season. Winter Ladakh is a different, colder journey with limited access.",
    days: "6–8 days",
    daysNote: "A week allows rest days and one or two high valleys. Our Ladakh journey currently runs 6 days.",
    budget: "₹40,000–90,000",
    budgetNote: "Indicative land cost per person. Our Ladakh journey currently starts around ₹40,000.",
    flights: "₹8,000–22,000",
    flightsNote: "Typical return airfare into Leh. Mountain flights are weather-sensitive.",
    places: [
      { name: "Leh", note: "The acclimatisation base, with monasteries nearby." },
      { name: "Nubra Valley", note: "Sand dunes, Diskit, and a night at altitude." },
      { name: "Pangong", note: "The lake, best with a night rather than a rushed day." },
      { name: "Thiksey and Hemis", note: "Monastery mornings close to Leh." },
      { name: "Sham Valley", note: "A gentler first outing while the body adjusts." },
      { name: "Tso Moriri", note: "Only with extra days and a careful altitude plan." },
    ],
    requirements: [
      "A government photo ID. Inner Line Permits are needed for some valleys.",
      "Rest on arrival. Do not plan a high pass on day one.",
      "Carry any prescribed altitude medicine after medical advice.",
      "Flights and roads can delay. Keep insurance and a buffer.",
    ],
    matchTerms: ["ladakh", "leh", "nubra", "pangong"],
  },
  {
    slug: "india",
    name: "India",
    kind: "country",
    region: "domestic",
    featured: false,
    tagline: "Kashmir to Kerala — Indian journeys planned with the same care.",
    intro:
      "Our India journeys are regional: Kashmir, Kerala, Goa, Himachal, Ladakh, and quieter cultural routes. Each has its own season. Tell us the vibe and the month, and we will recommend the region that fits.",
    image: "/countries/kashmir.jpg",
    imageAlt: "Dal Lake in Kashmir",
    credit: "Photograph via Wikimedia Commons",
    bestTime: "Depends on the region",
    bestTimeNote: "Hills, coasts, and deserts do not share one season. We match the month to the place.",
    days: "4–8 days",
    daysNote: "Most India journeys sit between four and eight days.",
    budget: "₹25,000–80,000",
    budgetNote: "Indicative land cost per person, depending on region and stay.",
    flights: "₹4,000–18,000",
    flightsNote: "Typical domestic return airfare from major Indian cities.",
    places: [
      { name: "Kashmir", note: "Lakes, meadows, and winter snow." },
      { name: "Kerala", note: "Backwaters and tea hills." },
      { name: "Goa", note: "Coast, chosen north or south." },
      { name: "Himachal", note: "Hill towns and road journeys." },
      { name: "Ladakh", note: "High desert, with rest days." },
      { name: "Sikkim and Darjeeling", note: "Tea, monasteries, and mountain views." },
    ],
    requirements: [
      "A government photo ID for Indian travellers.",
      "Some border regions need extra permits.",
      "Season and weather change hill and island plans.",
    ],
    matchTerms: [
      "kashmir",
      "kerala",
      "goa",
      "himachal",
      "manali",
      "ladakh",
      "puducherry",
      "punjab",
      "sikkim",
      "maharashtra",
      "uttar",
      "uttarakhand",
    ],
  },
];

const COUNTRY_BY_SLUG = new Map(COUNTRIES.map((country) => [country.slug, country]));

export function listCountries(): CountryGuide[] {
  return COUNTRIES;
}

export function getCountry(slug: string): CountryGuide | undefined {
  return COUNTRY_BY_SLUG.get(slug);
}

export function featuredCountries(limit?: number): CountryGuide[] {
  const featured = COUNTRIES.filter((country) => country.featured);
  return typeof limit === "number" ? featured.slice(0, limit) : featured;
}

export type CountryDirectory = {
  featured: CountryGuide[];
  furtherAfield: CountryGuide[];
  indiaHub: CountryGuide | undefined;
  indiaRegions: CountryGuide[];
};

export function countryDirectory(): CountryDirectory {
  return {
    featured: featuredCountries(),
    furtherAfield: COUNTRIES.filter(
      (country) => country.region === "international" && !country.featured,
    ),
    indiaHub: COUNTRIES.find((country) => country.slug === "india"),
    indiaRegions: COUNTRIES.filter(
      (country) => country.region === "domestic" && country.slug !== "india",
    ),
  };
}

export function searchCountries(query: string): CountryGuide[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return listCountries();

  return COUNTRIES.filter((country) => {
    if (country.name.toLowerCase().includes(needle)) return true;
    if (country.slug.includes(needle)) return true;
    if (country.tagline.toLowerCase().includes(needle)) return true;
    if (country.matchTerms.some((term) => term.includes(needle) || needle.includes(term))) {
      return true;
    }
    return country.places.some((place) => place.name.toLowerCase().includes(needle));
  });
}

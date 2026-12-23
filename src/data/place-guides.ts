/**
 * Place guide module.
 *
 * Callers ask for a country slug and receive the map plus places. Coordinates,
 * photographs, and copy stay inside this module.
 */

export type PlaceGuide = {
  name: string;
  slug: string;
  lat: number;
  lng: number;
  x: number;
  y: number;
  description: string;
  image: string;
  imageAlt: string;
  lifeImage: string | null;
};

export type CountryPlaceGuide = {
  map: string;
  places: PlaceGuide[];
};

export const PLACE_GUIDES: Record<string, CountryPlaceGuide> = {
  "france": {
    "map": "/maps/countries/france.svg",
    "places": [
      {
        "name": "Paris",
        "slug": "paris",
        "lat": 48.8566,
        "lng": 2.3522,
        "x": 51.2,
        "y": 27.1,
        "description": "Paris is best taken slowly: a cafe terrace in the morning, one museum done properly, and an evening walk along the Seine. Neighbourhoods such as Le Marais and Saint-Germain give the city its real texture.",
        "image": "/places/france/paris.jpg",
        "imageAlt": "Paris — Paris cafe terrace Eiffel Tower",
        "lifeImage": "/places/france/paris-life.jpg"
      },
      {
        "name": "Versailles",
        "slug": "versailles",
        "lat": 48.8049,
        "lng": 2.1204,
        "x": 49.82,
        "y": 27.55,
        "description": "Versailles is a half-day of palace rooms and long garden axes. It works when Paris is allowed to stay the base, so the day feels like a visit rather than a change of city.",
        "image": "/places/france/versailles.jpg",
        "imageAlt": "Versailles — Palace of Versailles gardens",
        "lifeImage": "/places/france/versailles-life.jpg"
      },
      {
        "name": "Loire Valley",
        "slug": "loire-valley",
        "lat": 47.413,
        "lng": 0.984,
        "x": 43.06,
        "y": 39.78,
        "description": "The Loire is châteaux, quiet roads, and village lunches. A private driver keeps the day civilised, with time for Chenonceau or Chambord without rushing the countryside.",
        "image": "/places/france/loire-valley.jpg",
        "imageAlt": "Loire Valley — Chateau de Chambord Loire",
        "lifeImage": "/places/france/loire-valley-life.jpg"
      },
      {
        "name": "Provence",
        "slug": "provence",
        "lat": 43.8367,
        "lng": 4.3601,
        "x": 63.15,
        "y": 71.21,
        "description": "Provence is markets, stone villages, and a slower southern rhythm. Aix, Avignon, or a Luberon base lets the days follow light, food, and short drives.",
        "image": "/places/france/provence.jpg",
        "imageAlt": "Provence — Provence lavender village market",
        "lifeImage": "/places/france/provence-life.jpg"
      },
      {
        "name": "Nice and the Riviera",
        "slug": "nice-and-the-riviera",
        "lat": 43.7102,
        "lng": 7.262,
        "x": 80.4,
        "y": 72.32,
        "description": "Nice gives sea light, an old town, and easy day trips to Èze or Villefranche. It suits travellers who want the Riviera without a packed resort schedule.",
        "image": "/places/france/nice-and-the-riviera.jpg",
        "imageAlt": "Nice and the Riviera — Nice Promenade des Anglais old town",
        "lifeImage": "/places/france/nice-and-the-riviera-life.jpg"
      },
      {
        "name": "Lyon",
        "slug": "lyon",
        "lat": 45.764,
        "lng": 4.8357,
        "x": 65.97,
        "y": 54.27,
        "description": "Lyon is for travellers who care about food more than monuments. Traboules, the Saône, and a long lunch make a natural pause between Paris and the south.",
        "image": "/places/france/lyon.jpg",
        "imageAlt": "Lyon — Lyon old town cafe bouchon",
        "lifeImage": "/places/france/lyon-life.jpg"
      }
    ]
  },
  "switzerland": {
    "map": "/maps/countries/switzerland.svg",
    "places": [
      {
        "name": "Lucerne",
        "slug": "lucerne",
        "lat": 47.0502,
        "lng": 8.3093,
        "x": 51.7,
        "y": 40.27,
        "description": "Lucerne is an easy first Swiss base: lake walks, a compact old town, and mountain day trips that do not start with a long transfer.",
        "image": "/places/switzerland/lucerne.jpg",
        "imageAlt": "Lucerne — Lucerne Chapel Bridge lake",
        "lifeImage": "/places/switzerland/lucerne-life.jpg"
      },
      {
        "name": "Interlaken and Jungfrau",
        "slug": "interlaken-and-jungfrau",
        "lat": 46.6863,
        "lng": 7.8632,
        "x": 43.89,
        "y": 54.58,
        "description": "Interlaken sits between two lakes, with mountain railways into the Jungfrau region. Clear mornings matter more than a packed timetable.",
        "image": "/places/switzerland/interlaken-and-jungfrau.jpg",
        "imageAlt": "Interlaken and Jungfrau — Jungfraujoch Swiss Alps railway",
        "lifeImage": "/places/switzerland/interlaken-and-jungfrau-life.jpg"
      },
      {
        "name": "Zermatt",
        "slug": "zermatt",
        "lat": 46.0207,
        "lng": 7.7491,
        "x": 41.9,
        "y": 80.76,
        "description": "Zermatt is a car-free village under the Matterhorn. It rewards a slower pace, a clear forecast, and evenings that stay in the village.",
        "image": "/places/switzerland/zermatt.jpg",
        "imageAlt": "Zermatt — Matterhorn Zermatt village",
        "lifeImage": "/places/switzerland/zermatt-life.jpg"
      },
      {
        "name": "Lake Geneva",
        "slug": "lake-geneva",
        "lat": 46.4312,
        "lng": 6.9107,
        "x": 27.23,
        "y": 64.61,
        "description": "Lausanne, Montreux, and vineyard towns along Lake Geneva give Switzerland a softer lakeside chapter after the high mountains.",
        "image": "/places/switzerland/lake-geneva.jpg",
        "imageAlt": "Lake Geneva — Montreux Lake Geneva vineyard",
        "lifeImage": "/places/switzerland/lake-geneva-life.jpg"
      },
      {
        "name": "Zurich",
        "slug": "zurich",
        "lat": 47.3769,
        "lng": 8.5417,
        "x": 55.76,
        "y": 27.43,
        "description": "Zurich is a calm arrival city with a walkable old town, lake light, and reliable Indian food when the group wants a familiar meal.",
        "image": "/places/switzerland/zurich.jpg",
        "imageAlt": "Zurich — Zurich old town Limmat cafe",
        "lifeImage": "/places/switzerland/zurich-life.jpg"
      },
      {
        "name": "Bernese Oberland",
        "slug": "bernese-oberland",
        "lat": 46.624,
        "lng": 7.908,
        "x": 44.68,
        "y": 57.03,
        "description": "The Bernese Oberland is villages, waterfalls, and scenic trains. Wengen, Grindelwald, or Mürren can hold a few nights without feeling like a transit stop.",
        "image": "/places/switzerland/bernese-oberland.jpg",
        "imageAlt": "Bernese Oberland — Lauterbrunnen valley waterfall Switzerland",
        "lifeImage": "/places/switzerland/bernese-oberland-life.jpg"
      }
    ]
  },
  "italy": {
    "map": "/maps/countries/italy.svg",
    "places": [
      {
        "name": "Rome",
        "slug": "rome",
        "lat": 41.9028,
        "lng": 12.4964,
        "x": 49.6,
        "y": 49.87,
        "description": "Rome is ancient streets, long lunches, and evenings in Trastevere. Two or three considered sights a day leave room for the city itself.",
        "image": "/places/italy/rome.jpg",
        "imageAlt": "Rome — Trevi Fountain Rome cafe",
        "lifeImage": "/places/italy/rome-life.jpg"
      },
      {
        "name": "Florence",
        "slug": "florence",
        "lat": 43.7696,
        "lng": 11.2558,
        "x": 41.39,
        "y": 36.13,
        "description": "Florence is Renaissance rooms, leather workshops, and day trips into Tuscany. It rewards walking and one unhurried museum rather than a checklist.",
        "image": "/places/italy/florence.jpg",
        "imageAlt": "Florence — Florence Duomo Ponte Vecchio",
        "lifeImage": "/places/italy/florence-life.jpg"
      },
      {
        "name": "Venice",
        "slug": "venice",
        "lat": 45.4408,
        "lng": 12.3155,
        "x": 48.4,
        "y": 23.83,
        "description": "Venice is best with an early start and one unhurried evening after the day visitors leave. A canal-side stay changes the whole feeling of the city.",
        "image": "/places/italy/venice.jpg",
        "imageAlt": "Venice — Venice canal gondola cafe",
        "lifeImage": "/places/italy/venice-life.jpg"
      },
      {
        "name": "Amalfi Coast",
        "slug": "amalfi-coast",
        "lat": 40.634,
        "lng": 14.6027,
        "x": 63.53,
        "y": 59.21,
        "description": "The Amalfi Coast is cliff towns, boats, and a slower coastal base. Positano or Amalfi works better than changing hotels every night.",
        "image": "/places/italy/amalfi-coast.jpg",
        "imageAlt": "Amalfi Coast — Positano Amalfi Coast cliff town",
        "lifeImage": "/places/italy/amalfi-coast-life.jpg"
      },
      {
        "name": "Lake Como",
        "slug": "lake-como",
        "lat": 45.984,
        "lng": 9.257,
        "x": 28.17,
        "y": 19.83,
        "description": "Lake Como is ferries, gardens, and quiet hotel days. It is a rest chapter after Rome or Florence, not a race between villages.",
        "image": "/places/italy/lake-como.jpg",
        "imageAlt": "Lake Como — Lake Como Bellagio ferry villa",
        "lifeImage": "/places/italy/lake-como-life.jpg"
      },
      {
        "name": "Apulia",
        "slug": "apulia",
        "lat": 40.7928,
        "lng": 17.1012,
        "x": 80.06,
        "y": 58.04,
        "description": "Apulia is white towns, olive country, and a less hurried south. Ostuni, Lecce, or the trulli of Alberobello suit travellers who want Italy without the northern crowds.",
        "image": "/places/italy/apulia.jpg",
        "imageAlt": "Apulia — Alberobello trulli Puglia",
        "lifeImage": "/places/italy/apulia-life.jpg"
      }
    ]
  },
  "spain": {
    "map": "/maps/countries/spain.svg",
    "places": [
      {
        "name": "Barcelona",
        "slug": "barcelona",
        "lat": 41.3874,
        "lng": 2.1686,
        "x": 80.45,
        "y": 33.5,
        "description": "Barcelona is Gaudí, the Gothic Quarter, and late evenings by the sea. Neighbourhood walks matter as much as the famous facades.",
        "image": "/places/spain/barcelona.jpg",
        "imageAlt": "Barcelona — Sagrada Familia Barcelona cafe",
        "lifeImage": "/places/spain/barcelona-life.jpg"
      },
      {
        "name": "Madrid",
        "slug": "madrid",
        "lat": 40.4168,
        "lng": -3.7038,
        "x": 42.55,
        "y": 44.27,
        "description": "Madrid is museums, markets, and neighbourhood tables. It is a city of evenings, with the Prado or Reina Sofía done properly rather than rushed.",
        "image": "/places/spain/madrid.jpg",
        "imageAlt": "Madrid — Madrid Plaza Mayor cafe terrace",
        "lifeImage": "/places/spain/madrid-life.jpg"
      },
      {
        "name": "Seville",
        "slug": "seville",
        "lat": 37.3891,
        "lng": -5.9845,
        "x": 27.83,
        "y": 77.86,
        "description": "Seville is orange trees, river light, and flamenco without the rush. The old town is best in the cooler hours, with a long lunch in between.",
        "image": "/places/spain/seville.jpg",
        "imageAlt": "Seville — Seville Plaza de Espana orange trees",
        "lifeImage": "/places/spain/seville-life.jpg"
      },
      {
        "name": "Granada",
        "slug": "granada",
        "lat": 37.1773,
        "lng": -3.5986,
        "x": 43.23,
        "y": 80.2,
        "description": "Granada is the Alhambra, best booked ahead and visited slowly. The Albaicín gives the city its evening views back toward the palace.",
        "image": "/places/spain/granada.jpg",
        "imageAlt": "Granada — Alhambra Granada palace",
        "lifeImage": "/places/spain/granada-life.jpg"
      },
      {
        "name": "Córdoba",
        "slug": "cordoba",
        "lat": 37.8882,
        "lng": -4.7794,
        "x": 35.61,
        "y": 72.32,
        "description": "Córdoba is the Mezquita and a quieter Andalusian day. It fits naturally between Seville and Granada.",
        "image": "/places/spain/cordoba.jpg",
        "imageAlt": "Córdoba — Mezquita Cordoba courtyard",
        "lifeImage": "/places/spain/cordoba-life.jpg"
      },
      {
        "name": "Mallorca",
        "slug": "mallorca",
        "lat": 39.5696,
        "lng": 2.6502,
        "x": 83.56,
        "y": 53.67,
        "description": "Mallorca is coves and old towns if the trip wants sea air. Palma can hold a few nights, with a coast day when the weather is kind.",
        "image": "/places/spain/mallorca.jpg",
        "imageAlt": "Mallorca — Palma de Mallorca cathedral harbour",
        "lifeImage": "/places/spain/mallorca-life.jpg"
      }
    ]
  },
  "turkey": {
    "map": "/maps/countries/turkey.svg",
    "places": [
      {
        "name": "Istanbul",
        "slug": "istanbul",
        "lat": 41.0082,
        "lng": 28.9784,
        "x": 24.33,
        "y": 25,
        "description": "Istanbul is mosques, bazaars, Bosphorus ferries, and neighbourhood dinners. Four days can stay in the city without feeling thin.",
        "image": "/places/turkey/istanbul.jpg",
        "imageAlt": "Istanbul — Hagia Sophia Istanbul Bosphorus ferry",
        "lifeImage": "/places/turkey/istanbul-life.jpg"
      },
      {
        "name": "Cappadocia",
        "slug": "cappadocia",
        "lat": 38.6431,
        "lng": 34.8289,
        "x": 48.3,
        "y": 53.9,
        "description": "Cappadocia is cave hotels, valleys, and early balloon mornings. A slower second day in the valleys matters as much as the sunrise flight.",
        "image": "/places/turkey/cappadocia.jpg",
        "imageAlt": "Cappadocia — Cappadocia hot air balloons cave hotel",
        "lifeImage": "/places/turkey/cappadocia-life.jpg"
      },
      {
        "name": "Pamukkale",
        "slug": "pamukkale",
        "lat": 37.9204,
        "lng": 29.1206,
        "x": 24.92,
        "y": 62.73,
        "description": "Pamukkale is white terraces and Hierapolis, often as a day from the coast. Early light is kinder than the midday heat.",
        "image": "/places/turkey/pamukkale.jpg",
        "imageAlt": "Pamukkale — Pamukkale white travertine terraces",
        "lifeImage": "/places/turkey/pamukkale-life.jpg"
      },
      {
        "name": "Ephesus",
        "slug": "ephesus",
        "lat": 37.939,
        "lng": 27.341,
        "x": 17.63,
        "y": 62.5,
        "description": "Ephesus is the ancient city, usually paired with Kuşadası or Selçuk. A morning visit leaves the afternoon for the coast.",
        "image": "/places/turkey/ephesus.jpg",
        "imageAlt": "Ephesus — Ephesus library ancient city Turkey",
        "lifeImage": "/places/turkey/ephesus-life.jpg"
      },
      {
        "name": "Kuşadası",
        "slug": "kusadas",
        "lat": 37.8579,
        "lng": 27.261,
        "x": 17.3,
        "y": 63.49,
        "description": "Kuşadası is a coastal pause after the inland route, with harbour evenings and easy access to Ephesus.",
        "image": "/places/turkey/kusadas.jpg",
        "imageAlt": "Kuşadası — Kusadasi harbour Turkey coast",
        "lifeImage": "/places/turkey/kusadas-life.jpg"
      },
      {
        "name": "Antalya",
        "slug": "antalya",
        "lat": 36.8969,
        "lng": 30.7133,
        "x": 31.44,
        "y": 75.24,
        "description": "Antalya is sea, an old harbour, and a warmer southern base if the journey wants a beach close after Istanbul and Cappadocia.",
        "image": "/places/turkey/antalya.jpg",
        "imageAlt": "Antalya — Antalya old harbour Kaleici",
        "lifeImage": "/places/turkey/antalya-life.jpg"
      }
    ]
  },
  "greece": {
    "map": "/maps/countries/greece.svg",
    "places": [
      {
        "name": "Athens",
        "slug": "athens",
        "lat": 37.9838,
        "lng": 23.7275,
        "x": 48.07,
        "y": 53.99,
        "description": "Athens gives the Acropolis, neighbourhoods, and a first or last city night. Plaka and Koukaki are easier bases than a hotel chosen only for a rooftop view.",
        "image": "/places/greece/athens.jpg",
        "imageAlt": "Athens — Acropolis Athens cafe Plaka",
        "lifeImage": "/places/greece/athens-life.jpg"
      },
      {
        "name": "Santorini",
        "slug": "santorini",
        "lat": 36.3932,
        "lng": 25.4615,
        "x": 63.91,
        "y": 71.86,
        "description": "Santorini is caldera light, best with a stay that is not only the sunset point. A quieter village keeps the island from feeling staged.",
        "image": "/places/greece/santorini.jpg",
        "imageAlt": "Santorini — Santorini Oia caldera blue dome",
        "lifeImage": "/places/greece/santorini-life.jpg"
      },
      {
        "name": "Crete",
        "slug": "crete",
        "lat": 35.3387,
        "lng": 25.1442,
        "x": 61.01,
        "y": 83.71,
        "description": "Crete has beaches, old towns, and enough space for a family week. Chania or a north-coast base keeps transfers manageable.",
        "image": "/places/greece/crete.jpg",
        "imageAlt": "Crete — Chania harbour Crete old town",
        "lifeImage": "/places/greece/crete-life.jpg"
      },
      {
        "name": "Mykonos",
        "slug": "mykonos",
        "lat": 37.4467,
        "lng": 25.3289,
        "x": 62.7,
        "y": 60.03,
        "description": "Mykonos is for a brief that wants energy, kept to a short stay so the rest of Greece can stay slower.",
        "image": "/places/greece/mykonos.jpg",
        "imageAlt": "Mykonos — Mykonos windmills white streets",
        "lifeImage": "/places/greece/mykonos-life.jpg"
      },
      {
        "name": "Naxos or Paros",
        "slug": "naxos-or-paros",
        "lat": 37.1036,
        "lng": 25.377,
        "x": 63.14,
        "y": 63.88,
        "description": "Naxos or Paros gives softer island days when Santorini feels too staged, with villages, beaches, and easier evenings.",
        "image": "/places/greece/naxos-or-paros.jpg",
        "imageAlt": "Naxos or Paros — Naxos island Greece village",
        "lifeImage": "/places/greece/naxos-or-paros-life.jpg"
      },
      {
        "name": "Delphi or Meteora",
        "slug": "delphi-or-meteora",
        "lat": 38.4824,
        "lng": 22.501,
        "x": 36.86,
        "y": 48.39,
        "description": "Delphi or Meteora are mainland days for travellers who want more than the islands — stone, monasteries, and a different Greek landscape.",
        "image": "/places/greece/delphi-or-meteora.jpg",
        "imageAlt": "Delphi or Meteora — Meteora monasteries Greece",
        "lifeImage": "/places/greece/delphi-or-meteora-life.jpg"
      }
    ]
  },
  "czechia": {
    "map": "/maps/countries/czechia.svg",
    "places": [
      {
        "name": "Prague Old Town",
        "slug": "prague-old-town",
        "lat": 50.0875,
        "lng": 14.4213,
        "x": 37.9,
        "y": 41.28,
        "description": "Prague Old Town is squares, the astronomical clock, and evening walks. It is walkable and kind to families who want history without long transfers.",
        "image": "/places/czechia/prague-old-town.jpg",
        "imageAlt": "Prague Old Town — Prague Old Town Square astronomical clock",
        "lifeImage": "/places/czechia/prague-old-town-life.jpg"
      },
      {
        "name": "Charles Bridge",
        "slug": "charles-bridge",
        "lat": 50.0865,
        "lng": 14.4114,
        "x": 37.79,
        "y": 41.31,
        "description": "Charles Bridge is best early, before the day crowds arrive, with the castle on the far bank.",
        "image": "/places/czechia/charles-bridge.jpg",
        "imageAlt": "Charles Bridge — Charles Bridge Prague Castle sunrise",
        "lifeImage": "/places/czechia/charles-bridge-life.jpg"
      },
      {
        "name": "Prague Castle",
        "slug": "prague-castle",
        "lat": 50.0909,
        "lng": 14.4005,
        "x": 37.66,
        "y": 41.18,
        "description": "Prague Castle is a half-day of courtyards and views over the city. It pairs well with a slower afternoon in Malá Strana.",
        "image": "/places/czechia/prague-castle.jpg",
        "imageAlt": "Prague Castle — Prague Castle courtyard view",
        "lifeImage": "/places/czechia/prague-castle-life.jpg"
      },
      {
        "name": "Český Krumlov",
        "slug": "cesky-krumlov",
        "lat": 48.8127,
        "lng": 14.3175,
        "x": 36.7,
        "y": 80.9,
        "description": "Český Krumlov is a day or overnight if you want a smaller Bohemian town, with a castle above the river bend.",
        "image": "/places/czechia/cesky-krumlov.jpg",
        "imageAlt": "Český Krumlov — Cesky Krumlov castle river",
        "lifeImage": "/places/czechia/cesky-krumlov-life.jpg"
      },
      {
        "name": "Karlovy Vary",
        "slug": "karlovy-vary",
        "lat": 50.2319,
        "lng": 12.871,
        "x": 19.87,
        "y": 36.79,
        "description": "Karlovy Vary is spa-town quiet, if the pace wants a pause of colonnades, parks, and slower meals.",
        "image": "/places/czechia/karlovy-vary.jpg",
        "imageAlt": "Karlovy Vary — Karlovy Vary colonnade spa town",
        "lifeImage": "/places/czechia/karlovy-vary-life.jpg"
      },
      {
        "name": "Kutná Hora",
        "slug": "kutna-hora",
        "lat": 49.9484,
        "lng": 15.2682,
        "x": 47.76,
        "y": 45.61,
        "description": "Kutná Hora is a short trip for travellers curious beyond Prague, with the cathedral and the bone church as the main stops.",
        "image": "/places/czechia/kutna-hora.jpg",
        "imageAlt": "Kutná Hora — Kutna Hora Sedlec Ossuary church",
        "lifeImage": "/places/czechia/kutna-hora-life.jpg"
      }
    ]
  },
  "japan": {
    "map": "/maps/countries/japan.svg",
    "places": [
      {
        "name": "Tokyo",
        "slug": "tokyo",
        "lat": 35.6762,
        "lng": 139.6503,
        "x": 67.33,
        "y": 47.16,
        "description": "Tokyo is neighbourhoods, food, and one or two considered sights a day. Shinjuku, Asakusa, and a quieter local street can share the same trip.",
        "image": "/places/japan/tokyo.jpg",
        "imageAlt": "Tokyo — Tokyo Shibuya street cafe",
        "lifeImage": "/places/japan/tokyo-life.jpg"
      },
      {
        "name": "Kyoto",
        "slug": "kyoto",
        "lat": 35.0116,
        "lng": 135.7681,
        "x": 53.58,
        "y": 49.55,
        "description": "Kyoto is temples, gardens, and early starts before the lanes fill. A ryokan or machiya stay changes the pace of the city.",
        "image": "/places/japan/kyoto.jpg",
        "imageAlt": "Kyoto — Kyoto Fushimi Inari torii temple",
        "lifeImage": "/places/japan/kyoto-life.jpg"
      },
      {
        "name": "Osaka",
        "slug": "osaka",
        "lat": 34.6937,
        "lng": 135.5023,
        "x": 52.64,
        "y": 50.7,
        "description": "Osaka is street food and an easy rail base, with evenings in Dotonbori and day trips that stay simple.",
        "image": "/places/japan/osaka.jpg",
        "imageAlt": "Osaka — Osaka Dotonbori street food",
        "lifeImage": "/places/japan/osaka-life.jpg"
      },
      {
        "name": "Hakone",
        "slug": "hakone",
        "lat": 35.2324,
        "lng": 139.1069,
        "x": 65.41,
        "y": 48.76,
        "description": "Hakone is onsen air and Fuji views when the weather allows. It is a rest chapter between Tokyo and Kyoto.",
        "image": "/places/japan/hakone.jpg",
        "imageAlt": "Hakone — Hakone Mount Fuji lake torii",
        "lifeImage": "/places/japan/hakone-life.jpg"
      },
      {
        "name": "Nara",
        "slug": "nara",
        "lat": 34.6851,
        "lng": 135.8048,
        "x": 53.71,
        "y": 50.73,
        "description": "Nara is a gentle day of deer parks and temple halls, usually from Kyoto or Osaka.",
        "image": "/places/japan/nara.jpg",
        "imageAlt": "Nara — Nara deer park Todaiji temple",
        "lifeImage": "/places/japan/nara-life.jpg"
      },
      {
        "name": "Hiroshima and Miyajima",
        "slug": "hiroshima-and-miyajima",
        "lat": 34.3853,
        "lng": 132.4553,
        "x": 41.85,
        "y": 51.81,
        "description": "Hiroshima and Miyajima give a quieter western stretch if the journey has room, with the floating torii and a slower island evening.",
        "image": "/places/japan/hiroshima-and-miyajima.jpg",
        "imageAlt": "Hiroshima and Miyajima — Miyajima torii Hiroshima Japan",
        "lifeImage": "/places/japan/hiroshima-and-miyajima-life.jpg"
      }
    ]
  },
  "indonesia": {
    "map": "/maps/countries/indonesia.svg",
    "places": [
      {
        "name": "Ubud",
        "slug": "ubud",
        "lat": -8.5069,
        "lng": 115.2625,
        "x": 45.15,
        "y": 77.32,
        "description": "Ubud is rice terraces, temples, and a quieter inland base. It suits honeymoons and families who want Bali without the beach-club pace.",
        "image": "/places/indonesia/ubud.jpg",
        "imageAlt": "Ubud — Ubud Bali rice terrace temple",
        "lifeImage": "/places/indonesia/ubud-life.jpg"
      },
      {
        "name": "Uluwatu",
        "slug": "uluwatu",
        "lat": -8.8291,
        "lng": 115.0849,
        "x": 44.85,
        "y": 78.79,
        "description": "Uluwatu is cliffs, sunset, and a more polished coast stay, with the temple and Kecak as the evening set piece.",
        "image": "/places/indonesia/uluwatu.jpg",
        "imageAlt": "Uluwatu — Uluwatu temple cliff Bali sunset",
        "lifeImage": "/places/indonesia/uluwatu-life.jpg"
      },
      {
        "name": "Seminyak or Canggu",
        "slug": "seminyak-or-canggu",
        "lat": -8.6913,
        "lng": 115.168,
        "x": 44.99,
        "y": 78.16,
        "description": "Seminyak or Canggu is cafés, beaches, and easier evenings. It works when the group wants walkable dinners after the day.",
        "image": "/places/indonesia/seminyak-or-canggu.jpg",
        "imageAlt": "Seminyak or Canggu — Canggu Bali cafe beach",
        "lifeImage": "/places/indonesia/seminyak-or-canggu-life.jpg"
      },
      {
        "name": "Nusa Penida",
        "slug": "nusa-penida",
        "lat": -8.7278,
        "lng": 115.5444,
        "x": 45.63,
        "y": 78.33,
        "description": "Nusa Penida is day-trip cliffs and coves, weather permitting. Boat times and sea conditions decide whether the day is worth it.",
        "image": "/places/indonesia/nusa-penida.jpg",
        "imageAlt": "Nusa Penida — Kelingking Beach Nusa Penida",
        "lifeImage": "/places/indonesia/nusa-penida-life.jpg"
      },
      {
        "name": "Nusa Lembongan",
        "slug": "nusa-lembongan",
        "lat": -8.681,
        "lng": 115.449,
        "x": 45.47,
        "y": 78.11,
        "description": "Nusa Lembongan is a slower island pause across the water, with fewer cars and easier beach days.",
        "image": "/places/indonesia/nusa-lembongan.jpg",
        "imageAlt": "Nusa Lembongan — Nusa Lembongan beach Bali",
        "lifeImage": "/places/indonesia/nusa-lembongan-life.jpg"
      },
      {
        "name": "Gili Islands",
        "slug": "gili-islands",
        "lat": -8.35,
        "lng": 116.04,
        "x": 46.48,
        "y": 76.61,
        "description": "The Gili Islands are for a brief that wants snorkelling and fewer cars, usually as a later chapter after Bali.",
        "image": "/places/indonesia/gili-islands.jpg",
        "imageAlt": "Gili Islands — Gili Islands Indonesia beach",
        "lifeImage": "/places/indonesia/gili-islands-life.jpg"
      }
    ]
  },
  "united-arab-emirates": {
    "map": "/maps/countries/united-arab-emirates.svg",
    "places": [
      {
        "name": "Downtown Dubai",
        "slug": "downtown-dubai",
        "lat": 25.1972,
        "lng": 55.2744,
        "x": 71.1,
        "y": 31.08,
        "description": "Downtown Dubai is the fountain, the mall, and an easy first base, with the skyline as the evening view.",
        "image": "/places/united-arab-emirates/downtown-dubai.jpg",
        "imageAlt": "Downtown Dubai — Burj Khalifa Dubai fountain",
        "lifeImage": "/places/united-arab-emirates/downtown-dubai-life.jpg"
      },
      {
        "name": "Old Dubai",
        "slug": "old-dubai",
        "lat": 25.2631,
        "lng": 55.2972,
        "x": 71.47,
        "y": 29.62,
        "description": "Old Dubai is creek abras, spice and gold souks, and a different scale of city from the towers.",
        "image": "/places/united-arab-emirates/old-dubai.jpg",
        "imageAlt": "Old Dubai — Dubai creek abra gold souk",
        "lifeImage": "/places/united-arab-emirates/old-dubai-life.jpg"
      },
      {
        "name": "Desert evening",
        "slug": "desert-evening",
        "lat": 24.95,
        "lng": 55.6,
        "x": 76.4,
        "y": 36.57,
        "description": "A desert evening is dunes, dinner, and a night away from the towers, planned around children and heat.",
        "image": "/places/united-arab-emirates/desert-evening.jpg",
        "imageAlt": "Desert evening — Dubai desert dunes sunset",
        "lifeImage": "/places/united-arab-emirates/desert-evening-life.jpg"
      },
      {
        "name": "Palm and Marina",
        "slug": "palm-and-marina",
        "lat": 25.1124,
        "lng": 55.139,
        "x": 68.89,
        "y": 32.96,
        "description": "The Palm and Marina give sea air and a more resort-like stay, with promenade evenings.",
        "image": "/places/united-arab-emirates/palm-and-marina.jpg",
        "imageAlt": "Palm and Marina — Dubai Marina Palm Jumeirah",
        "lifeImage": "/places/united-arab-emirates/palm-and-marina-life.jpg"
      },
      {
        "name": "Abu Dhabi",
        "slug": "abu-dhabi",
        "lat": 24.4539,
        "lng": 54.3773,
        "x": 56.5,
        "y": 47.58,
        "description": "Abu Dhabi is the Sheikh Zayed Grand Mosque and a calmer capital day, often as an overnight or a long day from Dubai.",
        "image": "/places/united-arab-emirates/abu-dhabi.jpg",
        "imageAlt": "Abu Dhabi — Sheikh Zayed Grand Mosque Abu Dhabi",
        "lifeImage": "/places/united-arab-emirates/abu-dhabi-life.jpg"
      },
      {
        "name": "Sharjah",
        "slug": "sharjah",
        "lat": 25.3463,
        "lng": 55.4209,
        "x": 73.48,
        "y": 27.77,
        "description": "Sharjah is museums and a quieter cultural half-day if the trip wants more than Dubai spectacle.",
        "image": "/places/united-arab-emirates/sharjah.jpg",
        "imageAlt": "Sharjah — Sharjah mosque museum UAE",
        "lifeImage": "/places/united-arab-emirates/sharjah-life.jpg"
      }
    ]
  },
  "singapore": {
    "map": "/maps/countries/singapore.svg",
    "places": [
      {
        "name": "Marina Bay",
        "slug": "marina-bay",
        "lat": 1.2834,
        "lng": 103.8607,
        "x": 58.3,
        "y": 76.31,
        "description": "Marina Bay is gardens, the bay, and an easy evening walk, with the skyline as the first orientation.",
        "image": "/places/singapore/marina-bay.jpg",
        "imageAlt": "Marina Bay — Marina Bay Sands Singapore skyline",
        "lifeImage": "/places/singapore/marina-bay-life.jpg"
      },
      {
        "name": "Gardens by the Bay",
        "slug": "gardens-by-the-bay",
        "lat": 1.2816,
        "lng": 103.8636,
        "x": 58.94,
        "y": 76.96,
        "description": "Gardens by the Bay is Cloud Forest and the Supertrees, best later in the day when the light drops.",
        "image": "/places/singapore/gardens-by-the-bay.jpg",
        "imageAlt": "Gardens by the Bay — Gardens by the Bay Supertree Singapore",
        "lifeImage": "/places/singapore/gardens-by-the-bay-life.jpg"
      },
      {
        "name": "Chinatown and hawker centres",
        "slug": "chinatown-and-hawker-centres",
        "lat": 1.2838,
        "lng": 103.843,
        "x": 54.37,
        "y": 76.16,
        "description": "Chinatown and the hawker centres are the city’s real table culture, and often the meal Indian families remember most.",
        "image": "/places/singapore/chinatown-and-hawker-centres.jpg",
        "imageAlt": "Chinatown and hawker centres — Singapore hawker centre food Chinatown",
        "lifeImage": "/places/singapore/chinatown-and-hawker-centres-life.jpg"
      },
      {
        "name": "Sentosa",
        "slug": "sentosa",
        "lat": 1.2494,
        "lng": 103.8303,
        "x": 51.55,
        "y": 88.59,
        "description": "Sentosa is for groups that want beaches and attractions, kept as one easy day rather than the whole trip.",
        "image": "/places/singapore/sentosa.jpg",
        "imageAlt": "Sentosa — Sentosa beach Singapore",
        "lifeImage": "/places/singapore/sentosa-life.jpg"
      },
      {
        "name": "Little India and Kampong Glam",
        "slug": "little-india-and-kampong-glam",
        "lat": 1.3066,
        "lng": 103.8518,
        "x": 56.32,
        "y": 67.93,
        "description": "Little India and Kampong Glam give colour, food, and shorter neighbourhood walks.",
        "image": "/places/singapore/little-india-and-kampong-glam.jpg",
        "imageAlt": "Little India and Kampong Glam — Little India Singapore street",
        "lifeImage": "/places/singapore/little-india-and-kampong-glam-life.jpg"
      },
      {
        "name": "Night Safari or the Zoo",
        "slug": "night-safari-or-the-zoo",
        "lat": 1.4043,
        "lng": 103.793,
        "x": 43.28,
        "y": 32.63,
        "description": "The Night Safari or Zoo is a family favourite when the trip allows a slower day away from the bay.",
        "image": "/places/singapore/night-safari-or-the-zoo.jpg",
        "imageAlt": "Night Safari or the Zoo — Singapore Zoo Night Safari",
        "lifeImage": "/places/singapore/night-safari-or-the-zoo-life.jpg"
      }
    ]
  },
  "georgia": {
    "map": "/maps/countries/georgia.svg",
    "places": [
      {
        "name": "Tbilisi",
        "slug": "tbilisi",
        "lat": 41.7151,
        "lng": 44.8271,
        "x": 67.6,
        "y": 68.52,
        "description": "Tbilisi is old town balconies, sulphur baths, and long dinners. It is warm, walkable, and a natural first base.",
        "image": "/places/georgia/tbilisi.jpg",
        "imageAlt": "Tbilisi — Tbilisi old town Narikala balcony",
        "lifeImage": "/places/georgia/tbilisi-life.jpg"
      },
      {
        "name": "Mtskheta",
        "slug": "mtskheta",
        "lat": 41.8451,
        "lng": 44.7188,
        "x": 66.33,
        "y": 64.54,
        "description": "Mtskheta is an easy half-day of churches and river views, close enough to Tbilisi for a gentle outing.",
        "image": "/places/georgia/mtskheta.jpg",
        "imageAlt": "Mtskheta — Mtskheta Jvari monastery Georgia",
        "lifeImage": "/places/georgia/mtskheta-life.jpg"
      },
      {
        "name": "Kakheti",
        "slug": "kakheti",
        "lat": 41.919,
        "lng": 45.473,
        "x": 75.17,
        "y": 62.27,
        "description": "Kakheti is wine estates, Sighnaghi, and a slower countryside night, with long lunches as the point of the day.",
        "image": "/places/georgia/kakheti.jpg",
        "imageAlt": "Kakheti — Sighnaghi Kakheti wine Georgia",
        "lifeImage": "/places/georgia/kakheti-life.jpg"
      },
      {
        "name": "Kazbegi",
        "slug": "kazbegi",
        "lat": 42.657,
        "lng": 44.643,
        "x": 65.44,
        "y": 39.68,
        "description": "Kazbegi is the mountain road and Gergeti Trinity Church. Daylight and a driver who knows the season matter.",
        "image": "/places/georgia/kazbegi.jpg",
        "imageAlt": "Kazbegi — Gergeti Trinity Church Kazbegi",
        "lifeImage": "/places/georgia/kazbegi-life.jpg"
      },
      {
        "name": "Gudauri",
        "slug": "gudauri",
        "lat": 42.478,
        "lng": 44.478,
        "x": 63.51,
        "y": 45.16,
        "description": "Gudauri is high Caucasus air, and snow in winter, usually as a stop on the Kazbegi road.",
        "image": "/places/georgia/gudauri.jpg",
        "imageAlt": "Gudauri — Gudauri Caucasus mountains Georgia",
        "lifeImage": "/places/georgia/gudauri-life.jpg"
      },
      {
        "name": "Uplistsikhe",
        "slug": "uplistsikhe",
        "lat": 41.967,
        "lng": 44.207,
        "x": 60.33,
        "y": 60.8,
        "description": "Uplistsikhe is rock-hewn streets on the way west, if the route allows a heritage pause.",
        "image": "/places/georgia/uplistsikhe.jpg",
        "imageAlt": "Uplistsikhe — Uplistsikhe cave town Georgia",
        "lifeImage": "/places/georgia/uplistsikhe-life.jpg"
      }
    ]
  },
  "austria": {
    "map": "/maps/countries/austria.svg",
    "places": [
      {
        "name": "Innere Stadt",
        "slug": "innere-stadt",
        "lat": 48.2082,
        "lng": 16.3738,
        "x": 81.26,
        "y": 35.07,
        "description": "Vienna’s historic centre is best on foot: imperial streets, coffee houses, and an evening that does not need a plan.",
        "image": "/places/austria/innere-stadt.jpg",
        "imageAlt": "Innere Stadt — Vienna Innere Stadt cafe",
        "lifeImage": "/places/austria/innere-stadt-life.jpg"
      },
      {
        "name": "Schönbrunn",
        "slug": "schonbrunn",
        "lat": 48.1845,
        "lng": 16.3122,
        "x": 80.63,
        "y": 35.76,
        "description": "Schönbrunn is palace rooms and gardens, usually a half-day with time left for the city.",
        "image": "/places/austria/schonbrunn.jpg",
        "imageAlt": "Schönbrunn — Schonbrunn Palace Vienna gardens",
        "lifeImage": "/places/austria/schonbrunn-life.jpg"
      },
      {
        "name": "Hofburg",
        "slug": "hofburg",
        "lat": 48.2065,
        "lng": 16.3656,
        "x": 81.18,
        "y": 35.12,
        "description": "The Hofburg is imperial rooms and the Spanish Riding School if dates align.",
        "image": "/places/austria/hofburg.jpg",
        "imageAlt": "Hofburg — Hofburg Palace Vienna",
        "lifeImage": "/places/austria/hofburg-life.jpg"
      },
      {
        "name": "Belvedere",
        "slug": "belvedere",
        "lat": 48.1915,
        "lng": 16.3808,
        "x": 81.34,
        "y": 35.56,
        "description": "Belvedere is art and gardens, a quieter afternoon after the centre.",
        "image": "/places/austria/belvedere.jpg",
        "imageAlt": "Belvedere — Belvedere Palace Vienna Klimt",
        "lifeImage": "/places/austria/belvedere-life.jpg"
      },
      {
        "name": "Naschmarkt",
        "slug": "naschmarkt",
        "lat": 48.198,
        "lng": 16.364,
        "x": 81.16,
        "y": 35.37,
        "description": "Naschmarkt is a food walk rather than a formal lunch plan, useful when the group wants an easy midday.",
        "image": "/places/austria/naschmarkt.jpg",
        "imageAlt": "Naschmarkt — Naschmarkt Vienna food market",
        "lifeImage": "/places/austria/naschmarkt-life.jpg"
      },
      {
        "name": "Wachau Valley",
        "slug": "wachau-valley",
        "lat": 48.366,
        "lng": 15.45,
        "x": 71.76,
        "y": 30.42,
        "description": "The Wachau is a day of river towns if the trip has room beyond Vienna.",
        "image": "/places/austria/wachau-valley.jpg",
        "imageAlt": "Wachau Valley — Wachau Valley Danube Austria",
        "lifeImage": "/places/austria/wachau-valley-life.jpg"
      }
    ]
  },
  "hungary": {
    "map": "/maps/countries/hungary.svg",
    "places": [
      {
        "name": "Parliament and the Danube",
        "slug": "parliament-and-the-danube",
        "lat": 47.507,
        "lng": 19.045,
        "x": 44.91,
        "y": 40.34,
        "description": "Parliament and the Danube are best at dusk, from the river or the Buda side.",
        "image": "/places/hungary/parliament-and-the-danube.jpg",
        "imageAlt": "Parliament and the Danube — Budapest Parliament Danube night",
        "lifeImage": "/places/hungary/parliament-and-the-danube-life.jpg"
      },
      {
        "name": "Buda Castle",
        "slug": "buda-castle",
        "lat": 47.496,
        "lng": 19.0396,
        "x": 44.85,
        "y": 40.64,
        "description": "Buda Castle is views, courtyards, and a slower morning above the river.",
        "image": "/places/hungary/buda-castle.jpg",
        "imageAlt": "Buda Castle — Buda Castle Budapest view",
        "lifeImage": "/places/hungary/buda-castle-life.jpg"
      },
      {
        "name": "Széchenyi or Gellért Baths",
        "slug": "szechenyi-or-gellert-baths",
        "lat": 47.5186,
        "lng": 19.082,
        "x": 45.34,
        "y": 40.02,
        "description": "A thermal afternoon at Széchenyi or Gellért is planned around the group, and works in almost any season.",
        "image": "/places/hungary/szechenyi-or-gellert-baths.jpg",
        "imageAlt": "Széchenyi or Gellért Baths — Szechenyi thermal bath Budapest",
        "lifeImage": "/places/hungary/szechenyi-or-gellert-baths-life.jpg"
      },
      {
        "name": "Jewish Quarter",
        "slug": "jewish-quarter",
        "lat": 47.4979,
        "lng": 19.063,
        "x": 45.12,
        "y": 40.58,
        "description": "The Jewish Quarter is ruin bars and evening walks, if that suits the trip.",
        "image": "/places/hungary/jewish-quarter.jpg",
        "imageAlt": "Jewish Quarter — Budapest ruin bar Jewish Quarter",
        "lifeImage": "/places/hungary/jewish-quarter-life.jpg"
      },
      {
        "name": "Fisherman’s Bastion",
        "slug": "fisherman-s-bastion",
        "lat": 47.502,
        "lng": 19.0348,
        "x": 44.8,
        "y": 40.47,
        "description": "Fisherman’s Bastion is a short viewpoint, early if you can, with the Parliament across the water.",
        "image": "/places/hungary/fisherman-s-bastion.jpg",
        "imageAlt": "Fisherman’s Bastion — Fishermans Bastion Budapest",
        "lifeImage": "/places/hungary/fisherman-s-bastion-life.jpg"
      },
      {
        "name": "Szentendre",
        "slug": "szentendre",
        "lat": 47.669,
        "lng": 19.076,
        "x": 45.27,
        "y": 35.91,
        "description": "Szentendre is a Danube town day if you want to leave Budapest for a few hours.",
        "image": "/places/hungary/szentendre.jpg",
        "imageAlt": "Szentendre — Szentendre Hungary Danube town",
        "lifeImage": "/places/hungary/szentendre-life.jpg"
      }
    ]
  },
  "united-kingdom": {
    "map": "/maps/countries/united-kingdom.svg",
    "places": [
      {
        "name": "London",
        "slug": "london",
        "lat": 51.5074,
        "lng": -0.1278,
        "x": 74.36,
        "y": 77.74,
        "description": "London is neighbourhoods over a packed monument list. A week can stay in the city and still feel unhurried.",
        "image": "/places/united-kingdom/london.jpg",
        "imageAlt": "London — London cafe Covent Garden street",
        "lifeImage": "/places/united-kingdom/london-life.jpg"
      },
      {
        "name": "Westminster and the South Bank",
        "slug": "westminster-and-the-south-bank",
        "lat": 51.5007,
        "lng": -0.1246,
        "x": 74.38,
        "y": 77.78,
        "description": "Westminster and the South Bank make a first orientation day, with the river as the thread.",
        "image": "/places/united-kingdom/westminster-and-the-south-bank.jpg",
        "imageAlt": "Westminster and the South Bank — Big Ben Westminster London",
        "lifeImage": "/places/united-kingdom/westminster-and-the-south-bank-life.jpg"
      },
      {
        "name": "Bath",
        "slug": "bath",
        "lat": 51.3811,
        "lng": -2.359,
        "x": 56.66,
        "y": 78.63,
        "description": "Bath is stone streets and a calmer English day, often as an overnight from London.",
        "image": "/places/united-kingdom/bath.jpg",
        "imageAlt": "Bath — Bath Roman baths England",
        "lifeImage": "/places/united-kingdom/bath-life.jpg"
      },
      {
        "name": "Cotswolds",
        "slug": "cotswolds",
        "lat": 51.833,
        "lng": -1.843,
        "x": 60.76,
        "y": 75.43,
        "description": "The Cotswolds are villages, best with a driver, and a slower countryside chapter.",
        "image": "/places/united-kingdom/cotswolds.jpg",
        "imageAlt": "Cotswolds — Cotswolds village England",
        "lifeImage": "/places/united-kingdom/cotswolds-life.jpg"
      },
      {
        "name": "Edinburgh",
        "slug": "edinburgh",
        "lat": 55.9533,
        "lng": -3.1883,
        "x": 50.09,
        "y": 46.27,
        "description": "Edinburgh is for a journey that wants Scotland: the castle, the Royal Mile, and a different British rhythm.",
        "image": "/places/united-kingdom/edinburgh.jpg",
        "imageAlt": "Edinburgh — Edinburgh castle Royal Mile",
        "lifeImage": "/places/united-kingdom/edinburgh-life.jpg"
      },
      {
        "name": "Lake District",
        "slug": "lake-district",
        "lat": 54.4609,
        "lng": -3.0886,
        "x": 50.88,
        "y": 56.83,
        "description": "The Lake District is a slower nature stretch, best with enough days to stay rather than pass through.",
        "image": "/places/united-kingdom/lake-district.jpg",
        "imageAlt": "Lake District — Lake District England lake mountains",
        "lifeImage": "/places/united-kingdom/lake-district-life.jpg"
      }
    ]
  },
  "malaysia": {
    "map": "/maps/countries/malaysia.svg",
    "places": [
      {
        "name": "Kuala Lumpur",
        "slug": "kuala-lumpur",
        "lat": 3.139,
        "lng": 101.6869,
        "x": 18.93,
        "y": 61.41,
        "description": "Kuala Lumpur is towers, Batu Caves, and neighbourhood food, often the first or last Malaysian base.",
        "image": "/places/malaysia/kuala-lumpur.jpg",
        "imageAlt": "Kuala Lumpur — Petronas Towers Kuala Lumpur cafe",
        "lifeImage": "/places/malaysia/kuala-lumpur-life.jpg"
      },
      {
        "name": "Cameron Highlands",
        "slug": "cameron-highlands",
        "lat": 4.4721,
        "lng": 101.3801,
        "x": 17.71,
        "y": 45.69,
        "description": "Cameron Highlands is tea country and cooler air, a rest after the capital.",
        "image": "/places/malaysia/cameron-highlands.jpg",
        "imageAlt": "Cameron Highlands — Cameron Highlands tea plantation Malaysia",
        "lifeImage": "/places/malaysia/cameron-highlands-life.jpg"
      },
      {
        "name": "Langkawi",
        "slug": "langkawi",
        "lat": 6.35,
        "lng": 99.8,
        "x": 11.39,
        "y": 23.55,
        "description": "Langkawi is island days and a slower close, with beaches and easy resort time.",
        "image": "/places/malaysia/langkawi.jpg",
        "imageAlt": "Langkawi — Langkawi beach Malaysia island",
        "lifeImage": "/places/malaysia/langkawi-life.jpg"
      },
      {
        "name": "Penang",
        "slug": "penang",
        "lat": 5.4141,
        "lng": 100.3288,
        "x": 13.5,
        "y": 34.59,
        "description": "Penang is George Town streets and hawker food, one of the easiest Malaysian chapters for Indian travellers.",
        "image": "/places/malaysia/penang.jpg",
        "imageAlt": "Penang — George Town Penang street art food",
        "lifeImage": "/places/malaysia/penang-life.jpg"
      },
      {
        "name": "Malacca",
        "slug": "malacca",
        "lat": 2.1896,
        "lng": 102.2501,
        "x": 21.19,
        "y": 72.6,
        "description": "Malacca is a heritage day if the route allows, with river walks and old streets.",
        "image": "/places/malaysia/malacca.jpg",
        "imageAlt": "Malacca — Malacca river heritage Malaysia",
        "lifeImage": "/places/malaysia/malacca-life.jpg"
      },
      {
        "name": "Putrajaya",
        "slug": "putrajaya",
        "lat": 2.9264,
        "lng": 101.6964,
        "x": 18.97,
        "y": 63.92,
        "description": "Putrajaya is a short architectural pause outside the capital.",
        "image": "/places/malaysia/putrajaya.jpg",
        "imageAlt": "Putrajaya — Putrajaya mosque Malaysia",
        "lifeImage": "/places/malaysia/putrajaya-life.jpg"
      }
    ]
  },
  "vietnam": {
    "map": "/maps/countries/vietnam.svg",
    "places": [
      {
        "name": "Ho Chi Minh City",
        "slug": "ho-chi-minh-city",
        "lat": 10.8231,
        "lng": 106.6297,
        "x": 59.04,
        "y": 76.65,
        "description": "Ho Chi Minh City is markets, coffee, and a lively first base.",
        "image": "/places/vietnam/ho-chi-minh-city.jpg",
        "imageAlt": "Ho Chi Minh City — Ho Chi Minh City cafe market Vietnam",
        "lifeImage": "/places/vietnam/ho-chi-minh-city-life.jpg"
      },
      {
        "name": "Mekong Delta",
        "slug": "mekong-delta",
        "lat": 10.0452,
        "lng": 105.7469,
        "x": 49.58,
        "y": 80.68,
        "description": "The Mekong Delta is a day of river life outside the city.",
        "image": "/places/vietnam/mekong-delta.jpg",
        "imageAlt": "Mekong Delta — Mekong Delta Vietnam boat market",
        "lifeImage": "/places/vietnam/mekong-delta-life.jpg"
      },
      {
        "name": "Hanoi",
        "slug": "hanoi",
        "lat": 21.0278,
        "lng": 105.8342,
        "x": 50.51,
        "y": 23.76,
        "description": "Hanoi is Old Quarter lanes and a different northern rhythm, with egg coffee and lake walks.",
        "image": "/places/vietnam/hanoi.jpg",
        "imageAlt": "Hanoi — Hanoi Old Quarter cafe Vietnam",
        "lifeImage": "/places/vietnam/hanoi-life.jpg"
      },
      {
        "name": "Ha Long Bay",
        "slug": "ha-long-bay",
        "lat": 20.9101,
        "lng": 107.1839,
        "x": 64.98,
        "y": 24.37,
        "description": "Ha Long Bay is for a trip with room for an overnight boat among the limestone islands.",
        "image": "/places/vietnam/ha-long-bay.jpg",
        "imageAlt": "Ha Long Bay — Ha Long Bay Vietnam junk boat",
        "lifeImage": "/places/vietnam/ha-long-bay-life.jpg"
      },
      {
        "name": "Hoi An",
        "slug": "hoi-an",
        "lat": 15.8801,
        "lng": 108.338,
        "x": 77.36,
        "y": 50.44,
        "description": "Hoi An is lantern evenings and a slower central stay, with tailor streets and river light.",
        "image": "/places/vietnam/hoi-an.jpg",
        "imageAlt": "Hoi An — Hoi An lanterns Vietnam old town",
        "lifeImage": "/places/vietnam/hoi-an-life.jpg"
      },
      {
        "name": "Hue",
        "slug": "hue",
        "lat": 16.4637,
        "lng": 107.5909,
        "x": 69.35,
        "y": 47.41,
        "description": "Hue is imperial history between Hoi An and the north.",
        "image": "/places/vietnam/hue.jpg",
        "imageAlt": "Hue — Hue Imperial City Vietnam",
        "lifeImage": "/places/vietnam/hue-life.jpg"
      }
    ]
  },
  "nepal": {
    "map": "/maps/countries/nepal.svg",
    "places": [
      {
        "name": "Kathmandu",
        "slug": "kathmandu",
        "lat": 27.7172,
        "lng": 85.324,
        "x": 61.78,
        "y": 62.48,
        "description": "Kathmandu is Durbar squares, Boudhanath, and Pashupatinath, best with a calm first day after arrival.",
        "image": "/places/nepal/kathmandu.jpg",
        "imageAlt": "Kathmandu — Boudhanath stupa Kathmandu",
        "lifeImage": "/places/nepal/kathmandu-life.jpg"
      },
      {
        "name": "Bhaktapur",
        "slug": "bhaktapur",
        "lat": 27.671,
        "lng": 85.4298,
        "x": 62.8,
        "y": 63.35,
        "description": "Bhaktapur is a quieter heritage day outside the capital.",
        "image": "/places/nepal/bhaktapur.jpg",
        "imageAlt": "Bhaktapur — Bhaktapur Durbar Square Nepal",
        "lifeImage": "/places/nepal/bhaktapur-life.jpg"
      },
      {
        "name": "Pokhara",
        "slug": "pokhara",
        "lat": 28.2096,
        "lng": 83.9856,
        "x": 48.83,
        "y": 53.12,
        "description": "Pokhara is lakeside evenings and mountain views when the sky clears.",
        "image": "/places/nepal/pokhara.jpg",
        "imageAlt": "Pokhara — Pokhara lake Phewa Nepal",
        "lifeImage": "/places/nepal/pokhara-life.jpg"
      },
      {
        "name": "Sarangkot",
        "slug": "sarangkot",
        "lat": 28.243,
        "lng": 83.948,
        "x": 48.47,
        "y": 52.49,
        "description": "Sarangkot is an early viewpoint above Pokhara.",
        "image": "/places/nepal/sarangkot.jpg",
        "imageAlt": "Sarangkot — Sarangkot sunrise Pokhara",
        "lifeImage": "/places/nepal/sarangkot-life.jpg"
      },
      {
        "name": "Nagarkot",
        "slug": "nagarkot",
        "lat": 27.717,
        "lng": 85.52,
        "x": 63.67,
        "y": 62.48,
        "description": "Nagarkot is a ridge stay if you want sunrise closer to Kathmandu.",
        "image": "/places/nepal/nagarkot.jpg",
        "imageAlt": "Nagarkot — Nagarkot sunrise Himalaya Nepal",
        "lifeImage": "/places/nepal/nagarkot-life.jpg"
      },
      {
        "name": "Chitwan",
        "slug": "chitwan",
        "lat": 27.5291,
        "lng": 84.3542,
        "x": 52.4,
        "y": 66.05,
        "description": "Chitwan is for a journey that wants jungle rather than only mountains.",
        "image": "/places/nepal/chitwan.jpg",
        "imageAlt": "Chitwan — Chitwan Nepal jungle safari",
        "lifeImage": "/places/nepal/chitwan-life.jpg"
      }
    ]
  },
  "egypt": {
    "map": "/maps/countries/egypt.svg",
    "places": [
      {
        "name": "Giza",
        "slug": "giza",
        "lat": 29.9792,
        "lng": 31.1342,
        "x": 52.24,
        "y": 25.02,
        "description": "Giza is the pyramids and the Sphinx, best early before the heat and coaches.",
        "image": "/places/egypt/giza.jpg",
        "imageAlt": "Giza — Pyramids of Giza Sphinx Egypt",
        "lifeImage": "/places/egypt/giza-life.jpg"
      },
      {
        "name": "Cairo",
        "slug": "cairo",
        "lat": 30.0444,
        "lng": 31.2357,
        "x": 52.89,
        "y": 24.5,
        "description": "Cairo is the museum, old city walks, and a first orientation to Egypt.",
        "image": "/places/egypt/cairo.jpg",
        "imageAlt": "Cairo — Cairo Khan el Khalili Egypt",
        "lifeImage": "/places/egypt/cairo-life.jpg"
      },
      {
        "name": "Luxor",
        "slug": "luxor",
        "lat": 25.6872,
        "lng": 32.6396,
        "x": 61.94,
        "y": 59.01,
        "description": "Luxor is Karnak, the Valley of the Kings, and Nile evenings.",
        "image": "/places/egypt/luxor.jpg",
        "imageAlt": "Luxor — Karnak temple Luxor Egypt",
        "lifeImage": "/places/egypt/luxor-life.jpg"
      },
      {
        "name": "Aswan",
        "slug": "aswan",
        "lat": 24.0889,
        "lng": 32.8998,
        "x": 63.62,
        "y": 71.67,
        "description": "Aswan is a quieter Nile town and Philae, often after Luxor.",
        "image": "/places/egypt/aswan.jpg",
        "imageAlt": "Aswan — Aswan Nile felucca Egypt",
        "lifeImage": "/places/egypt/aswan-life.jpg"
      },
      {
        "name": "Abu Simbel",
        "slug": "abu-simbel",
        "lat": 22.3372,
        "lng": 31.6258,
        "x": 55.41,
        "y": 85.54,
        "description": "Abu Simbel is a long day or short flight if the route allows.",
        "image": "/places/egypt/abu-simbel.jpg",
        "imageAlt": "Abu Simbel — Abu Simbel temple Egypt",
        "lifeImage": "/places/egypt/abu-simbel-life.jpg"
      },
      {
        "name": "Hurghada or Sharm",
        "slug": "hurghada-or-sharm",
        "lat": 27.2579,
        "lng": 33.8116,
        "x": 69.5,
        "y": 46.57,
        "description": "Hurghada or Sharm is a sea close if the trip wants rest after the monuments.",
        "image": "/places/egypt/hurghada-or-sharm.jpg",
        "imageAlt": "Hurghada or Sharm — Hurghada Red Sea Egypt beach",
        "lifeImage": "/places/egypt/hurghada-or-sharm-life.jpg"
      }
    ]
  },
  "south-africa": {
    "map": "/maps/countries/south-africa.svg",
    "places": [
      {
        "name": "Cape Town",
        "slug": "cape-town",
        "lat": -33.9249,
        "lng": 18.4241,
        "x": 18.01,
        "y": 48.06,
        "description": "Cape Town is Table Mountain, the waterfront, and neighbourhood days.",
        "image": "/places/south-africa/cape-town.jpg",
        "imageAlt": "Cape Town — Table Mountain Cape Town cafe",
        "lifeImage": "/places/south-africa/cape-town-life.jpg"
      },
      {
        "name": "Cape Peninsula",
        "slug": "cape-peninsula",
        "lat": -34.357,
        "lng": 18.497,
        "x": 18.27,
        "y": 49.39,
        "description": "The Cape Peninsula is Chapman’s Peak, Cape Point, and penguins at Boulders.",
        "image": "/places/south-africa/cape-peninsula.jpg",
        "imageAlt": "Cape Peninsula — Cape Point South Africa coast",
        "lifeImage": "/places/south-africa/cape-peninsula-life.jpg"
      },
      {
        "name": "Winelands",
        "slug": "winelands",
        "lat": -33.9321,
        "lng": 18.8602,
        "x": 19.6,
        "y": 48.08,
        "description": "Stellenbosch or Franschhoek is a slower Winelands day.",
        "image": "/places/south-africa/winelands.jpg",
        "imageAlt": "Winelands — Stellenbosch vineyard South Africa",
        "lifeImage": "/places/south-africa/winelands-life.jpg"
      },
      {
        "name": "Garden Route",
        "slug": "garden-route",
        "lat": -34.036,
        "lng": 23.047,
        "x": 34.92,
        "y": 48.4,
        "description": "The Garden Route is coastal towns if the trip has more than a week.",
        "image": "/places/south-africa/garden-route.jpg",
        "imageAlt": "Garden Route — Garden Route South Africa coast",
        "lifeImage": "/places/south-africa/garden-route-life.jpg"
      },
      {
        "name": "Kruger or a private reserve",
        "slug": "kruger-or-a-private-reserve",
        "lat": -24,
        "lng": 31.5,
        "x": 65.85,
        "y": 17.46,
        "description": "Kruger or a private reserve is safari days, planned around lodge style.",
        "image": "/places/south-africa/kruger-or-a-private-reserve.jpg",
        "imageAlt": "Kruger or a private reserve — Kruger safari South Africa lion",
        "lifeImage": "/places/south-africa/kruger-or-a-private-reserve-life.jpg"
      },
      {
        "name": "Johannesburg",
        "slug": "johannesburg",
        "lat": -26.2041,
        "lng": 28.0473,
        "x": 53.22,
        "y": 24.26,
        "description": "Johannesburg is usually an arrival or safari gateway rather than the heart of the trip.",
        "image": "/places/south-africa/johannesburg.jpg",
        "imageAlt": "Johannesburg — Johannesburg skyline South Africa",
        "lifeImage": "/places/south-africa/johannesburg-life.jpg"
      }
    ]
  },
  "canada": {
    "map": "/maps/countries/canada.svg",
    "places": [
      {
        "name": "Banff",
        "slug": "banff",
        "lat": 51.1784,
        "lng": -115.5708,
        "x": 33.36,
        "y": 70.71,
        "description": "Banff is the usual Rockies base, with mountain light and an easy town centre.",
        "image": "/places/canada/banff.jpg",
        "imageAlt": "Banff — Banff town Rocky Mountains Canada",
        "lifeImage": "/places/canada/banff-life.jpg"
      },
      {
        "name": "Lake Louise and Moraine Lake",
        "slug": "lake-louise-and-moraine-lake",
        "lat": 51.4254,
        "lng": -116.1773,
        "x": 32.82,
        "y": 70.25,
        "description": "Lake Louise and Moraine Lake need early starts and seasonal access rules.",
        "image": "/places/canada/lake-louise-and-moraine-lake.jpg",
        "imageAlt": "Lake Louise and Moraine Lake — Moraine Lake Banff Canada",
        "lifeImage": "/places/canada/lake-louise-and-moraine-lake-life.jpg"
      },
      {
        "name": "Icefields Parkway",
        "slug": "icefields-parkway",
        "lat": 52.2,
        "lng": -117.2,
        "x": 31.91,
        "y": 68.82,
        "description": "The Icefields Parkway is a full scenic driving day between Banff and Jasper.",
        "image": "/places/canada/icefields-parkway.jpg",
        "imageAlt": "Icefields Parkway — Icefields Parkway Canada glacier",
        "lifeImage": "/places/canada/icefields-parkway-life.jpg"
      },
      {
        "name": "Jasper",
        "slug": "jasper",
        "lat": 52.8737,
        "lng": -118.0814,
        "x": 31.13,
        "y": 67.58,
        "description": "Jasper is a quieter northern Rockies town.",
        "image": "/places/canada/jasper.jpg",
        "imageAlt": "Jasper — Jasper Alberta Canada mountains",
        "lifeImage": "/places/canada/jasper-life.jpg"
      },
      {
        "name": "Vancouver",
        "slug": "vancouver",
        "lat": 49.2827,
        "lng": -123.1207,
        "x": 26.65,
        "y": 74.21,
        "description": "Vancouver is for a journey that begins or ends on the west coast.",
        "image": "/places/canada/vancouver.jpg",
        "imageAlt": "Vancouver — Vancouver harbour Canada",
        "lifeImage": "/places/canada/vancouver-life.jpg"
      },
      {
        "name": "Toronto or Niagara",
        "slug": "toronto-or-niagara",
        "lat": 43.6532,
        "lng": -79.3832,
        "x": 65.49,
        "y": 84.6,
        "description": "Toronto or Niagara is an eastern add-on when the visa and days allow.",
        "image": "/places/canada/toronto-or-niagara.jpg",
        "imageAlt": "Toronto or Niagara — Niagara Falls Canada",
        "lifeImage": "/places/canada/toronto-or-niagara-life.jpg"
      }
    ]
  },
  "hong-kong": {
    "map": "/maps/countries/hong-kong.svg",
    "places": [
      {
        "name": "Victoria Harbour",
        "slug": "victoria-harbour",
        "lat": 22.293,
        "lng": 114.169,
        "x": 62.95,
        "y": 67.81,
        "description": "Victoria Harbour is the skyline, best from the water or Tsim Sha Tsui.",
        "image": "/places/hong-kong/victoria-harbour.jpg",
        "imageAlt": "Victoria Harbour — Victoria Harbour Hong Kong skyline",
        "lifeImage": "/places/hong-kong/victoria-harbour-life.jpg"
      },
      {
        "name": "Victoria Peak",
        "slug": "victoria-peak",
        "lat": 22.2759,
        "lng": 114.1455,
        "x": 59.24,
        "y": 71.31,
        "description": "Victoria Peak is a clear evening if the weather allows.",
        "image": "/places/hong-kong/victoria-peak.jpg",
        "imageAlt": "Victoria Peak — Victoria Peak Hong Kong view",
        "lifeImage": "/places/hong-kong/victoria-peak-life.jpg"
      },
      {
        "name": "Central and Sheung Wan",
        "slug": "central-and-sheung-wan",
        "lat": 22.283,
        "lng": 114.15,
        "x": 59.95,
        "y": 69.86,
        "description": "Central and Sheung Wan are streets, trams, and food.",
        "image": "/places/hong-kong/central-and-sheung-wan.jpg",
        "imageAlt": "Central and Sheung Wan — Hong Kong tram Central street",
        "lifeImage": "/places/hong-kong/central-and-sheung-wan-life.jpg"
      },
      {
        "name": "Lantau",
        "slug": "lantau",
        "lat": 22.254,
        "lng": 113.905,
        "x": 21.23,
        "y": 75.79,
        "description": "Lantau is the Big Buddha and a different scale of island.",
        "image": "/places/hong-kong/lantau.jpg",
        "imageAlt": "Lantau — Tian Tan Buddha Lantau Hong Kong",
        "lifeImage": "/places/hong-kong/lantau-life.jpg"
      },
      {
        "name": "Star Ferry",
        "slug": "star-ferry",
        "lat": 22.2936,
        "lng": 114.1686,
        "x": 62.89,
        "y": 67.69,
        "description": "The Star Ferry is the simplest harbour crossing.",
        "image": "/places/hong-kong/star-ferry.jpg",
        "imageAlt": "Star Ferry — Star Ferry Hong Kong harbour",
        "lifeImage": "/places/hong-kong/star-ferry-life.jpg"
      },
      {
        "name": "Temple Street or local markets",
        "slug": "temple-street-or-local-markets",
        "lat": 22.305,
        "lng": 114.17,
        "x": 63.11,
        "y": 65.36,
        "description": "Temple Street or local markets give an evening of street energy.",
        "image": "/places/hong-kong/temple-street-or-local-markets.jpg",
        "imageAlt": "Temple Street or local markets — Temple Street night market Hong Kong",
        "lifeImage": "/places/hong-kong/temple-street-or-local-markets-life.jpg"
      }
    ]
  },
  "philippines": {
    "map": "/maps/countries/philippines.svg",
    "places": [
      {
        "name": "Manila",
        "slug": "manila",
        "lat": 14.5995,
        "lng": 120.9842,
        "x": 43.5,
        "y": 42.01,
        "description": "Manila is usually a gateway night rather than the heart of the trip.",
        "image": "/places/philippines/manila.jpg",
        "imageAlt": "Manila — Manila Intramuros Philippines",
        "lifeImage": "/places/philippines/manila-life.jpg"
      },
      {
        "name": "Palawan",
        "slug": "palawan",
        "lat": 9.8349,
        "lng": 118.7384,
        "x": 25.19,
        "y": 65.11,
        "description": "Palawan is lagoons and island-hopping, with boat days planned around weather.",
        "image": "/places/philippines/palawan.jpg",
        "imageAlt": "Palawan — Palawan lagoon Philippines",
        "lifeImage": "/places/philippines/palawan-life.jpg"
      },
      {
        "name": "El Nido",
        "slug": "el-nido",
        "lat": 11.1784,
        "lng": 119.391,
        "x": 30.51,
        "y": 58.59,
        "description": "El Nido is limestone islands and a slower beach base.",
        "image": "/places/philippines/el-nido.jpg",
        "imageAlt": "El Nido — El Nido Palawan limestone islands",
        "lifeImage": "/places/philippines/el-nido-life.jpg"
      },
      {
        "name": "Coron",
        "slug": "coron",
        "lat": 11.998,
        "lng": 120.204,
        "x": 37.14,
        "y": 54.62,
        "description": "Coron is lakes, wrecks, and clear water.",
        "image": "/places/philippines/coron.jpg",
        "imageAlt": "Coron — Coron Palawan lake Philippines",
        "lifeImage": "/places/philippines/coron-life.jpg"
      },
      {
        "name": "Cebu",
        "slug": "cebu",
        "lat": 10.3157,
        "lng": 123.8854,
        "x": 67.15,
        "y": 62.77,
        "description": "Cebu is a second island option with waterfalls and nearby shores.",
        "image": "/places/philippines/cebu.jpg",
        "imageAlt": "Cebu — Cebu waterfall Philippines",
        "lifeImage": "/places/philippines/cebu-life.jpg"
      },
      {
        "name": "Bohol",
        "slug": "bohol",
        "lat": 9.85,
        "lng": 124,
        "x": 68.08,
        "y": 65.03,
        "description": "Bohol is Chocolate Hills and quieter island days.",
        "image": "/places/philippines/bohol.jpg",
        "imageAlt": "Bohol — Chocolate Hills Bohol Philippines",
        "lifeImage": "/places/philippines/bohol-life.jpg"
      }
    ]
  },
  "brazil": {
    "map": "/maps/countries/brazil.svg",
    "places": [
      {
        "name": "Rio de Janeiro",
        "slug": "rio-de-janeiro",
        "lat": -22.9068,
        "lng": -43.1729,
        "x": 72.48,
        "y": 67,
        "description": "Rio is Christ the Redeemer, Sugarloaf, and beach neighbourhoods.",
        "image": "/places/brazil/rio-de-janeiro.jpg",
        "imageAlt": "Rio de Janeiro — Christ the Redeemer Rio de Janeiro",
        "lifeImage": "/places/brazil/rio-de-janeiro-life.jpg"
      },
      {
        "name": "Ipanema and Leblon",
        "slug": "ipanema-and-leblon",
        "lat": -22.9838,
        "lng": -43.2096,
        "x": 72.4,
        "y": 67.15,
        "description": "Ipanema and Leblon make a calmer coastal base.",
        "image": "/places/brazil/ipanema-and-leblon.jpg",
        "imageAlt": "Ipanema and Leblon — Ipanema beach Rio cafe",
        "lifeImage": "/places/brazil/ipanema-and-leblon-life.jpg"
      },
      {
        "name": "Santa Teresa",
        "slug": "santa-teresa",
        "lat": -22.921,
        "lng": -43.188,
        "x": 72.45,
        "y": 67.03,
        "description": "Santa Teresa is hills, studios, and older Rio.",
        "image": "/places/brazil/santa-teresa.jpg",
        "imageAlt": "Santa Teresa — Santa Teresa Rio tram",
        "lifeImage": "/places/brazil/santa-teresa-life.jpg"
      },
      {
        "name": "Iguazu Falls",
        "slug": "iguazu-falls",
        "lat": -25.6953,
        "lng": -54.4367,
        "x": 49.93,
        "y": 72.47,
        "description": "Iguazu Falls is worth a domestic flight if the journey can take it.",
        "image": "/places/brazil/iguazu-falls.jpg",
        "imageAlt": "Iguazu Falls — Iguazu Falls Brazil",
        "lifeImage": "/places/brazil/iguazu-falls-life.jpg"
      },
      {
        "name": "Paraty",
        "slug": "paraty",
        "lat": -23.2178,
        "lng": -44.7131,
        "x": 69.39,
        "y": 67.61,
        "description": "Paraty is a colonial coast town for a slower chapter.",
        "image": "/places/brazil/paraty.jpg",
        "imageAlt": "Paraty — Paraty Brazil colonial town",
        "lifeImage": "/places/brazil/paraty-life.jpg"
      },
      {
        "name": "São Paulo",
        "slug": "sao-paulo",
        "lat": -23.5505,
        "lng": -46.6333,
        "x": 65.55,
        "y": 68.26,
        "description": "São Paulo is usually a gateway, or a food city if that is the brief.",
        "image": "/places/brazil/sao-paulo.jpg",
        "imageAlt": "São Paulo — Sao Paulo cafe Brazil",
        "lifeImage": "/places/brazil/sao-paulo-life.jpg"
      }
    ]
  },
  "argentina": {
    "map": "/maps/countries/argentina.svg",
    "places": [
      {
        "name": "Buenos Aires",
        "slug": "buenos-aires",
        "lat": -34.6037,
        "lng": -58.3816,
        "x": 70.65,
        "y": 41.22,
        "description": "Buenos Aires is neighbourhoods, steak, and late evenings.",
        "image": "/places/argentina/buenos-aires.jpg",
        "imageAlt": "Buenos Aires — Buenos Aires cafe San Telmo",
        "lifeImage": "/places/argentina/buenos-aires-life.jpg"
      },
      {
        "name": "San Telmo and La Boca",
        "slug": "san-telmo-and-la-boca",
        "lat": -34.621,
        "lng": -58.373,
        "x": 70.69,
        "y": 41.26,
        "description": "San Telmo and La Boca are older streets, best with a local sense of timing.",
        "image": "/places/argentina/san-telmo-and-la-boca.jpg",
        "imageAlt": "San Telmo and La Boca — Caminito La Boca Buenos Aires",
        "lifeImage": "/places/argentina/san-telmo-and-la-boca-life.jpg"
      },
      {
        "name": "El Calafate",
        "slug": "el-calafate",
        "lat": -50.337,
        "lng": -72.265,
        "x": 15.94,
        "y": 77.44,
        "description": "El Calafate is the base for Perito Moreno Glacier.",
        "image": "/places/argentina/el-calafate.jpg",
        "imageAlt": "El Calafate — Perito Moreno glacier Argentina",
        "lifeImage": "/places/argentina/el-calafate-life.jpg"
      },
      {
        "name": "El Chaltén",
        "slug": "el-chalten",
        "lat": -49.331,
        "lng": -72.886,
        "x": 13.5,
        "y": 75.13,
        "description": "El Chaltén is walking country, if the group wants trails.",
        "image": "/places/argentina/el-chalten.jpg",
        "imageAlt": "El Chaltén — El Chalten Fitz Roy Argentina",
        "lifeImage": "/places/argentina/el-chalten-life.jpg"
      },
      {
        "name": "Mendoza",
        "slug": "mendoza",
        "lat": -32.8895,
        "lng": -68.8458,
        "x": 29.42,
        "y": 37.27,
        "description": "Mendoza is wine country and Andes light.",
        "image": "/places/argentina/mendoza.jpg",
        "imageAlt": "Mendoza — Mendoza vineyard Andes Argentina",
        "lifeImage": "/places/argentina/mendoza-life.jpg"
      },
      {
        "name": "Iguazu",
        "slug": "iguazu",
        "lat": -25.686,
        "lng": -54.444,
        "x": 86.17,
        "y": 20.69,
        "description": "Iguazu is the falls, often combined with a wider South America plan.",
        "image": "/places/argentina/iguazu.jpg",
        "imageAlt": "Iguazu — Iguazu Falls Argentina side",
        "lifeImage": "/places/argentina/iguazu-life.jpg"
      }
    ]
  },
  "peru": {
    "map": "/maps/countries/peru.svg",
    "places": [
      {
        "name": "Lima",
        "slug": "lima",
        "lat": -12.0464,
        "lng": -77.0428,
        "x": 37.4,
        "y": 61.92,
        "description": "Lima is coast, food, and a gentler first night before altitude.",
        "image": "/places/peru/lima.jpg",
        "imageAlt": "Lima — Lima Peru cafe Miraflores",
        "lifeImage": "/places/peru/lima-life.jpg"
      },
      {
        "name": "Cusco",
        "slug": "cusco",
        "lat": -13.5319,
        "lng": -71.9675,
        "x": 68.87,
        "y": 68.13,
        "description": "Cusco is the Andean base, planned with rest days.",
        "image": "/places/peru/cusco.jpg",
        "imageAlt": "Cusco — Cusco Peru plaza cathedral",
        "lifeImage": "/places/peru/cusco-life.jpg"
      },
      {
        "name": "Sacred Valley",
        "slug": "sacred-valley",
        "lat": -13.305,
        "lng": -72.116,
        "x": 67.95,
        "y": 67.18,
        "description": "The Sacred Valley is Pisac, Ollantaytambo, and lower altitude nights.",
        "image": "/places/peru/sacred-valley.jpg",
        "imageAlt": "Sacred Valley — Sacred Valley Peru Pisac",
        "lifeImage": "/places/peru/sacred-valley-life.jpg"
      },
      {
        "name": "Machu Picchu",
        "slug": "machu-picchu",
        "lat": -13.1631,
        "lng": -72.545,
        "x": 65.29,
        "y": 66.59,
        "description": "Machu Picchu needs timed entry, usually from Aguas Calientes.",
        "image": "/places/peru/machu-picchu.jpg",
        "imageAlt": "Machu Picchu — Machu Picchu Peru ruins",
        "lifeImage": "/places/peru/machu-picchu-life.jpg"
      },
      {
        "name": "Maras and Moray",
        "slug": "maras-and-moray",
        "lat": -13.329,
        "lng": -72.156,
        "x": 67.7,
        "y": 67.29,
        "description": "Maras and Moray are salt pans and terraces in the valley.",
        "image": "/places/peru/maras-and-moray.jpg",
        "imageAlt": "Maras and Moray — Moray terraces Peru",
        "lifeImage": "/places/peru/maras-and-moray-life.jpg"
      },
      {
        "name": "Rainbow Mountain",
        "slug": "rainbow-mountain",
        "lat": -13.869,
        "lng": -71.303,
        "x": 72.99,
        "y": 69.54,
        "description": "Rainbow Mountain is only if the group is acclimatised and wants a long day.",
        "image": "/places/peru/rainbow-mountain.jpg",
        "imageAlt": "Rainbow Mountain — Rainbow Mountain Peru Vinicunca",
        "lifeImage": "/places/peru/rainbow-mountain-life.jpg"
      }
    ]
  },
  "kashmir": {
    "map": "/maps/countries/kashmir.svg",
    "places": [
      {
        "name": "Srinagar",
        "slug": "srinagar",
        "lat": 34.0837,
        "lng": 74.7973,
        "x": 37.52,
        "y": 38.65,
        "description": "Srinagar is Dal Lake, gardens, and old city walks, usually the first Kashmir base.",
        "image": "/places/kashmir/srinagar.jpg",
        "imageAlt": "Srinagar — Dal Lake Srinagar shikara houseboat",
        "lifeImage": "/places/kashmir/srinagar-life.jpg"
      },
      {
        "name": "Gulmarg",
        "slug": "gulmarg",
        "lat": 34.0484,
        "lng": 74.3805,
        "x": 26.02,
        "y": 39.69,
        "description": "Gulmarg is meadows, the gondola, and snow in winter.",
        "image": "/places/kashmir/gulmarg.jpg",
        "imageAlt": "Gulmarg — Gulmarg gondola Kashmir meadow",
        "lifeImage": "/places/kashmir/gulmarg-life.jpg"
      },
      {
        "name": "Pahalgam",
        "slug": "pahalgam",
        "lat": 34.0161,
        "lng": 75.315,
        "x": 51.79,
        "y": 40.65,
        "description": "Pahalgam is river valleys and a gentler mountain base.",
        "image": "/places/kashmir/pahalgam.jpg",
        "imageAlt": "Pahalgam — Pahalgam Kashmir river valley",
        "lifeImage": "/places/kashmir/pahalgam-life.jpg"
      },
      {
        "name": "Sonmarg",
        "slug": "sonmarg",
        "lat": 34.3,
        "lng": 75.29,
        "x": 51.1,
        "y": 32.25,
        "description": "Sonmarg is a day of high meadows when the road is open.",
        "image": "/places/kashmir/sonmarg.jpg",
        "imageAlt": "Sonmarg — Sonmarg Kashmir meadow",
        "lifeImage": "/places/kashmir/sonmarg-life.jpg"
      },
      {
        "name": "Doodhpathri or Yusmarg",
        "slug": "doodhpathri-or-yusmarg",
        "lat": 33.85,
        "lng": 74.65,
        "x": 33.45,
        "y": 45.56,
        "description": "Doodhpathri or Yusmarg are quieter valleys if you want fewer crowds.",
        "image": "/places/kashmir/doodhpathri-or-yusmarg.jpg",
        "imageAlt": "Doodhpathri or Yusmarg — Doodhpathri Kashmir meadow",
        "lifeImage": "/places/kashmir/doodhpathri-or-yusmarg-life.jpg"
      },
      {
        "name": "Gulmarg to Tangmarg",
        "slug": "gulmarg-to-tangmarg",
        "lat": 34.06,
        "lng": 74.42,
        "x": 27.11,
        "y": 39.35,
        "description": "Tangmarg is village air beyond the main gondola crowds.",
        "image": "/places/kashmir/gulmarg-to-tangmarg.jpg",
        "imageAlt": "Gulmarg to Tangmarg — Tangmarg Kashmir village",
        "lifeImage": "/places/kashmir/gulmarg-to-tangmarg-life.jpg"
      }
    ]
  },
  "kerala": {
    "map": "/maps/countries/kerala.svg",
    "places": [
      {
        "name": "Kochi",
        "slug": "kochi",
        "lat": 9.9312,
        "lng": 76.2673,
        "x": 52.19,
        "y": 60.97,
        "description": "Kochi is Fort Kochi streets and an easy arrival.",
        "image": "/places/kerala/kochi.jpg",
        "imageAlt": "Kochi — Fort Kochi Chinese fishing nets",
        "lifeImage": "/places/kerala/kochi-life.jpg"
      },
      {
        "name": "Munnar",
        "slug": "munnar",
        "lat": 10.0889,
        "lng": 77.0595,
        "x": 77.93,
        "y": 57.93,
        "description": "Munnar is tea hills and cooler air.",
        "image": "/places/kerala/munnar.jpg",
        "imageAlt": "Munnar — Munnar tea hills Kerala",
        "lifeImage": "/places/kerala/munnar-life.jpg"
      },
      {
        "name": "Alleppey",
        "slug": "alleppey",
        "lat": 9.4981,
        "lng": 76.3388,
        "x": 54.51,
        "y": 69.33,
        "description": "Alleppey is a backwater houseboat or a quieter lakeside stay.",
        "image": "/places/kerala/alleppey.jpg",
        "imageAlt": "Alleppey — Alleppey houseboat Kerala backwaters",
        "lifeImage": "/places/kerala/alleppey-life.jpg"
      },
      {
        "name": "Kumarakom",
        "slug": "kumarakom",
        "lat": 9.617,
        "lng": 76.43,
        "x": 57.48,
        "y": 67.04,
        "description": "Kumarakom is a calmer lake base.",
        "image": "/places/kerala/kumarakom.jpg",
        "imageAlt": "Kumarakom — Kumarakom lake Kerala",
        "lifeImage": "/places/kerala/kumarakom-life.jpg"
      },
      {
        "name": "Thekkady",
        "slug": "thekkady",
        "lat": 9.6,
        "lng": 77.16,
        "x": 81.2,
        "y": 67.36,
        "description": "Thekkady is spice country and forest edges.",
        "image": "/places/kerala/thekkady.jpg",
        "imageAlt": "Thekkady — Thekkady Periyar Kerala",
        "lifeImage": "/places/kerala/thekkady-life.jpg"
      },
      {
        "name": "Varkala or Kovalam",
        "slug": "varkala-or-kovalam",
        "lat": 8.7379,
        "lng": 76.716,
        "x": 66.77,
        "y": 84,
        "description": "Varkala or Kovalam is a coast close if the trip wants the sea.",
        "image": "/places/kerala/varkala-or-kovalam.jpg",
        "imageAlt": "Varkala or Kovalam — Varkala cliff beach Kerala",
        "lifeImage": "/places/kerala/varkala-or-kovalam-life.jpg"
      }
    ]
  },
  "goa": {
    "map": "/maps/countries/goa.svg",
    "places": [
      {
        "name": "South Goa beaches",
        "slug": "south-goa-beaches",
        "lat": 15.01,
        "lng": 74.02,
        "x": 52.27,
        "y": 77.43,
        "description": "South Goa beaches are slower shores for families and couples.",
        "image": "/places/goa/south-goa-beaches.jpg",
        "imageAlt": "South Goa beaches — Palolem beach South Goa",
        "lifeImage": "/places/goa/south-goa-beaches-life.jpg"
      },
      {
        "name": "Old Goa",
        "slug": "old-goa",
        "lat": 15.5009,
        "lng": 73.9116,
        "x": 39.94,
        "y": 37.83,
        "description": "Old Goa is churches and a quieter heritage morning.",
        "image": "/places/goa/old-goa.jpg",
        "imageAlt": "Old Goa — Basilica of Bom Jesus Old Goa",
        "lifeImage": "/places/goa/old-goa-life.jpg"
      },
      {
        "name": "Panjim and Fontainhas",
        "slug": "panjim-and-fontainhas",
        "lat": 15.4909,
        "lng": 73.8278,
        "x": 30.41,
        "y": 38.63,
        "description": "Panjim and Fontainhas are Latin Quarter lanes and an evening walk.",
        "image": "/places/goa/panjim-and-fontainhas.jpg",
        "imageAlt": "Panjim and Fontainhas — Fontainhas Panjim Goa colourful houses",
        "lifeImage": "/places/goa/panjim-and-fontainhas-life.jpg"
      },
      {
        "name": "North Goa",
        "slug": "north-goa",
        "lat": 15.55,
        "lng": 73.75,
        "x": 21.56,
        "y": 33.86,
        "description": "North Goa is for groups that want markets and more nightlife.",
        "image": "/places/goa/north-goa.jpg",
        "imageAlt": "North Goa — Anjuna beach North Goa cafe",
        "lifeImage": "/places/goa/north-goa-life.jpg"
      },
      {
        "name": "Spice plantation",
        "slug": "spice-plantation",
        "lat": 15.4,
        "lng": 74,
        "x": 50,
        "y": 45.97,
        "description": "A spice plantation is a half-day inland.",
        "image": "/places/goa/spice-plantation.jpg",
        "imageAlt": "Spice plantation — Goa spice plantation",
        "lifeImage": "/places/goa/spice-plantation-life.jpg"
      },
      {
        "name": "Divar or Chorao",
        "slug": "divar-or-chorao",
        "lat": 15.52,
        "lng": 73.86,
        "x": 34.08,
        "y": 36.28,
        "description": "Divar or Chorao is island quiet away from the main beaches.",
        "image": "/places/goa/divar-or-chorao.jpg",
        "imageAlt": "Divar or Chorao — Divar island Goa ferry",
        "lifeImage": "/places/goa/divar-or-chorao-life.jpg"
      }
    ]
  },
  "himachal": {
    "map": "/maps/countries/himachal.svg",
    "places": [
      {
        "name": "Shimla",
        "slug": "shimla",
        "lat": 31.1048,
        "lng": 77.1734,
        "x": 46.8,
        "y": 70.57,
        "description": "Shimla is ridge walks and a classic first hill town.",
        "image": "/places/himachal/shimla.jpg",
        "imageAlt": "Shimla — Shimla ridge Mall Road",
        "lifeImage": "/places/himachal/shimla-life.jpg"
      },
      {
        "name": "Manali",
        "slug": "manali",
        "lat": 32.2396,
        "lng": 77.1887,
        "x": 47.19,
        "y": 37,
        "description": "Manali is a valley base for Solang, Old Manali, and day roads.",
        "image": "/places/himachal/manali.jpg",
        "imageAlt": "Manali — Manali Himachal valley mountains",
        "lifeImage": "/places/himachal/manali-life.jpg"
      },
      {
        "name": "Dalhousie",
        "slug": "dalhousie",
        "lat": 32.538,
        "lng": 75.971,
        "x": 16.41,
        "y": 28.17,
        "description": "Dalhousie is a quieter colonial hill town.",
        "image": "/places/himachal/dalhousie.jpg",
        "imageAlt": "Dalhousie — Dalhousie Himachal hill town",
        "lifeImage": "/places/himachal/dalhousie-life.jpg"
      },
      {
        "name": "Dharamshala and McLeod Ganj",
        "slug": "dharamshala-and-mcleod-ganj",
        "lat": 32.219,
        "lng": 76.3234,
        "x": 25.31,
        "y": 37.6,
        "description": "Dharamshala and McLeod Ganj suit a brief that wants Kangra rather than the Manali road.",
        "image": "/places/himachal/dharamshala-and-mcleod-ganj.jpg",
        "imageAlt": "Dharamshala and McLeod Ganj — McLeod Ganj Dharamshala temple",
        "lifeImage": "/places/himachal/dharamshala-and-mcleod-ganj-life.jpg"
      },
      {
        "name": "Kasol or Tirthan",
        "slug": "kasol-or-tirthan",
        "lat": 32.01,
        "lng": 77.315,
        "x": 50.38,
        "y": 43.79,
        "description": "Kasol or Tirthan are river valleys for a slower stay.",
        "image": "/places/himachal/kasol-or-tirthan.jpg",
        "imageAlt": "Kasol or Tirthan — Kasol Parvati valley Himachal",
        "lifeImage": "/places/himachal/kasol-or-tirthan-life.jpg"
      },
      {
        "name": "Spiti",
        "slug": "spiti",
        "lat": 32.246,
        "lng": 78.034,
        "x": 68.55,
        "y": 36.81,
        "description": "Spiti needs enough days, the right season, and a different road plan.",
        "image": "/places/himachal/spiti.jpg",
        "imageAlt": "Spiti — Key Monastery Spiti Himachal",
        "lifeImage": "/places/himachal/spiti-life.jpg"
      }
    ]
  },
  "ladakh": {
    "map": "/maps/countries/ladakh.svg",
    "places": [
      {
        "name": "Leh",
        "slug": "leh",
        "lat": 34.1526,
        "lng": 77.5771,
        "x": 47.06,
        "y": 44.86,
        "description": "Leh is the acclimatisation base, with monasteries nearby.",
        "image": "/places/ladakh/leh.jpg",
        "imageAlt": "Leh — Leh palace Ladakh monastery",
        "lifeImage": "/places/ladakh/leh-life.jpg"
      },
      {
        "name": "Nubra Valley",
        "slug": "nubra-valley",
        "lat": 34.686,
        "lng": 77.567,
        "x": 46.81,
        "y": 31.34,
        "description": "Nubra Valley is sand dunes, Diskit, and a night at altitude.",
        "image": "/places/ladakh/nubra-valley.jpg",
        "imageAlt": "Nubra Valley — Nubra Valley Ladakh dunes camel",
        "lifeImage": "/places/ladakh/nubra-valley-life.jpg"
      },
      {
        "name": "Pangong",
        "slug": "pangong",
        "lat": 33.75,
        "lng": 78.66,
        "x": 72.99,
        "y": 55.07,
        "description": "Pangong is the lake, best with a night rather than a rushed day.",
        "image": "/places/ladakh/pangong.jpg",
        "imageAlt": "Pangong — Pangong lake Ladakh",
        "lifeImage": "/places/ladakh/pangong-life.jpg"
      },
      {
        "name": "Thiksey and Hemis",
        "slug": "thiksey-and-hemis",
        "lat": 34.057,
        "lng": 77.667,
        "x": 49.21,
        "y": 47.29,
        "description": "Thiksey and Hemis are monastery mornings close to Leh.",
        "image": "/places/ladakh/thiksey-and-hemis.jpg",
        "imageAlt": "Thiksey and Hemis — Thiksey monastery Ladakh",
        "lifeImage": "/places/ladakh/thiksey-and-hemis-life.jpg"
      },
      {
        "name": "Sham Valley",
        "slug": "sham-valley",
        "lat": 34.16,
        "lng": 77.3,
        "x": 40.42,
        "y": 44.68,
        "description": "Sham Valley is a gentler first outing while the body adjusts.",
        "image": "/places/ladakh/sham-valley.jpg",
        "imageAlt": "Sham Valley — Sham Valley Ladakh",
        "lifeImage": "/places/ladakh/sham-valley-life.jpg"
      },
      {
        "name": "Tso Moriri",
        "slug": "tso-moriri",
        "lat": 32.9,
        "lng": 78.3,
        "x": 64.37,
        "y": 76.63,
        "description": "Tso Moriri is only with extra days and a careful altitude plan.",
        "image": "/places/ladakh/tso-moriri.jpg",
        "imageAlt": "Tso Moriri — Tso Moriri lake Ladakh",
        "lifeImage": "/places/ladakh/tso-moriri-life.jpg"
      }
    ]
  },
  "india": {
    "map": "/maps/countries/india.svg",
    "places": [
      {
        "name": "Kashmir",
        "slug": "kashmir",
        "lat": 34.0837,
        "lng": 74.7973,
        "x": 28.61,
        "y": 15.5,
        "description": "Kashmir is lakes, meadows, and winter snow.",
        "image": "/places/india/kashmir.jpg",
        "imageAlt": "Kashmir — Dal Lake Kashmir houseboat",
        "lifeImage": "/places/india/kashmir-life.jpg"
      },
      {
        "name": "Kerala",
        "slug": "kerala",
        "lat": 9.9312,
        "lng": 76.2673,
        "x": 32.56,
        "y": 79.78,
        "description": "Kerala is backwaters and tea hills.",
        "image": "/places/india/kerala.jpg",
        "imageAlt": "Kerala — Kerala backwaters houseboat",
        "lifeImage": "/places/india/kerala-life.jpg"
      },
      {
        "name": "Goa",
        "slug": "goa",
        "lat": 15.2993,
        "lng": 74.124,
        "x": 26.8,
        "y": 65.5,
        "description": "Goa is coast, chosen north or south.",
        "image": "/places/india/goa.jpg",
        "imageAlt": "Goa — Goa beach palm trees",
        "lifeImage": "/places/india/goa-life.jpg"
      },
      {
        "name": "Himachal",
        "slug": "himachal",
        "lat": 32.2396,
        "lng": 77.1887,
        "x": 35.04,
        "y": 20.41,
        "description": "Himachal is hill towns and road journeys.",
        "image": "/places/india/himachal.jpg",
        "imageAlt": "Himachal — Himachal mountains Manali",
        "lifeImage": "/places/india/himachal-life.jpg"
      },
      {
        "name": "Ladakh",
        "slug": "ladakh",
        "lat": 34.1526,
        "lng": 77.5771,
        "x": 36.08,
        "y": 15.32,
        "description": "Ladakh is high desert, with rest days.",
        "image": "/places/india/ladakh.jpg",
        "imageAlt": "Ladakh — Ladakh monastery mountains",
        "lifeImage": "/places/india/ladakh-life.jpg"
      },
      {
        "name": "Sikkim and Darjeeling",
        "slug": "sikkim-and-darjeeling",
        "lat": 27.036,
        "lng": 88.2627,
        "x": 64.81,
        "y": 34.26,
        "description": "Sikkim and Darjeeling are tea, monasteries, and mountain views.",
        "image": "/places/india/sikkim-and-darjeeling.jpg",
        "imageAlt": "Sikkim and Darjeeling — Darjeeling tea garden Himalaya",
        "lifeImage": "/places/india/sikkim-and-darjeeling-life.jpg"
      }
    ]
  }
};

export function getPlaceGuide(countrySlug: string): CountryPlaceGuide | undefined {
  return PLACE_GUIDES[countrySlug];
}

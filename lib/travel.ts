// Static catalogue for the /luxury-travel/[slug] pages.
// Content is authored here (no CMS yet) so the page can be statically generated.

export type TravelHighlightIcon =
  | 'days'
  | 'countries'
  | 'cities'
  | 'mountain'
  | 'heritage'
  | 'yurt';

export interface TravelHighlight {
  icon: TravelHighlightIcon;
  value: string;
  label: string;
  note: string;
}

export interface TravelDay {
  day: number;
  title: string;
  image?:string;
  paragraphs: string[];
  accommodation: string;
  meals: string;
  travel: string;
}

export interface TravelChapter {
  id: string;
  country: string;
  dayRange: string;
  image: string;
  imageAlt: string;
  intro: string;
  days: TravelDay[];
}

export interface TravelSummaryRow {
  days: string;
  country: string;
  places: string;
  stay: string;
}

export interface TravelRouteStop {
  label: string;
  country: string;
  dayRange: string;
  coords: [number, number];
}

export type TravelInfoIcon = 'wallet' | 'shield' | 'stamp' | 'calendar' | 'heart';

export interface TravelInfoBlock {
  icon: TravelInfoIcon;
  title: string;
  body: string;
}

export interface TravelInfoCountry {
  country: string;
  blocks: TravelInfoBlock[];
}

export interface TravelItinerary {
  slug: string;
  title: string;
  titleAccent: string;
  headingBefore: string;
  headingAccent: string;
  eyebrow: string;
  durationDays: number;
  nights: number;
  countries: number;
  price: number;
  priceNote: string;
  bestTime: string;
  heroImage: string;
  heroAlt: string;
  overview: string[];
  highlights: TravelHighlight[];
  summary: TravelSummaryRow[];
  routeStops: TravelRouteStop[];
  chapters: TravelChapter[];
  included: string[];
  includedNote: string;
  excluded: string[];
  travelInfo: TravelInfoCountry[];
  travelInfoNote: string;
  routeTitle: string;
  routeDescription: string;
  routeNote: string;
  relatedPackageIds: string[];
}

export const TRAVEL_ITINERARIES: TravelItinerary[] = [
 



{
  slug: "epic-bali-expedition",
  title: "Epic 5-Day Bali Expedition: Temples, Tropical Splendors, and Natural Adventure Thrills",
  titleAccent: "Temples, Tropical Splendors, and Natural Adventure Thrills",
  headingBefore: "Discover",
  headingAccent: "Indonesia",
  eyebrow: "INDONESIA · CULTURE · NATURE · DISCOVERY",
  durationDays: 5,
  nights: 4,
  countries: 1,
  price: 125000,
  priceNote: "INR 1,25,000 per person",
  bestTime: "April to October",
  heroImage: "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg",
  heroAlt: "Tropical Indonesian island landscape",

  overview: [
    "Discover Bali through a five-day blend of waterfalls, island scenery, temples and outdoor adventure.",
    "The itinerary includes Tukad Cepung, Tibumana and Tegenungan waterfalls, a day excursion to Nusa Penida, Ayung River rafting, Bali Swing and an ATV experience.",
    "Continue along Bali's east and south coasts to Virgin Beach, Tirta Gangga, Lempuyang Temple, GWK Cultural Park, Uluwatu Temple and a Jimbaran Bay dinner."
  ],

  highlights: [
    {
      icon: "days",
      value: "5",
      label: "Days",
      note: "A five-day Bali adventure"
    },
    {
      icon: "countries",
      value: "1",
      label: "Country",
      note: "Explore Indonesia"
    },
    {
      icon: "cities",
      value: "Nusa Penida",
      label: "Island escape",
      note: "Discover Bali's neighbouring island"
    },
    {
      icon: "mountain",
      value: "Waterfalls",
      label: "Natural beauty",
      note: "Visit Tukad Cepung, Tibumana and Tegenungan"
    },
    {
      icon: "heritage",
      value: "Lempuyang",
      label: "Temple visit",
      note: "Explore the iconic Gates of Heaven"
    },
    {
      icon: "yurt",
      value: "Kecak Dance",
      label: "Cultural experience",
      note: "Enjoy the traditional performance at Uluwatu"
    }
  ],

  summary: [
    {
      days: "Day 1",
      country: "Indonesia",
      places: "Tukad Cepung · Tibumana · Tegenungan Waterfalls",
      stay: "Bali"
    },
    {
      days: "Day 2",
      country: "Indonesia",
      places: "Nusa Penida · Kelingking Beach · Broken Beach · Angel's Billabong",
      stay: "Bali"
    },
    {
      days: "Day 3",
      country: "Indonesia",
      places: "Ayung River Rafting · Bali Swing · ATV Quad Bike",
      stay: "Bali"
    },
    {
      days: "Day 4",
      country: "Indonesia",
      places: "Virgin Beach · Tirta Gangga · Lempuyang Temple · Samsara Living Museum",
      stay: "Bali"
    },
    {
      days: "Day 5",
      country: "Indonesia",
      places: "GWK Cultural Park · Padang Padang Beach · Uluwatu Temple · Jimbaran Bay",
      stay: "Departure"
    }
  ],

  routeStops: [
    {
      label: "Bali",
      country: "Indonesia",
      dayRange: "Days 1–5",
      coords: [-8.4095, 115.1889]
    },
    {
      label: "Tukad Cepung Waterfall",
      country: "Indonesia",
      dayRange: "Day 1",
      coords: [-8.4427, 115.3924]
    },
    {
      label: "Nusa Penida",
      country: "Indonesia",
      dayRange: "Day 2",
      coords: [-8.7278, 115.5444]
    },
    {
      label: "Ayung River",
      country: "Indonesia",
      dayRange: "Day 3",
      coords: [-8.4930, 115.2390]
    },
    {
      label: "Tirta Gangga",
      country: "Indonesia",
      dayRange: "Day 4",
      coords: [-8.4120, 115.5870]
    },
    {
      label: "Uluwatu",
      country: "Indonesia",
      dayRange: "Day 5",
      coords: [-8.8291, 115.0849]
    }
  ],

  routeTitle: "A Journey Through Bali",
  routeDescription: "Explore Bali's waterfalls, island scenery, adventure activities, traditional temples and beautiful southern coastline.",
  routeNote: "The route follows the supplied five-day itinerary. Exact transfer timings and activity availability should be confirmed before booking.",

  chapters: [
    {
      id: "bali",
      country: "Indonesia",
      dayRange: "Days 1–5",
      image: "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg",
      imageAlt: "Tropical Bali landscape",
      intro: "Discover Bali through waterfalls, island excursions, outdoor adventures, cultural landmarks and beautiful beaches.",
      days: [
        {
          day: 1,
          title: "Bali Waterfalls Exploration",
          image: "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg",
          paragraphs: [
            "Begin the day with a convenient hotel pick-up and get ready to discover some of Bali's most beautiful waterfalls.",
            "Visit Tukad Cepung Waterfall, hidden inside a cave-like rock formation. Walk along the scenic trail and admire the sunlight filtering through the rocks.",
            "Continue to Tibumana Waterfall, surrounded by lush tropical greenery. Enjoy the peaceful surroundings and take photographs.",
            "After lunch at a nearby local restaurant, proceed to Tegenungan Waterfall. Explore the area, enjoy the natural scenery and capture photographs of the cascading water.",
            "Return to your hotel after a day exploring Bali's waterfalls.",
            "Landmarks: Tukad Cepung Waterfall, Tibumana Waterfall and Tegenungan Waterfall."
          ],
          accommodation: "Amarea Ubud 5* as listed in the source.",
          meals: "Breakfast and one lunch as listed in the package.",
          travel: "Hotel pick-up, sightseeing transfers and return hotel transfer."
        },
        {
          day: 2,
          title: "Nusa Penida Island Tour",
          image: "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg",
          paragraphs: [
            "Start early with a hotel pick-up and transfer to Sanur Harbour.",
            "Board the speedboat to Nusa Penida. On arrival, meet your local guide and continue by private vehicle.",
            "Visit Kelingking Beach, famous for its distinctive cliff formation and dramatic coastal views.",
            "Continue to Broken Beach, known for its natural rock arch and beautiful ocean scenery.",
            "Explore Angel's Billabong, a natural coastal formation with striking views.",
            "Enjoy the island scenery before returning to the harbour for your speedboat journey back to Bali.",
            "Return to your hotel after the island excursion."
          ],
          accommodation: "Amarea Ubud 5* as listed in the source.",
          meals: "Breakfast. Other meals are not specified for this day.",
          travel: "Hotel transfer, speedboat transfers and local sightseeing transport."
        },
        {
          day: 3,
          title: "Ayung River Rafting, Bali Swing and ATV Adventure",
          image: "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg",
          paragraphs: [
            "Enjoy breakfast before setting out for a day of outdoor activities in Bali.",
            "Experience white-water rafting along the Ayung River, surrounded by tropical forest and scenic river landscapes.",
            "Continue to the Bali Swing and enjoy panoramic views across the surrounding greenery.",
            "Take part in an ATV quad-bike experience and explore the natural terrain along the activity route.",
            "After completing the activities, return to your hotel."
          ],
          accommodation: "Amarea Ubud 5* as listed in the source.",
          meals: "Breakfast. Other meals are not specified for this day.",
          travel: "Hotel transfers and transport between the activity locations."
        },
        {
          day: 4,
          title: "Virgin Beach, Tirta Gangga and Lempuyang Temple",
          image: "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg",
          paragraphs: [
            "Depart from your hotel and travel towards Virgin Beach.",
            "Relax on the white sand, enjoy the clear water and take in the peaceful coastal surroundings.",
            "Continue to Tirta Gangga Water Palace, known for its gardens, fountains, koi ponds and traditional architecture.",
            "Proceed to Lempuyang Temple, home to the famous Gates of Heaven. Explore the temple complex and enjoy the surrounding views.",
            "Visit Samsara Living Museum to learn about Balinese culture, traditions and local heritage.",
            "Return to your hotel after completing the day's sightseeing.",
            "Landmarks: Virgin Beach, Tirta Gangga Water Palace, Lempuyang Temple and Samsara Living Museum."
          ],
          accommodation: "Amarea Ubud 5* as listed in the source.",
          meals: "Breakfast. Other meals are not specified for this day.",
          travel: "Hotel transfers and sightseeing transport."
        },
        {
          day: 5,
          title: "GWK Cultural Park, Uluwatu and Jimbaran Bay",
          image: "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg",
          paragraphs: [
            "Begin the day at Garuda Wisnu Kencana Cultural Park, known for its monumental statue of Vishnu riding Garuda.",
            "Continue to Padang Padang Beach and enjoy its white sand, coastal scenery and clear waters.",
            "Visit Uluwatu Temple, dramatically situated on a cliff overlooking the Indian Ocean.",
            "In the evening, watch the traditional Kecak dance performance against the sunset backdrop.",
            "Continue to Jimbaran Bay for a seaside seafood dinner.",
            "Return to your accommodation after the day's experiences.",
            "Activities: GWK Cultural Park, Padang Padang Beach, Uluwatu Temple, Kecak Dance Performance and Jimbaran Bay."
          ],
          accommodation: "Amarea Ubud 5* as listed in the source.",
          meals: "Breakfast and one Jimbaran dinner as listed in the package.",
          travel: "Sightseeing transport and return hotel transfer."
        }
      ]
    }
  ],

  included: [
    "Accommodation at Amarea Ubud 5* as listed in the source.",
    "English-speaking tour driver.",
    "Breakfast on all days.",
    "One lunch.",
    "One dinner at Jimbaran.",
    "Yogyakarta to Bali flight as listed in the source.",
    "Meet and assist upon arrival at the international airport.",
    "All touring in air-conditioned modern vehicles."
  ],

  includedNote: "Inclusions are based on the supplied itinerary.",

  excluded: [
    "International airfare unless separately confirmed.",
    "Personal expenses.",
    "Optional activities not listed as included.",
    "Travel insurance and visa charges unless confirmed."
  ],

  travelInfo: [
    {
      country: "Indonesia",
      blocks: [
        {
          icon: "wallet",
          title: "Currency",
          body: "The local currency is the Indonesian Rupiah (IDR)."
        },
        {
          icon: "shield",
          title: "Travel Essentials",
          body: "Carry your passport, booking confirmations, comfortable walking shoes, sun protection and suitable clothing for outdoor activities."
        },
        {
          icon: "stamp",
          title: "Visa",
          body: "Visa and entry requirements depend on your nationality. Check the current official requirements before travelling."
        },
        {
          icon: "calendar",
          title: "Best Time to Visit",
          body: "April to October is generally the drier period in Bali."
        },
        {
          icon: "heart",
          title: "Local Experiences",
          body: "Experience Balinese temples, traditional performances, local cuisine and the island's natural landscapes."
        }
      ]
    }
  ],

  travelInfoNote: "Check current entry requirements and local conditions before travelling.",

  relatedPackageIds: [
    "yogyakarta-bali-experience"
  ]
},
{
  slug: "yogyakarta-bali-experience",
  title: "Yogyakarta and Bali: A Cultural and Island Experience",
  titleAccent: "A Cultural and Island Experience",
  headingBefore: "Discover",
  headingAccent: "Indonesia",
  eyebrow: "INDONESIA · CULTURE · TEMPLES · ISLANDS",
  durationDays: 8,
  nights: 7,
  countries: 1,
  price: 150000,
  priceNote: "Price on request",
  bestTime: "May to September",
  heroImage: "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg",
  heroAlt: "Tropical Bali landscape",
  overview: [
    "Discover Indonesia through a journey combining the cultural heritage of Yogyakarta with the tropical landscapes and temples of Bali.",
    "Explore Borobudur, traditional Javanese village life, the Dieng Plateau, royal palaces and Prambanan Temple.",
    "Continue to Bali for traditional performances, waterfalls, rice terraces, temples, volcano views and beautiful beaches."
  ],
  highlights: [
    {
      icon: "days",
      value: "8",
      label: "Days",
      note: "An eight-day Indonesian journey"
    },
    {
      icon: "countries",
      value: "1",
      label: "Country",
      note: "Explore Indonesia"
    },
    {
      icon: "cities",
      value: "Yogyakarta",
      label: "Cultural city",
      note: "Discover royal heritage and traditional Javanese life"
    },
    {
      icon: "heritage",
      value: "Borobudur",
      label: "Temple experience",
      note: "Visit the celebrated Buddhist temple complex"
    },
    {
      icon: "mountain",
      value: "Dieng Plateau",
      label: "Highland scenery",
      note: "Explore volcanic landscapes and ancient temples"
    },
    {
      icon: "yurt",
      value: "Bali",
      label: "Island experience",
      note: "Enjoy temples, beaches and traditional performances"
    }
  ],
  summary: [
    {
      days: "Day 1",
      country: "Indonesia",
      places: "Yogyakarta",
      stay: "Yogyakarta"
    },
    {
      days: "Day 2",
      country: "Indonesia",
      places: "Borobudur · Candirejo Village",
      stay: "Yogyakarta"
    },
    {
      days: "Day 3",
      country: "Indonesia",
      places: "Dieng Plateau · Arjuna Temple · Sikidang Crater",
      stay: "Yogyakarta"
    },
    {
      days: "Day 4",
      country: "Indonesia",
      places: "Sultan Palace · Taman Sari · Kotagede · Prambanan",
      stay: "Yogyakarta"
    },
    {
      days: "Day 5",
      country: "Indonesia",
      places: "Yogyakarta · Bali · Ubud",
      stay: "Bali"
    },
    {
      days: "Day 6",
      country: "Indonesia",
      places: "Taman Ayun · GWK · Dreamland Beach · Uluwatu",
      stay: "Bali"
    },
    {
      days: "Day 7",
      country: "Indonesia",
      places: "Gunung Kawi · Tirta Empul · Kintamani · Tanah Lot",
      stay: "Bali"
    },
    {
      days: "Day 8",
      country: "Indonesia",
      places: "Bali · Departure",
      stay: "Departure"
    }
  ],
  routeStops: [
    {
      label: "Yogyakarta",
      country: "Indonesia",
      dayRange: "Days 1–5",
      coords: [-7.7956, 110.3695]
    },
    {
      label: "Borobudur",
      country: "Indonesia",
      dayRange: "Day 2",
      coords: [-7.6079, 110.2038]
    },
    {
      label: "Dieng Plateau",
      country: "Indonesia",
      dayRange: "Day 3",
      coords: [-7.209, 109.906]
    },
    {
      label: "Ubud",
      country: "Indonesia",
      dayRange: "Days 5–8",
      coords: [-8.5069, 115.2625]
    },
    {
      label: "Uluwatu",
      country: "Indonesia",
      dayRange: "Day 6",
      coords: [-8.8291, 115.0849]
    },
    {
      label: "Tanah Lot",
      country: "Indonesia",
      dayRange: "Day 7",
      coords: [-8.6212, 115.0868]
    }
  ],
  routeTitle: "From Java to Bali",
  routeDescription: "Travel from Yogyakarta's historic temples and highlands to Bali's cultural landmarks, coastal scenery and tropical landscapes.",
  routeNote: "The itinerary includes a flight from Yogyakarta to Bali.",

  chapters: [
    {
      id: "yogyakarta-bali-experience",
      country: "Indonesia",
      dayRange: "Days 1–8",
      image: "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg",
      imageAlt: "Tropical Indonesian landscape",
      intro: "Explore the cultural treasures of Java before continuing to Bali for temples, traditional performances, waterfalls and coastal scenery.",
      days: [
        {
          day: 1,
          title: "Arrival in Yogyakarta",
          image: "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg",
          paragraphs: [
            "Arrive at the airport in Yogyakarta, where your tour guide will welcome you.",
            "Transfer to your hotel and check in. Spend the rest of the day at leisure, relaxing after your journey or exploring the surrounding area independently."
          ],
          accommodation: "Hotel in Yogyakarta; property to be confirmed.",
          meals: "Meals as per the confirmed package.",
          travel: "Airport pick-up and hotel transfer."
        },
        {
          day: 2,
          title: "Borobudur and Candirejo Village",
          image: "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg",
          paragraphs: [
            "Begin the day with a visit to Borobudur Temple. Experience the remarkable architecture and spiritual atmosphere of this celebrated Buddhist monument.",
            "Continue to Candirejo Village, where traditional Javanese customs and everyday village life are preserved.",
            "Discover local activities such as making cassava chips, learning to play gamelan and exploring vegetable gardens.",
            "You may also choose to explore the village by traditional horse carriage."
          ],
          accommodation: "Hotel in Yogyakarta; property to be confirmed.",
          meals: "Meals as per the confirmed package.",
          travel: "Road transfers between Yogyakarta, Borobudur and Candirejo."
        },
        {
          day: 3,
          title: "Dieng Plateau Exploration",
          image: "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg",
          paragraphs: [
            "After breakfast, travel approximately 116 kilometres from Yogyakarta to the Dieng Plateau, situated at an elevation of around 2,093 metres.",
            "Visit the Arjuna Temple Complex, one of the oldest temple groups in Java.",
            "Continue to Sikidang Crater and explore the area's volcanic landscape.",
            "Discover Telaga Warna and Telaga Pengilon, two lakes known for their distinctive natural scenery.",
            "After sightseeing and lunch, return to Yogyakarta for an overnight stay."
          ],
          accommodation: "Hotel in Yogyakarta; property to be confirmed.",
          meals: "Breakfast and lunch as described in the itinerary.",
          travel: "Round-trip road transfers between Yogyakarta and Dieng Plateau."
        },
        {
          day: 4,
          title: "Yogyakarta Heritage and Prambanan Temple",
          image: "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg",
          paragraphs: [
            "Visit the Sultan Palace, the historic residence of the royal family of Yogyakarta.",
            "Continue by traditional pedicab to Taman Sari Water Castle, once used as a royal retreat and bathing complex.",
            "Explore Pasar Burung and continue towards Kotagede, the historic capital of the Mataram Kingdom and a centre for traditional silver craftsmanship.",
            "Visit Malioboro, a lively shopping street known for souvenirs and local products.",
            "End the day at Prambanan Temple, an impressive Hindu temple complex renowned for its architecture and cultural significance."
          ],
          accommodation: "Hotel in Yogyakarta; property to be confirmed.",
          meals: "Meals as per the confirmed package.",
          travel: "Local sightseeing transfers and traditional pedicab experience."
        },
        {
          day: 5,
          title: "Yogyakarta to Bali and Ubud Exploration",
          image: "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg",
          paragraphs: [
            "Transfer to the airport for your flight from Yogyakarta to Bali.",
            "On arrival, meet your local guide and begin exploring the cultural attractions of Ubud.",
            "Watch the traditional Barong dance performance in Batubulan Village, depicting the symbolic battle between good and evil.",
            "Visit Celuk Village, known for its traditional gold and silver craftsmanship, followed by Batuan Village, celebrated for its local painting traditions.",
            "Continue to Tegenungan Waterfall and enjoy its beautiful natural surroundings.",
            "After lunch, visit the Tegalalang Rice Terrace, Ubud Monkey Forest, Ubud Royal Palace and Ubud Market.",
            "Return to your hotel after a day of cultural and scenic experiences."
          ],
          accommodation: "Hotel in Bali; property to be confirmed.",
          meals: "Breakfast and lunch as per the confirmed package.",
          travel: "Flight from Yogyakarta to Bali, airport transfers and Ubud sightseeing."
        },
        {
          day: 6,
          title: "Bali Temples and Uluwatu Sunset Experience",
          image: "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg",
          paragraphs: [
            "Begin with a visit to Taman Ayun Temple, a beautiful royal temple associated with the Mengwi Dynasty.",
            "Continue to Garuda Wisnu Kencana Cultural Park and admire the monumental statue of Lord Vishnu riding Garuda.",
            "Proceed to Dreamland Beach, known for its coastal scenery and surfing opportunities.",
            "Visit Uluwatu Temple, dramatically positioned on a cliff overlooking the Indian Ocean.",
            "Enjoy the traditional Kecak and fire dance performance near the temple.",
            "End the day with a seafood dinner at Jimbaran Beach before returning to your hotel."
          ],
          accommodation: "Hotel in Bali; property to be confirmed.",
          meals: "Breakfast and Jimbaran dinner as per the confirmed package.",
          travel: "Private sightseeing transfers around southern Bali."
        },
        {
          day: 7,
          title: "Kintamani Volcano and Tanah Lot Sunset Tour",
          image: "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg",
          paragraphs: [
            "Meet your guide at the hotel and begin the day's sightseeing.",
            "Visit Gunung Kawi Temple, known for its ancient royal shrines carved into the surrounding rock.",
            "Continue to Tirta Empul Temple, famous for its sacred spring water and traditional purification rituals.",
            "Travel to Kintamani Village for spectacular views of Mount Batur and Lake Batur.",
            "Enjoy lunch at a restaurant overlooking the volcanic landscape.",
            "Continue to Taman Ayun Temple before visiting Tanah Lot, one of Bali's most recognisable sea temples.",
            "Enjoy the coastal scenery and sunset views before returning to your hotel."
          ],
          accommodation: "Hotel in Bali; property to be confirmed.",
          meals: "Breakfast and lunch as per the confirmed package.",
          travel: "Full-day sightseeing transfers around Bali."
        },
        {
          day: 8,
          title: "Departure from Bali",
          image: "https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg",
          paragraphs: [
            "Enjoy breakfast at your hotel, subject to your departure schedule.",
            "Check out and transfer to the airport for your onward journey."
          ],
          accommodation: "Check-out and departure.",
          meals: "Breakfast as per the confirmed package.",
          travel: "Hotel-to-airport transfer."
        }
      ]
    }
  ],

  included: [
    "English-speaking tour driver and local guides as listed.",
    "Breakfast and meals as specified in the confirmed package.",
    "Flight from Yogyakarta to Bali.",
    "Airport meet-and-assist.",
    "Sightseeing transfers in air-conditioned vehicles."
  ],
  includedNote: "Confirm accommodation, daily meal inclusions, entrance fees and flight baggage allowance with the supplier before publishing.",
  excluded: [
    "International airfare unless confirmed.",
    "Personal expenses.",
    "Travel insurance.",
    "Visa and entry fees.",
    "Meals and activities not specified as included."
  ],
  travelInfo: [
    {
      country: "Indonesia",
      blocks: [
        {
          icon: "wallet",
          title: "Currency",
          body: "The local currency is the Indonesian Rupiah (IDR)."
        },
        {
          icon: "shield",
          title: "Travel Essentials",
          body: "Carry your passport, booking confirmations, comfortable walking shoes, sun protection and suitable clothing for temple visits."
        },
        {
          icon: "stamp",
          title: "Visa",
          body: "Entry requirements depend on your nationality. Check current official requirements before travelling."
        },
        {
          icon: "calendar",
          title: "Best Time to Visit",
          body: "May to September is generally a drier period across much of Java and Bali."
        },
        {
          icon: "heart",
          title: "Local Experiences",
          body: "Respect local customs at temples and dress modestly when visiting religious sites."
        }
      ]
    }
  ],
  travelInfoNote: "Check current entry requirements and local conditions before travelling.",
  relatedPackageIds: [
    "epic-bali-expedition"
  ]
},
{
  slug: 'morocco-desert-tangier-to-south',
  title: 'Morocco Desert Tour: From Tangier to the South',
  titleAccent: 'From Tangier to the South',
  headingBefore: 'Discover',
  headingAccent: 'Morocco',
  eyebrow: 'MOROCCO · CULTURE · NATURE · DISCOVERY',
  durationDays: 12,
  nights: 11,
  countries: 1,
  price: 275833,
  priceNote: 'INR 2,75,833 per person',
  bestTime: 'March to May and September to November are generally comfortable for travelling across Morocco.',
  heroImage: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
  heroAlt: 'Moroccan desert and mountain landscape',

  overview: [
    'Experience the magic of Morocco on a 12-day journey from the northern coast to the southern deserts.',
    'Explore the blue streets of Chefchaouen, the Roman ruins of Volubilis, the imperial city of Fes and the spectacular Sahara Desert.',
    'Continue through the dramatic landscapes of Todra Gorge, Dades Valley and Ait Ben Haddou before discovering Marrakech and the Atlantic coast of Essaouira.'
  ],

  highlights: [
    {
      icon: 'days',
      value: '12 Days',
      label: 'Journey',
      note: 'A 12-day journey through Morocco’s cultural cities, mountains and desert landscapes.'
    },
    {
      icon: 'heritage',
      value: 'Volubilis',
      label: 'Roman Heritage',
      note: 'Explore the remarkable Roman ruins and historic architecture of Volubilis.'
    },
    {
      icon: 'cities',
      value: 'Fes & Marrakech',
      label: 'Imperial Cities',
      note: 'Discover traditional medinas, historic palaces and vibrant city life.'
    },
    {
      icon: 'mountain',
      value: 'Atlas Mountains',
      label: 'Scenic Routes',
      note: 'Travel through dramatic mountain scenery and beautiful valleys.'
    },
    {
      icon: 'yurt',
      value: 'Sahara Desert',
      label: 'Desert Stay',
      note: 'Experience the Sahara and spend time among the dunes of Erg Chebbi.'
    },
    {
      icon: 'heritage',
      value: 'Ait Ben Haddou',
      label: 'UNESCO Heritage',
      note: 'Visit the historic fortified village and its traditional earthen architecture.'
    }
  ],

  summary: [
    {
      days: 'Day 1',
      country: 'Morocco',
      places: 'Tangier - Chefchaouen',
      stay: 'Dar Echchaouen Maison d’hôtes & Riad or similar'
    },
    {
      days: 'Day 2',
      country: 'Morocco',
      places: 'Chefchaouen - Volubilis - Meknes - Fes',
      stay: 'Riad Fez Mahal or similar'
    },
    {
      days: 'Day 3',
      country: 'Morocco',
      places: 'Fes',
      stay: 'Riad Fez Mahal or similar'
    },
    {
      days: 'Day 4',
      country: 'Morocco',
      places: 'Fes - Ifrane - Midelt - Merzouga',
      stay: 'Riad Dar Hassan or similar'
    },
    {
      days: 'Day 5',
      country: 'Morocco',
      places: 'Merzouga - Khamlia - Erg Chebbi',
      stay: 'Tiziri Desert Camp or similar'
    },
    {
      days: 'Day 6',
      country: 'Morocco',
      places: 'Merzouga - Todra Gorge - M’goun',
      stay: 'Desert-region accommodation; confirm property'
    },
    {
      days: 'Day 7',
      country: 'Morocco',
      places: 'Dades Gorges - Roses Valley - Ouarzazate',
      stay: 'Dar Blues or similar'
    },
    {
      days: 'Day 8',
      country: 'Morocco',
      places: 'Ouarzazate - Ait Ben Haddou - Boumalne Dades',
      stay: 'Dar Blues or similar'
    },
    {
      days: 'Day 9',
      country: 'Morocco',
      places: 'Boumalne Dades - Ouarzazate - Marrakech',
      stay: 'Art Place Hotel & Ryad Marrakech or similar'
    },
    {
      days: 'Day 10',
      country: 'Morocco',
      places: 'Marrakech - Essaouira',
      stay: 'Riad Mimouna or similar'
    },
    {
      days: 'Day 11',
      country: 'Morocco',
      places: 'Essaouira - Marrakech',
      stay: 'Art Place Hotel & Ryad Marrakech or similar'
    },
    {
      days: 'Day 12',
      country: 'Morocco',
      places: 'Marrakech - Casablanca',
      stay: 'Departure'
    }
  ],

  routeStops: [
    {
      label: 'Tangier',
      country: 'Morocco',
      dayRange: 'Day 1',
      coords: [35.7595, -5.834]
    },
    {
      label: 'Chefchaouen',
      country: 'Morocco',
      dayRange: 'Days 1–2',
      coords: [35.1688, -5.2636]
    },
    {
      label: 'Volubilis',
      country: 'Morocco',
      dayRange: 'Day 2',
      coords: [34.0715, -5.5557]
    },
    {
      label: 'Fes',
      country: 'Morocco',
      dayRange: 'Days 2–4',
      coords: [34.0331, -5.0003]
    },
    {
      label: 'Ifrane',
      country: 'Morocco',
      dayRange: 'Day 4',
      coords: [33.5228, -5.1107]
    },
    {
      label: 'Merzouga',
      country: 'Morocco',
      dayRange: 'Days 4–6',
      coords: [31.0802, -4.0134]
    },
    {
      label: 'Todra Gorge',
      country: 'Morocco',
      dayRange: 'Day 6',
      coords: [31.5885, -5.5905]
    },
    {
      label: 'Boumalne Dades',
      country: 'Morocco',
      dayRange: 'Days 7–9',
      coords: [31.3748, -5.9847]
    },
    {
      label: 'Ouarzazate',
      country: 'Morocco',
      dayRange: 'Days 8–9',
      coords: [30.9335, -6.937]
    },
    {
      label: 'Marrakech',
      country: 'Morocco',
      dayRange: 'Days 9–12',
      coords: [31.6295, -7.9811]
    },
    {
      label: 'Essaouira',
      country: 'Morocco',
      dayRange: 'Days 10–11',
      coords: [31.5085, -9.7595]
    },
    {
      label: 'Casablanca',
      country: 'Morocco',
      dayRange: 'Day 12',
      coords: [33.5731, -7.5898]
    }
  ],

  routeTitle: 'From Northern Morocco to the Sahara',
  routeDescription: 'Travel from Tangier and Chefchaouen through Fes and the Sahara Desert before continuing across the Atlas Mountains to Marrakech and Essaouira.',
  routeNote: 'Route coordinates are approximate city or landmark reference points.',

  chapters: [
    {
      id: 'morocco-desert-tangier-to-south',
      country: 'Morocco',
      dayRange: 'Days 1–12',
      image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
      imageAlt: 'Moroccan desert and mountain landscape',
      intro: 'Discover Morocco’s northern towns, imperial heritage, desert landscapes and Atlantic coast on this 12-day journey.',
      days: [
        {
          day: 1,
          title: 'Tangier - Chefchaouen',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'Your journey begins with a warm welcome at Ibn Battuta Airport in Tangier. Meet your driver-guide and begin exploring the city, often called the Bride of the North.',
            'Visit the impressive Hercules Cave and Cap Spartel, where the Atlantic Ocean meets the Mediterranean Sea. Continue with a walk through Tangier’s historic Medina before travelling across the Rif Mountains.',
            'Arrive in Chefchaouen, the famous Blue Pearl of Morocco. Explore its blue-painted streets and charming alleyways before settling into your riad.'
          ],
          accommodation: 'Dar Echchaouen Maison d’hôtes & Riad or similar.',
          meals: 'Meals as per the confirmed tour arrangement.',
          travel: 'Airport pickup, guided Tangier sightseeing and road transfer to Chefchaouen.'
        },
        {
          day: 2,
          title: 'Chefchaouen - Volubilis - Meknes - Fes',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'After breakfast, depart for Fes. En route, visit the remarkable Roman ruins of Volubilis, a UNESCO World Heritage Site known for its preserved mosaics and ancient architecture.',
            'Continue to Meknes, one of Morocco’s imperial cities. Explore its historic Medina and impressive fortified walls before travelling onward to Fes.',
            'Arrive in Fes and check in to your accommodation for the evening.'
          ],
          accommodation: 'Riad Fez Mahal or similar.',
          meals: 'Breakfast and other meals as per the confirmed tour arrangement.',
          travel: 'Private road transfer through Volubilis and Meknes to Fes.'
        },
        {
          day: 3,
          title: 'Discover Fes',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'Spend the day discovering Fes, one of Morocco’s most historic imperial cities. Explore its traditional Medina, narrow lanes and distinctive architecture.',
            'Experience the city’s cultural heritage, traditional markets and local atmosphere with a local guide.',
            'Return to your accommodation after the sightseeing programme.'
          ],
          accommodation: 'Riad Fez Mahal or similar.',
          meals: 'Breakfast and other meals as per the confirmed tour arrangement.',
          travel: 'Local guided sightseeing in Fes.'
        },
        {
          day: 4,
          title: 'Fes - Ifrane - Midelt - Merzouga',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'After breakfast, leave Fes and travel towards the Sahara region. Pass through Ifrane, known for its distinctive architecture and mountain setting.',
            'Continue through the landscapes around Midelt before reaching Merzouga, the gateway to the Erg Chebbi dunes.',
            'Arrive in the desert region and check in to your accommodation.'
          ],
          accommodation: 'Riad Dar Hassan or similar.',
          meals: 'Breakfast and other meals as per the confirmed tour arrangement.',
          travel: 'Private road journey through Ifrane and Midelt to Merzouga.'
        },
        {
          day: 5,
          title: 'Merzouga - Khamlia - Erg Chebbi',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'Discover the desert surroundings of Merzouga and visit Khamlia, a village known for its distinctive traditional music and cultural heritage.',
            'Continue towards the spectacular Erg Chebbi dunes and experience the changing colours of the Sahara landscape.',
            'Enjoy the desert atmosphere and spend the night at a desert camp.'
          ],
          accommodation: 'Tiziri Desert Camp or similar.',
          meals: 'Breakfast and other meals as per the confirmed tour arrangement.',
          travel: 'Local desert touring and transfer to the Sahara camp.'
        },
        {
          day: 6,
          title: 'Merzouga - Todra Gorge - M’goun',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'Leave the desert region and continue through Morocco’s dramatic southern landscapes.',
            'Travel towards Todra Gorge, famous for its towering limestone canyon walls and striking scenery.',
            'Continue through the surrounding mountain and valley region towards M’goun.'
          ],
          accommodation: 'Accommodation in the M’goun or surrounding area; confirm the property with the supplier.',
          meals: 'Breakfast and other meals as per the confirmed tour arrangement.',
          travel: 'Private road transfer from Merzouga through Todra Gorge.'
        },
        {
          day: 7,
          title: 'Dades Gorges - Roses Valley - Ouarzazate',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'Continue through the Dades Valley, where mountain scenery, dramatic rock formations and traditional settlements create a memorable landscape.',
            'Travel through the Roses Valley, known for its rose-growing villages and local products.',
            'Proceed towards Ouarzazate, enjoying the changing scenery along the route.'
          ],
          accommodation: 'Dar Blues or similar, subject to the confirmed overnight stop.',
          meals: 'Breakfast and other meals as per the confirmed tour arrangement.',
          travel: 'Private road journey through Dades Valley and Roses Valley.'
        },
        {
          day: 8,
          title: 'Ouarzazate - Ait Ben Haddou - Boumalne Dades',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'Explore the important sights around Ouarzazate and visit the historic Kasbah of Ait Ben Haddou, a remarkable example of traditional Moroccan earthen architecture.',
            'The fortified village is recognised as a UNESCO World Heritage Site and lies along the historic caravan route between the desert and Marrakech.',
            'Continue through the southern landscapes towards the Dades region.'
          ],
          accommodation: 'Dar Blues or similar.',
          meals: 'Breakfast and other meals as per the confirmed tour arrangement.',
          travel: 'Private road transfer with sightseeing around Ouarzazate and Ait Ben Haddou.'
        },
        {
          day: 9,
          title: 'Boumalne Dades - Ouarzazate - Marrakech',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'After breakfast, travel towards Marrakech through Ouarzazate. Visit Atlas Studios, where you can discover the region’s connection with film production.',
            'Continue across the High Atlas Mountains via the Tizi n’Tichka Pass, enjoying spectacular mountain views along the way.',
            'Arrive in Marrakech and enjoy some free time before settling into your accommodation.'
          ],
          accommodation: 'Art Place Hotel & Ryad Marrakech or similar.',
          meals: 'Breakfast and other meals as per the confirmed tour arrangement.',
          travel: 'Private road transfer through Ouarzazate and the Tizi n’Tichka Pass.'
        },
        {
          day: 10,
          title: 'Marrakech - Essaouira',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'Discover Marrakech with an official local guide. Visit Bahia Palace, known for its beautiful gardens and architecture, and the historic Saadian Tombs.',
            'Continue to Koutoubia Mosque and Jemaa el-Fnaa, the city’s famous central square and marketplace.',
            'After the guided tour, transfer to Essaouira for an overnight stay.'
          ],
          accommodation: 'Riad Mimouna or similar.',
          meals: 'Breakfast and other meals as per the confirmed tour arrangement.',
          travel: 'Guided sightseeing in Marrakech followed by a road transfer to Essaouira.'
        },
        {
          day: 11,
          title: 'Essaouira - Marrakech',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'Enjoy time exploring Essaouira, a charming coastal city known for its fortified Medina, art galleries, boutiques and atmospheric fishing port.',
            'Discover the traditional fishing boats and local coastal culture. The city is also popular with windsurfers, particularly between April and November.',
            'Your driver will collect you at around 2 pm for the return journey to Marrakech.'
          ],
          accommodation: 'Art Place Hotel & Ryad Marrakech or similar.',
          meals: 'Breakfast and other meals as per the confirmed tour arrangement.',
          travel: 'Free time in Essaouira followed by a road transfer to Marrakech.'
        },
        {
          day: 12,
          title: 'Marrakech - Casablanca Departure',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'After breakfast, prepare for your departure transfer from Marrakech to Casablanca Airport.',
            'Your Moroccan journey comes to an end with memories of historic cities, mountain landscapes, traditional villages and the Sahara Desert.'
          ],
          accommodation: 'No overnight accommodation; departure day.',
          meals: 'Breakfast as per the confirmed tour arrangement.',
          travel: 'Transfer from Marrakech to Casablanca Airport.'
        }
      ]
    }
  ],

  included: [
    'Accommodation for 11 nights as per the listed itinerary.',
    'Hotel and riad stays in the destinations specified in the accommodation plan.',
    'Desert camp accommodation in the Merzouga region.',
    'English-speaking tour driver.',
    'Local guides in Chefchaouen, Fes and Marrakech.',
    'Breakfast throughout the tour.',
    'Six lunches, as listed in the supplied package information.',
    'Airport meet-and-assist service.',
    'Touring in air-conditioned modern vehicles.'
  ],

  includedNote: 'Accommodation names are subject to availability and may be replaced by similar properties. Confirm the final hotel allocation and meal plan with the supplier.',

  excluded: [
    'International airfare unless separately confirmed.',
    'Visa fees and travel insurance.',
    'Personal expenses, tips and gratuities.',
    'Meals not specifically listed as included.',
    'Optional activities and services not mentioned in the package inclusions.'
  ],

  travelInfo: [
    {
      country: 'Morocco',
      blocks: [
        {
          icon: 'wallet',
          title: 'Currency',
          body: 'The local currency is the Moroccan Dirham (MAD). Carry some local currency for small purchases and personal expenses.'
        },
        {
          icon: 'shield',
          title: 'Travel Essentials',
          body: 'Carry your passport, booking confirmations and travel documents. Comfortable walking shoes and clothing suitable for changing temperatures are recommended.'
        },
        {
          icon: 'stamp',
          title: 'Visa',
          body: 'Entry and visa requirements depend on your nationality. Check the latest official requirements before travelling.'
        },
        {
          icon: 'calendar',
          title: 'Best Time to Visit',
          body: 'March to May and September to November are generally comfortable periods for exploring Moroccan cities and desert regions.'
        },
        {
          icon: 'heart',
          title: 'Local Experiences',
          body: 'Discover Morocco through its traditional medinas, historic architecture, local markets, mountain landscapes and Sahara Desert experiences.'
        }
      ]
    }
  ],

  travelInfoNote: 'Travel conditions, entry requirements and seasonal activities should be checked before departure.',

  relatedPackageIds: [
    'morocco-imperial-cities-desert',
    'ancient-egypt-nile-cruise',
    'egypt-nile-journey',
    'best-of-jordan'
  ]
},
{
  slug: 'morocco-imperial-cities-desert',
  title: '12-Day Private Tour from Casablanca: Imperial Cities and Desert',
  titleAccent: 'Imperial Cities and Desert',
  headingBefore: 'Discover',
  headingAccent: 'Morocco',
  eyebrow: 'MOROCCO · CULTURE · NATURE · DISCOVERY',
  durationDays: 12,
  nights: 11,
  countries: 1,
  price: 311850,
  priceNote: 'INR 3,11,850 per person',
  bestTime: 'March to May and September to November are generally comfortable for city and desert travel.',
  heroImage: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
  heroAlt: 'Moroccan desert and mountain landscape',

  overview: [
    "Experience Morocco's imperial cities, Atlantic towns, mountain scenery and Sahara Desert on a private 12-day journey.",
    'Begin in Casablanca and travel through Rabat, Asilah, Tangier and the blue-painted streets of Chefchaouen. Discover the ancient Roman ruins of Volubilis, the imperial city of Meknes and the historic medina of Fes.',
    'Continue south through the Middle Atlas Mountains to Merzouga and the Sahara Desert, then explore the dramatic landscapes of Boumalne Dades, Ouarzazate, Marrakech and Essaouira.'
  ],

  highlights: [
    {
      icon: 'heritage',
      value: 'Hassan II Mosque',
      label: 'Casablanca',
      note: 'Discover one of Morocco’s most recognisable landmarks and its impressive architecture.'
    },
    {
      icon: 'heritage',
      value: 'Imperial Cities',
      label: 'History',
      note: 'Explore the heritage and historic landmarks of Rabat, Meknes, Fes and Marrakech.'
    },
    {
      icon: 'cities',
      value: 'Chefchaouen',
      label: 'Blue Pearl',
      note: 'Wander through the blue-painted lanes and charming medina of the Rif Mountains.'
    },
    {
      icon: 'heritage',
      value: 'Fes Medina',
      label: 'Culture',
      note: 'Experience traditional markets, historic architecture and the cultural heart of Fes.'
    },
    {
      icon: 'yurt',
      value: 'Sahara Desert',
      label: 'Adventure',
      note: 'Enjoy the desert landscape around Merzouga and an overnight experience at a Berber desert camp.'
    },
    {
      icon: 'mountain',
      value: 'Atlas Mountains',
      label: 'Landscapes',
      note: 'Travel through mountain passes, dramatic gorges and traditional kasbah villages.'
    }
  ],

  summary: [
    {
      days: 'Day 1',
      country: 'Morocco',
      places: 'Casablanca',
      stay: 'Val Danfa or similar'
    },
    {
      days: 'Day 2',
      country: 'Morocco',
      places: 'Casablanca - Rabat - Asilah - Tangier',
      stay: 'Palais Zahia or similar'
    },
    {
      days: 'Day 3',
      country: 'Morocco',
      places: 'Tangier - Chefchaouen',
      stay: 'Dar Echchaouen Maison d’hôtes & Riad or similar'
    },
    {
      days: 'Day 4',
      country: 'Morocco',
      places: 'Chefchaouen - Volubilis - Meknes - Fes',
      stay: 'Riad Fez Mahal or similar'
    },
    {
      days: 'Day 5',
      country: 'Morocco',
      places: 'Fes',
      stay: 'Riad Fez Mahal or similar'
    },
    {
      days: 'Day 6',
      country: 'Morocco',
      places: 'Fes - Ifrane - Midelt - Merzouga',
      stay: 'Riad Dar Hassan or similar'
    },
    {
      days: 'Day 7',
      country: 'Morocco',
      places: 'Merzouga - Sahara Desert',
      stay: 'Tiziri Desert Camp or similar'
    },
    {
      days: 'Day 8',
      country: 'Morocco',
      places: 'Merzouga - Tinghir - Boumalne Dades',
      stay: 'Dar Blues or similar'
    },
    {
      days: 'Day 9',
      country: 'Morocco',
      places: 'Boumalne Dades - Ouarzazate - Marrakech',
      stay: 'Art Place Hotel & Ryad Marrakech or similar'
    },
    {
      days: 'Day 10',
      country: 'Morocco',
      places: 'Marrakech - Essaouira',
      stay: 'Riad Mimouna or similar'
    },
    {
      days: 'Day 11',
      country: 'Morocco',
      places: 'Essaouira - Marrakech',
      stay: 'Art Place Hotel & Ryad Marrakech or similar'
    },
    {
      days: 'Day 12',
      country: 'Morocco',
      places: 'Marrakech - Casablanca',
      stay: 'Departure'
    }
  ],

  routeStops: [
    {
      label: 'Casablanca',
      country: 'Morocco',
      dayRange: 'Day 1–2',
      coords: [33.5731, -7.5898]
    },
    {
      label: 'Rabat',
      country: 'Morocco',
      dayRange: 'Day 2',
      coords: [34.0209, -6.8416]
    },
    {
      label: 'Asilah',
      country: 'Morocco',
      dayRange: 'Day 2',
      coords: [35.465, -6.0348]
    },
    {
      label: 'Tangier',
      country: 'Morocco',
      dayRange: 'Day 2–3',
      coords: [35.7595, -5.834]
    },
    {
      label: 'Chefchaouen',
      country: 'Morocco',
      dayRange: 'Day 3–4',
      coords: [35.1688, -5.2636]
    },
    {
      label: 'Volubilis',
      country: 'Morocco',
      dayRange: 'Day 4',
      coords: [34.0736, -5.5547]
    },
    {
      label: 'Meknes',
      country: 'Morocco',
      dayRange: 'Day 4',
      coords: [33.8935, -5.5473]
    },
    {
      label: 'Fes',
      country: 'Morocco',
      dayRange: 'Day 4–6',
      coords: [34.0331, -5.0003]
    },
    {
      label: 'Ifrane',
      country: 'Morocco',
      dayRange: 'Day 6',
      coords: [33.5228, -5.1109]
    },
    {
      label: 'Merzouga',
      country: 'Morocco',
      dayRange: 'Day 6–8',
      coords: [31.0802, -4.0134]
    },
    {
      label: 'Boumalne Dades',
      country: 'Morocco',
      dayRange: 'Day 8–9',
      coords: [31.3748, -5.978]
    },
    {
      label: 'Ouarzazate',
      country: 'Morocco',
      dayRange: 'Day 9',
      coords: [30.9335, -6.937]
    },
    {
      label: 'Marrakech',
      country: 'Morocco',
      dayRange: 'Day 9–12',
      coords: [31.6295, -7.9811]
    },
    {
      label: 'Essaouira',
      country: 'Morocco',
      dayRange: 'Day 10–11',
      coords: [31.5085, -9.7595]
    }
  ],

  routeTitle: 'A Journey Through Morocco',
  routeDescription: 'Travel from Casablanca through Morocco’s imperial cities and northern coastal towns before crossing the Atlas Mountains to the Sahara Desert, Marrakech and Essaouira.',
  routeNote: 'Route-stop coordinates are approximate city or landmark reference points for map display.',

  chapters: [
    {
      id: 'morocco-imperial-cities-desert',
      country: 'Morocco',
      dayRange: 'Days 1–12',
      image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
      imageAlt: 'Moroccan desert and mountain landscape',
      intro: 'Discover Morocco through its imperial cities, historic medinas, coastal towns, mountain landscapes and the golden dunes of the Sahara.',
      days: [
        {
          day: 1,
          title: 'Arrival in Casablanca',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'Welcome to Morocco. On arrival at Casablanca International Airport, you will be greeted by your representative and transferred to your hotel.',
            'After check-in, enjoy some time to relax following your journey. The rest of the day is at leisure, giving you an opportunity to settle in and prepare for the adventure ahead.'
          ],
          accommodation: 'Val Danfa or similar, Casablanca.',
          meals: 'Meals as per the confirmed hotel and tour arrangement.',
          travel: 'Airport pickup and private transfer to the hotel.'
        },
        {
          day: 2,
          title: 'Casablanca - Rabat - Asilah - Tangier',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'Begin the day with a sightseeing excursion through Casablanca. Visit Mohammed V Square, an attractive public square surrounded by French colonial architecture, and discover the impressive Hassan II Mosque, known for its monumental architecture and striking minaret.',
            'Continue to Rabat, Morocco’s capital city. Explore the historic Oudaya district, Hassan Tower and the Mausoleum of Mohammed V, which houses the tombs of King Mohammed V, King Hassan II and Prince Abdallah.',
            'The journey continues towards the Atlantic coast and the charming town of Asilah, known for its whitewashed buildings, artistic atmosphere and historic medina. Later, proceed to Tangier for your overnight stay.'
          ],
          accommodation: 'Palais Zahia or similar, Tangier.',
          meals: 'Breakfast as per the tour arrangement.',
          travel: 'Private air-conditioned road transfer through Casablanca, Rabat and Asilah to Tangier.'
        },
        {
          day: 3,
          title: 'Tangier - Chefchaouen',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'After breakfast, explore Tangier, a historic port city situated near the meeting point of the Atlantic Ocean and the Mediterranean Sea. Discover its lively medina, traditional streets and coastal atmosphere.',
            'Continue towards Chefchaouen, travelling through the scenic landscapes of the Rif Mountains. Known as the Blue Pearl of Morocco, Chefchaouen is famous for its blue-painted houses, narrow lanes and peaceful mountain setting.',
            'On arrival, enjoy time to explore the picturesque medina and its charming streets before settling into your accommodation.'
          ],
          accommodation: 'Dar Echchaouen Maison d’hôtes & Riad or similar, Chefchaouen.',
          meals: 'Breakfast as per the tour arrangement.',
          travel: 'Private road transfer from Tangier to Chefchaouen.'
        },
        {
          day: 4,
          title: 'Chefchaouen - Volubilis - Meknes - Fes',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'After breakfast, depart for Fes. En route, visit the remarkable Roman ruins of Volubilis, a UNESCO World Heritage Site renowned for its well-preserved mosaics, ancient columns and archaeological remains.',
            'Continue to Meknes, one of Morocco’s historic imperial cities. Explore its traditional medina and impressive fortified walls, which reflect the city’s important royal past.',
            'After sightseeing, continue to Fes and check in at your accommodation for the night.'
          ],
          accommodation: 'Riad Fez Mahal or similar, Fes.',
          meals: 'Breakfast as per the tour arrangement.',
          travel: 'Private road transfer via Volubilis and Meknes to Fes.'
        },
        {
          day: 5,
          title: 'Discover the Historic City of Fes',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'Spend the day discovering Fes, one of Morocco’s most fascinating imperial cities. Explore its historic medina, a maze of narrow streets, traditional markets, artisan workshops and centuries-old architecture.',
            'Experience the city’s rich cultural heritage and traditional way of life. Discover historic religious and architectural landmarks, bustling souks and the craftsmanship that has made Fes famous.',
            'After the guided exploration, enjoy some free time to experience the atmosphere of the city at your own pace.'
          ],
          accommodation: 'Riad Fez Mahal or similar, Fes.',
          meals: 'Breakfast as per the tour arrangement.',
          travel: 'Local sightseeing with a guide in Fes.'
        },
        {
          day: 6,
          title: 'Fes - Ifrane - Midelt - Merzouga',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'After breakfast, leave Fes and travel towards the Sahara region. The journey takes you through the Middle Atlas Mountains and the scenic town of Ifrane, known for its distinctive architecture and green surroundings.',
            'Continue through the changing landscapes towards Midelt, with opportunities to admire the mountain scenery along the way.',
            'Proceed towards Merzouga, the gateway to the spectacular Erg Chebbi dunes. On arrival, check in at your accommodation and enjoy the desert atmosphere.'
          ],
          accommodation: 'Riad Dar Hassan or similar, Merzouga.',
          meals: 'Breakfast as per the tour arrangement.',
          travel: 'Private road transfer from Fes to Merzouga via Ifrane and Midelt.'
        },
        {
          day: 7,
          title: 'Explore Merzouga and the Sahara Desert',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'Enjoy a day discovering the remarkable desert surroundings of Merzouga. Experience the vast dunes of Erg Chebbi and the distinctive landscapes of the Sahara.',
            'Spend time appreciating the local desert culture and the traditional way of life of the communities in this region.',
            'As the day draws to a close, enjoy the changing colours of the desert landscape before spending the night at a Berber desert camp under the open sky.'
          ],
          accommodation: 'Tiziri Desert Camp or similar, Merzouga.',
          meals: 'Breakfast and dinner as specified in the desert-camp arrangement.',
          travel: 'Local desert transfers and camp access as arranged by the tour operator.'
        },
        {
          day: 8,
          title: 'Merzouga - Tinghir - Boumalne Dades',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'Wake up early to admire the changing colours of the Sahara at sunrise. After breakfast, begin the journey west through the desert landscapes and the historic Tafilalet region.',
            'Continue towards Tinghir, a beautiful area known for its palm groves and dramatic limestone scenery. Discover the impressive Todgha Gorge, where towering rock walls rise above the river valley.',
            'Continue to Boumalne Dades, a scenic destination surrounded by rugged mountain formations and the landscapes of the Dades Valley. Check in for your overnight stay.'
          ],
          accommodation: 'Dar Blues or similar, Boumalne Dades.',
          meals: 'Breakfast and dinner as specified in the tour arrangement.',
          travel: 'Private road transfer from Merzouga through Tinghir to Boumalne Dades.'
        },
        {
          day: 9,
          title: 'Boumalne Dades - Ouarzazate - Marrakech',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'After breakfast, depart for Marrakech through Ouarzazate. Discover the city’s cinematic heritage with a visit to Atlas Studios, where visitors can learn about the region’s connection with film production.',
            'Continue to the historic Kasbah of Ait Ben Haddou, a remarkable example of traditional Moroccan earthen architecture and a UNESCO World Heritage Site. This fortified village once formed an important stop along historic caravan routes.',
            'The journey continues through the spectacular High Atlas Mountains, crossing the Tizi n’Tichka Pass before reaching Marrakech. Enjoy some free time after arrival.'
          ],
          accommodation: 'Art Place Hotel & Ryad Marrakech or similar, Marrakech.',
          meals: 'Breakfast and dinner as specified in the tour arrangement.',
          travel: 'Private road transfer through Ouarzazate and the Tizi n’Tichka mountain pass to Marrakech.'
        },
        {
          day: 10,
          title: 'Marrakech Sightseeing - Essaouira',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'Begin the day with a guided exploration of Marrakech. Visit Bahia Palace, admired for its beautiful gardens and decorative architecture, and discover the historic Saadian Tombs, a royal necropolis dating from the Saadian dynasty.',
            'Continue to Koutoubia Mosque, one of the city’s most recognisable landmarks, and explore Jemaa el-Fnaa, the lively central square known for its markets, food stalls and traditional atmosphere.',
            'After the guided sightseeing, travel to Essaouira, a charming Atlantic coastal town. On arrival, check in at your accommodation and enjoy the evening at leisure.'
          ],
          accommodation: 'Riad Mimouna or similar, Essaouira.',
          meals: 'Breakfast as per the tour arrangement.',
          travel: 'Guided sightseeing in Marrakech followed by a private road transfer to Essaouira.'
        },
        {
          day: 11,
          title: 'Essaouira - Marrakech',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'Enjoy time exploring Essaouira, a relaxed coastal town known for its fortified medina, art galleries, boutiques and traditional fishing port.',
            'Take a walk along the historic harbour, admire the traditional boats and enjoy the town’s distinctive cultural atmosphere. During the warmer months, the coastal winds also attract windsurfers and other water-sports enthusiasts.',
            'Around 2 pm, meet your tour driver for the return journey to Marrakech. On arrival, check in at your hotel and enjoy the rest of the day at leisure.'
          ],
          accommodation: 'Art Place Hotel & Ryad Marrakech or similar, Marrakech.',
          meals: 'Breakfast as per the tour arrangement.',
          travel: 'Private road transfer from Essaouira to Marrakech.'
        },
        {
          day: 12,
          title: 'Departure from Marrakech',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'Your Moroccan journey comes to an end. Enjoy breakfast at the hotel, subject to your departure schedule.',
            'At the arranged time, you will be transferred to Marrakech International Airport for your onward international flight. Take home wonderful memories of Morocco’s historic cities, mountain landscapes and Sahara Desert.'
          ],
          accommodation: 'Check-out and departure.',
          meals: 'Breakfast as per the hotel arrangement.',
          travel: 'Airport transfer from Marrakech. The source itinerary also mentions a Casablanca airport transfer; confirm the final departure airport and transfer arrangement before booking.'
        }
      ]
    }
  ],

  included: [
    'Accommodation for 11 nights.',
    'Two nights in a Berber desert camp in the Sahara Desert of Merzouga.',
    'English-speaking tour driver.',
    'Local guides in Chefchaouen, Fes and Marrakech.',
    'Breakfast throughout the tour.',
    'Dinner in the Sahara and Ouarzazate, as specified in the itinerary.',
    'Dinner and breakfast in Merzouga and Boumalne Dades, as specified in the itinerary.',
    'Entrance tickets to the sites mentioned in the itinerary.',
    'Air-conditioned modern vehicles for touring.',
    'Meet-and-assist service at the international airport.'
  ],

  includedNote: 'Meals, accommodation and services are listed according to the supplied itinerary. Confirm the exact hotel allocation, desert-camp nights and daily meal arrangements with the tour operator.',

  excluded: [
    'International airfare unless separately confirmed.',
    'Meals not specifically mentioned as included.',
    'Personal expenses, shopping and optional activities.',
    'Travel insurance.',
    'Visa fees and entry charges where applicable.',
    'Tips and gratuities.',
    'Any services not specifically mentioned in the inclusions.'
  ],

  travelInfo: [
    {
      country: 'Morocco',
      blocks: [
        {
          icon: 'wallet',
          title: 'Currency',
          body: 'The local currency is the Moroccan Dirham (MAD). Keep some local currency available for small purchases, markets and personal expenses.'
        },
        {
          icon: 'shield',
          title: 'Travel Essentials',
          body: 'Carry your passport, travel documents and booking confirmations. Comfortable walking shoes, sun protection and clothing suitable for both city visits and desert temperatures are recommended.'
        },
        {
          icon: 'stamp',
          title: 'Visa',
          body: 'Visa and entry requirements depend on your nationality. Check the latest official requirements before travelling.'
        },
        {
          icon: 'calendar',
          title: 'Best Time to Visit',
          body: 'March to May and September to November are generally pleasant periods for exploring Morocco. Desert temperatures can vary considerably between daytime and night.'
        },
        {
          icon: 'heart',
          title: 'Local Experiences',
          body: 'Explore traditional medinas, Moroccan architecture, local markets, desert landscapes and the coastal culture of Essaouira. Respect local customs when visiting religious and historic sites.'
        }
      ]
    }
  ],

  travelInfoNote: 'Seasonal guidance is general planning information. Check current local weather, entry requirements and travel arrangements before departure.',

  relatedPackageIds: [
    'morocco-desert-tangier-to-south',
    'ancient-egypt-nile-cruise',
    'egypt-nile-journey',
    'best-of-jordan'
  ]
},
{
  slug: 'ancient-egypt-nile-cruise',
  title: 'Ancient Luxury Egypt Unveiled: A Journey Through Time and the Nile Cruise',
  titleAccent: 'A Journey Through Time and the Nile Cruise',
  headingBefore: 'Discover',
  headingAccent: 'Egypt',
  eyebrow: 'EGYPT · HISTORY · CULTURE · NILE CRUISE',
  durationDays: 12,
  nights: 11,
  countries: 1,
  price: 300000,
  priceNote: 'Price on request',
  bestTime: 'October to April is generally more comfortable for sightseeing in Egypt.',
  heroImage: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
  heroAlt: 'Ancient Egyptian pyramids and desert landscape',

  overview: [
    'Discover the timeless wonders of Egypt on a 12-day journey through ancient monuments, historic cities and the legendary River Nile.',
    'Begin in Cairo and explore the Giza Pyramids, Sphinx, Egyptian Museum and the lively Khan El Khalili Bazaar before travelling south to Luxor.',
    'Visit Dendera, the Valley of the Kings, Temple of Hatshepsut, Karnak and Luxor Temple. Continue along the Nile by cruise, discovering Edfu, Kom Ombo and Aswan, with an excursion to the magnificent Abu Simbel temples.'
  ],

  highlights: [
    {
      icon: 'heritage',
      value: 'Giza Pyramids',
      label: 'Ancient Wonders',
      note: 'Discover the iconic pyramids and the Great Sphinx, among Egypt’s most celebrated ancient monuments.'
    },
    {
      icon: 'heritage',
      value: 'Valley of the Kings',
      label: 'Royal History',
      note: 'Explore the ancient royal burial grounds on Luxor’s West Bank.'
    },
    {
      icon: 'heritage',
      value: 'Karnak and Luxor',
      label: 'Temple Heritage',
      note: 'Discover monumental temple complexes that reflect the power and history of ancient Egypt.'
    },
    {
      icon: 'days',
      value: 'Nile Cruise',
      label: 'River Journey',
      note: 'Travel along the Nile and enjoy the landscapes and historic riverside destinations.'
    },
    {
      icon: 'heritage',
      value: 'Abu Simbel',
      label: 'Monumental Temples',
      note: 'Visit the extraordinary rock-cut temples built during the reign of Ramesses II.'
    },
    {
      icon: 'cities',
      value: 'Aswan',
      label: 'Nile Landscapes',
      note: 'Discover Philae Temple, the High Dam and the unfinished obelisk.'
    }
  ],

  summary: [
    {
      days: 'Day 1',
      country: 'Egypt',
      places: 'Cairo',
      stay: 'Cairo hotel'
    },
    {
      days: 'Day 2',
      country: 'Egypt',
      places: 'Cairo - Giza',
      stay: 'Cairo hotel'
    },
    {
      days: 'Day 3',
      country: 'Egypt',
      places: 'Cairo - Luxor',
      stay: 'Luxor hotel'
    },
    {
      days: 'Day 4',
      country: 'Egypt',
      places: 'Dendera - Luxor',
      stay: 'Luxor hotel'
    },
    {
      days: 'Day 5',
      country: 'Egypt',
      places: 'Luxor West Bank',
      stay: 'Nile cruise'
    },
    {
      days: 'Day 6',
      country: 'Egypt',
      places: 'Edfu - Kom Ombo',
      stay: 'Nile cruise'
    },
    {
      days: 'Day 7',
      country: 'Egypt',
      places: 'Aswan',
      stay: 'Nile cruise'
    },
    {
      days: 'Day 8',
      country: 'Egypt',
      places: 'Abu Simbel - Aswan',
      stay: 'Nile cruise'
    },
    {
      days: 'Day 9',
      country: 'Egypt',
      places: 'Aswan - Cairo',
      stay: 'Cairo hotel'
    },
    {
      days: 'Day 10',
      country: 'Egypt',
      places: 'Cairo',
      stay: 'Cairo hotel'
    },
    {
      days: 'Day 11',
      country: 'Egypt',
      places: 'Giza - Cairo',
      stay: 'Cairo hotel'
    },
    {
      days: 'Day 12',
      country: 'Egypt',
      places: 'Cairo',
      stay: 'Departure'
    }
  ],

  routeStops: [
    {
      label: 'Cairo',
      country: 'Egypt',
      dayRange: 'Days 1–3, 9–12',
      coords: [30.0444, 31.2357]
    },
    {
      label: 'Giza',
      country: 'Egypt',
      dayRange: 'Days 2 and 11',
      coords: [29.9792, 31.1342]
    },
    {
      label: 'Luxor',
      country: 'Egypt',
      dayRange: 'Days 3–5',
      coords: [25.6872, 32.6396]
    },
    {
      label: 'Dendera',
      country: 'Egypt',
      dayRange: 'Day 4',
      coords: [26.1417, 32.67]
    },
    {
      label: 'Edfu',
      country: 'Egypt',
      dayRange: 'Day 6',
      coords: [24.978, 32.8732]
    },
    {
      label: 'Kom Ombo',
      country: 'Egypt',
      dayRange: 'Day 6',
      coords: [24.4521, 32.9278]
    },
    {
      label: 'Aswan',
      country: 'Egypt',
      dayRange: 'Days 7–9',
      coords: [24.0889, 32.8998]
    },
    {
      label: 'Abu Simbel',
      country: 'Egypt',
      dayRange: 'Day 8',
      coords: [22.3372, 31.6258]
    }
  ],

  routeTitle: 'Discover the Wonders of Ancient Egypt',
  routeDescription: 'Follow the Nile from Cairo and Giza to Luxor and Aswan, discovering ancient temples, royal tombs and historic monuments along the way.',
  routeNote: 'Route-stop coordinates are approximate city or landmark reference points for map display. Actual travel arrangements and cruise sailing schedules should be confirmed with the supplier.',

  chapters: [
    {
      id: 'ancient-egypt-nile-cruise',
      country: 'Egypt',
      dayRange: 'Days 1–12',
      image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
      imageAlt: 'Ancient Egyptian pyramids and desert landscape',
      intro: 'Journey through the extraordinary history of Egypt, from the pyramids and museums of Cairo to the temples of Luxor and the unforgettable scenery of the Nile.',
      days: [
        {
          day: 1,
          title: 'Arrival in Cairo',
          image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
          paragraphs: [
            'Welcome to Egypt, the land of the pharaohs. Upon arrival at Cairo International Airport, you will be welcomed by a local representative and assisted with your transfer to the hotel.',
            'After check-in, take some time to relax and settle in. In the early evening, meet your Tour Manager and fellow travellers before enjoying a welcome dinner at a local Egyptian restaurant.'
          ],
          accommodation: 'Cairo Marriott & Omar Khayyam Casino or similar, subject to confirmation.',
          meals: 'Welcome dinner.',
          travel: 'Airport meet-and-assist service and private transfer to the hotel.'
        },
        {
          day: 2,
          title: 'Discover Cairo and Giza',
          image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
          paragraphs: [
            'After breakfast, explore the remarkable Giza Plateau, home to the Great Pyramid of Khufu, the pyramids of Khafre and Menkaure, and the legendary Great Sphinx.',
            'Continue discovering Egypt’s ancient heritage and learn about the craftsmanship and history behind these extraordinary monuments.',
            'Later, visit a traditional papyrus centre and enjoy time exploring the local atmosphere of Cairo before returning to your hotel.'
          ],
          accommodation: 'Cairo hotel, property to be confirmed.',
          meals: 'Breakfast and other meals as per the confirmed tour arrangement.',
          travel: 'Guided sightseeing and road transfers around Cairo and Giza.'
        },
        {
          day: 3,
          title: 'Cairo - Luxor',
          image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
          paragraphs: [
            'After breakfast, transfer to the airport for your domestic flight to Luxor, an extraordinary destination often described as the world’s greatest open-air museum.',
            'On arrival, meet your local representative and transfer to your hotel. Depending on the arrival schedule, enjoy some time at leisure or begin exploring the city’s historic surroundings.',
            'Prepare for the next stage of your Egyptian journey as you discover the magnificent temples and monuments of ancient Thebes.'
          ],
          accommodation: 'Luxor hotel, property to be confirmed.',
          meals: 'Breakfast and meals as per the confirmed flight and hotel arrangement.',
          travel: 'Transfer to Cairo Airport, domestic flight to Luxor and arrival transfer.'
        },
        {
          day: 4,
          title: 'Dendera Temple and Luxor',
          image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
          paragraphs: [
            'Today, discover the magnificent Temple of Hathor at Dendera, one of Egypt’s best-preserved ancient temple complexes. Admire its detailed reliefs, impressive columns and beautifully decorated ceilings.',
            'Explore the temple grounds and learn about the religious traditions and astronomical symbolism associated with this important ancient sanctuary.',
            'Return to Luxor and enjoy the rest of the day at leisure, or continue exploring the city’s historic surroundings.'
          ],
          accommodation: 'Luxor hotel, property to be confirmed.',
          meals: 'Breakfast and other meals as per the confirmed tour arrangement.',
          travel: 'Excursion by road between Luxor and Dendera.'
        },
        {
          day: 5,
          title: 'Luxor West Bank and Nile Cruise',
          image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
          paragraphs: [
            'After breakfast, explore the West Bank of Luxor, beginning with the famous Valley of the Kings. This ancient royal burial ground contains the tombs of many New Kingdom pharaohs.',
            'Continue to the magnificent Temple of Hatshepsut, dedicated to one of Egypt’s most remarkable female rulers. Stop at the Colossi of Memnon, two monumental statues that have stood guard over the Theban necropolis for centuries.',
            'Later, transfer to your Nile cruise vessel and complete the embarkation formalities. Enjoy the facilities on board and prepare for the river journey ahead.'
          ],
          accommodation: 'Nile cruise vessel, cabin category and vessel to be confirmed.',
          meals: 'Meals as specified in the cruise package.',
          travel: 'Guided West Bank sightseeing and transfer to the Nile cruise.'
        },
        {
          day: 6,
          title: 'Edfu and Kom Ombo Temples',
          image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
          paragraphs: [
            'Continue your journey along the Nile, enjoying views of riverside villages, agricultural landscapes and traditional Egyptian life.',
            'Visit the Temple of Edfu, dedicated to the falcon-headed god Horus. This remarkably preserved temple offers an impressive glimpse into ancient Egyptian religious architecture.',
            'Continue to Kom Ombo and explore its unusual double temple, dedicated to Sobek, the crocodile god, and Horus the Elder. Return to the cruise vessel and enjoy the journey along the river.'
          ],
          accommodation: 'Nile cruise vessel, cabin category and vessel to be confirmed.',
          meals: 'Meals on board as per the cruise arrangement.',
          travel: 'Nile cruise sailing with organised shore excursions to Edfu and Kom Ombo.'
        },
        {
          day: 7,
          title: 'Arrive in Aswan',
          image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
          paragraphs: [
            'Arrive in Aswan, a beautiful southern Egyptian city known for its tranquil Nile scenery and rich Nubian heritage.',
            'Discover the impressive High Dam, an important modern engineering achievement that transformed the region’s water management and electricity supply.',
            'Continue to the Unfinished Obelisk, which offers an insight into the techniques used by ancient Egyptian stone workers. Visit Philae Temple, dedicated to the goddess Isis, set on an island surrounded by the waters of the Nile.'
          ],
          accommodation: 'Nile cruise vessel, cabin category and vessel to be confirmed.',
          meals: 'Meals on board as per the cruise arrangement.',
          travel: 'Cruise arrival and guided sightseeing around Aswan.'
        },
        {
          day: 8,
          title: 'Excursion to Abu Simbel',
          image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
          paragraphs: [
            'Set out on an excursion from Aswan to Abu Simbel, home to two extraordinary rock-cut temples commissioned by Pharaoh Ramesses II.',
            'Admire the monumental seated statues at the entrance to the Great Temple and discover the smaller temple dedicated to Queen Nefertari. Learn about the temples’ history and their remarkable relocation project to protect them from the rising waters of Lake Nasser.',
            'After exploring Abu Simbel, return to Aswan and enjoy the remaining time at leisure or on board your cruise vessel.'
          ],
          accommodation: 'Nile cruise vessel, cabin category and vessel to be confirmed.',
          meals: 'Meals as per the cruise and excursion arrangement.',
          travel: 'Excursion by road between Aswan and Abu Simbel, subject to the confirmed tour schedule.'
        },
        {
          day: 9,
          title: 'Aswan - Cairo',
          image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
          paragraphs: [
            'After breakfast, disembark from your Nile cruise and transfer to Aswan Airport for your domestic flight back to Cairo.',
            'On arrival, meet your representative and transfer to your hotel. The remainder of the day is available to relax or explore the city independently.',
            'Enjoy the contrast between the calm Nile landscapes of southern Egypt and the energetic atmosphere of the capital.'
          ],
          accommodation: 'Cairo hotel, property to be confirmed.',
          meals: 'Breakfast and meals as per the confirmed flight and hotel arrangement.',
          travel: 'Cruise disembarkation, airport transfer, domestic flight to Cairo and hotel transfer.'
        },
        {
          day: 10,
          title: 'Explore Cairo and Its Historic Markets',
          image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
          paragraphs: [
            'Spend the day discovering more of Cairo’s cultural heritage. Visit the Egyptian Museum and explore its remarkable collection of ancient artefacts, statues and treasures from Egypt’s long history.',
            'Continue to Khan El Khalili Bazaar, one of Cairo’s best-known traditional markets. Wander through its narrow lanes filled with handicrafts, souvenirs, spices and local products.',
            'You may also visit a traditional perfume factory and cotton shop, as listed in the tour sightseeing programme.'
          ],
          accommodation: 'Cairo hotel, property to be confirmed.',
          meals: 'Breakfast and other meals as per the confirmed tour arrangement.',
          travel: 'Guided sightseeing and local road transfers around Cairo.'
        },
        {
          day: 11,
          title: 'Giza and the Wonders of Ancient Egypt',
          image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
          paragraphs: [
            'Continue exploring the Giza region and the extraordinary monuments that define Egypt’s ancient civilisation.',
            'Enjoy further time around the pyramids and the Great Sphinx, taking in the scale and remarkable history of these world-famous landmarks.',
            'Return to Cairo after sightseeing and enjoy your final evening in Egypt.'
          ],
          accommodation: 'Cairo hotel, property to be confirmed.',
          meals: 'Breakfast and other meals as per the confirmed tour arrangement.',
          travel: 'Road transfers between Cairo and Giza.'
        },
        {
          day: 12,
          title: 'Departure from Cairo',
          image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
          paragraphs: [
            'Enjoy breakfast at your hotel and take some time to prepare for departure.',
            'At the scheduled time, meet your representative for the transfer to Cairo International Airport. Your journey through the ancient wonders of Egypt comes to an end, leaving you with memories of its pyramids, temples, historic cities and the River Nile.'
          ],
          accommodation: 'Check-out and departure.',
          meals: 'Breakfast as per the hotel arrangement.',
          travel: 'Transfer to Cairo International Airport for your onward flight.'
        }
      ]
    }
  ],

  included: [
    'Airport meet-and-assist service as specified in the itinerary.',
    'Hotel accommodation in Cairo and Luxor, subject to confirmation.',
    'Nile cruise accommodation for the scheduled cruise nights, subject to vessel confirmation.',
    'Domestic flights between Cairo and Luxor and between Aswan and Cairo, as specified in the itinerary.',
    'Transfers between airports, hotels, cruise vessel and sightseeing locations as per the confirmed programme.',
    'Sightseeing visits to the Giza Pyramids and Sphinx, Egyptian Museum, Philae Temple, High Dam, Unfinished Obelisk, Valley of the Kings, Temple of Hatshepsut, Colossi of Memnon, Karnak and Luxor temples, Edfu Temple, Kom Ombo Temple and Abu Simbel, subject to final confirmation.',
    'Meals specifically included in the confirmed hotel, cruise and tour arrangements.'
  ],

  includedNote: 'The itinerary lists the sightseeing programme and selected cruise services. Confirm the exact hotel names, cruise vessel, cabin category, domestic flight baggage allowance, entrance tickets and meal plan with the supplier before publishing final inclusions.',

  excluded: [
    'International airfare unless separately confirmed.',
    'Visa fees and entry charges unless specifically included.',
    'Travel insurance.',
    'Personal expenses, shopping and optional activities.',
    'Meals and drinks not specified as included.',
    'Tips and gratuities.',
    'Additional entrance fees or activities not listed in the confirmed programme.',
    'Any service not specifically mentioned in the inclusions.'
  ],

  travelInfo: [
    {
      country: 'Egypt',
      blocks: [
        {
          icon: 'wallet',
          title: 'Currency',
          body: 'The local currency is the Egyptian Pound (EGP). Carry some local currency for small purchases, tips and personal expenses. Card acceptance varies by location.'
        },
        {
          icon: 'shield',
          title: 'Travel Essentials',
          body: 'Carry your passport, travel documents and booking confirmations. Comfortable walking shoes, sun protection, a hat and light clothing are useful for sightseeing. Bring modest clothing for visits to religious sites.'
        },
        {
          icon: 'stamp',
          title: 'Visa',
          body: 'Entry and visa requirements depend on your nationality. Check the latest official Egyptian entry requirements before departure.'
        },
        {
          icon: 'calendar',
          title: 'Best Time to Visit',
          body: 'October to April is generally a comfortable period for exploring Egypt. Summer temperatures can be very high, particularly in Luxor and Aswan.'
        },
        {
          icon: 'heart',
          title: 'Local Experiences',
          body: 'Discover Egypt’s ancient temples, traditional markets, Nubian culture and Nile landscapes. Respect local customs and follow guidance when visiting historic and religious sites.'
        }
      ]
    }
  ],

  travelInfoNote: 'Travel information is provided as general planning guidance. Check current entry requirements, local conditions, cruise schedules and sightseeing arrangements before departure.',

  relatedPackageIds: [
    'egypt-nile-journey',
    'best-of-jordan',
    'morocco-imperial-cities-desert',
    'turkey-in-depth'
  ]
},
{
  slug: 'egypt-nile-journey',
  title: 'Egypt: Cairo, Luxor, Edfu and Aswan Journey',
  titleAccent: 'Cairo, Luxor, Edfu and Aswan Journey',
  headingBefore: 'Discover',
  headingAccent: 'Egypt',
  eyebrow: 'EGYPT · CULTURE · HISTORY · NILE DISCOVERY',
  durationDays: 12,
  nights: 11,
  countries: 1,
  price: 175555,
  priceNote: 'INR 1,75,555 per person; confirm current pricing with the supplier.',
  bestTime: 'October to April is generally more comfortable for sightseeing in Egypt.',
  heroImage: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
  heroAlt: 'The ancient pyramids of Egypt',

  overview: [
    'Follow the Nile corridor through Egypt on a 12-day journey connecting Cairo, Luxor, Dendera, Edfu, Aswan and Kom Ombo.',
    'Explore ancient temples, historic monuments and traditional Egyptian experiences while travelling along the legendary Nile.',
    'Discover Cairo’s cultural landmarks before returning to the capital for your final sightseeing and departure.'
  ],

  highlights: [
    {
      icon: 'heritage',
      value: 'Cairo',
      label: 'Historic Capital',
      note: 'Explore the historic landmarks and cultural attractions of Egypt’s capital.'
    },
    {
      icon: 'heritage',
      value: 'Karnak Temple',
      label: 'Ancient Heritage',
      note: 'Discover the monumental temple complex and its famous Hypostyle Hall.'
    },
    {
      icon: 'heritage',
      value: 'Dendera Temple',
      label: 'Temple Visit',
      note: 'Visit the Temple of Hathor, one of Egypt’s best-preserved ancient temples.'
    },
    {
      icon: 'cities',
      value: 'Nile Cruise',
      label: 'River Journey',
      note: 'Travel along the Nile and experience Egypt’s riverside landscapes.'
    },
    {
      icon: 'heritage',
      value: 'Philae Temple',
      label: 'Island Heritage',
      note: 'Explore the Temple of Isis on the island of Philae near Aswan.'
    },
    {
      icon: 'heritage',
      value: 'Valley of the Kings',
      label: 'Royal History',
      note: 'Discover the ancient royal burial grounds on Luxor’s West Bank.'
    }
  ],

  summary: [
    {
      days: 'Day 1',
      country: 'Egypt',
      places: 'Cairo',
      stay: 'Cairo hotel'
    },
    {
      days: 'Day 2',
      country: 'Egypt',
      places: 'Cairo - Luxor',
      stay: 'Nile cruise'
    },
    {
      days: 'Day 3',
      country: 'Egypt',
      places: 'Dendera - Edfu',
      stay: 'Nile cruise'
    },
    {
      days: 'Day 4',
      country: 'Egypt',
      places: 'Edfu - Kom Ombo - Aswan',
      stay: 'Nile cruise'
    },
    {
      days: 'Day 5',
      country: 'Egypt',
      places: 'Aswan',
      stay: 'Nile cruise'
    },
    {
      days: 'Day 6',
      country: 'Egypt',
      places: 'Aswan',
      stay: 'Nile cruise'
    },
    {
      days: 'Day 7',
      country: 'Egypt',
      places: 'Aswan - Kom Ombo',
      stay: 'Nile cruise'
    },
    {
      days: 'Day 8',
      country: 'Egypt',
      places: 'Kom Ombo - Luxor',
      stay: 'Nile cruise'
    },
    {
      days: 'Day 9',
      country: 'Egypt',
      places: 'Luxor - Cairo',
      stay: 'Cairo hotel'
    },
    {
      days: 'Day 10',
      country: 'Egypt',
      places: 'Cairo',
      stay: 'Cairo hotel'
    },
    {
      days: 'Day 11',
      country: 'Egypt',
      places: 'Cairo',
      stay: 'Cairo hotel'
    },
    {
      days: 'Day 12',
      country: 'Egypt',
      places: 'Cairo',
      stay: 'Departure'
    }
  ],

  routeStops: [
    {
      label: 'Cairo',
      country: 'Egypt',
      dayRange: 'Days 1, 10–12',
      coords: [30.0444, 31.2357]
    },
    {
      label: 'Luxor',
      country: 'Egypt',
      dayRange: 'Days 2, 8–9',
      coords: [25.6872, 32.6396]
    },
    {
      label: 'Dendera',
      country: 'Egypt',
      dayRange: 'Day 3',
      coords: [26.1417, 32.67]
    },
    {
      label: 'Edfu',
      country: 'Egypt',
      dayRange: 'Days 3–4',
      coords: [24.978, 32.8732]
    },
    {
      label: 'Kom Ombo',
      country: 'Egypt',
      dayRange: 'Days 4, 7',
      coords: [24.4521, 32.9278]
    },
    {
      label: 'Aswan',
      country: 'Egypt',
      dayRange: 'Days 4–7',
      coords: [24.0889, 32.8998]
    }
  ],

  routeTitle: 'A Journey Through Egypt',
  routeDescription: 'Travel from Cairo to Luxor and follow the Nile through Dendera, Edfu, Kom Ombo and Aswan before returning to Cairo.',
  routeNote: 'Route-stop coordinates are approximate city or landmark reference points added for map display. Confirm transport connections and exact stop locations before publishing.',

  chapters: [
    {
      id: 'egypt-nile-journey',
      country: 'Egypt',
      dayRange: 'Days 1–12',
      image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
      imageAlt: 'Ancient Egyptian pyramids',
      intro: 'Discover Egypt’s ancient heritage and Nile landscapes on a journey through Cairo, Luxor, Dendera, Edfu, Kom Ombo and Aswan.',
      days: [
        {
          day: 1,
          title: 'Arrival in Cairo',
          image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
          paragraphs: [
            'Welcome to the timeless land of the pharaohs. On arrival at Cairo Airport, you will be transferred to your hotel. Take time to unwind and explore the hotel facilities after your journey.',
            'Later, meet your Travel Director and fellow travellers over a welcome drink and prepare for the Egyptian adventure ahead.',
            'Accommodation: Cairo Marriott & Omar Khayyam Casino, as listed in the itinerary.'
          ],
          accommodation: 'Cairo Marriott & Omar Khayyam Casino, subject to supplier confirmation.',
          meals: 'Meals not specified for this day; confirm with the supplier.',
          travel: 'Airport arrival transfer to the hotel.'
        },
        {
          day: 2,
          title: 'Cairo to Luxor',
          image: 'https://images.pexels.com/photos/1790316/pexels-photo-1790316.jpeg',
          paragraphs: [
            'Fly from Cairo to Luxor in the morning. Begin your sightseeing with a visit to the enormous Karnak Temple complex. Walk through the avenue of ram-headed sphinxes and admire the impressive columns of the Hypostyle Hall.',
            'Later, transfer to your Nile cruise ship, which will be your accommodation for the coming days. After lunch on board, visit Luxor Museum and discover its collection of ancient Egyptian artefacts.',
            'Return to the ship for dinner and an evening at leisure.',
            'Accommodation: MS Medea or MS Miriam, or similar, as listed in the itinerary.',
            'Activities: Karnak Temple complex, Avenue of Sphinxes, Hypostyle Hall and Luxor Museum.'
          ],
          accommodation: 'Nile cruise: MS Medea or MS Miriam, or similar, subject to confirmation.',
          meals: 'Lunch and dinner arrangements to be confirmed with the cruise supplier.',
          travel: 'Flight from Cairo to Luxor and transfer to the cruise ship.'
        },
        {
          day: 3,
          title: 'Dendera to Edfu',
          image: 'https://images.pexels.com/photos/161401/felucca-nile-egypt-water-161401.jpeg',
          paragraphs: [
            'Begin the day with a visit to the Temple of Hathor at Dendera. This remarkably preserved temple is known for its detailed decorations and historical depictions, including Cleopatra and her son Caesarion.',
            'After the visit, return to your cruise ship around lunchtime. Continue along the Nile and pass through the Esna Lock as the ship makes its way towards Edfu.',
            'Enjoy the river scenery and the relaxed atmosphere on board.',
            'Accommodation: MS Medea or MS Miriam, or similar.',
            'Activities: Visit the Temple of Hathor at Dendera and cruise through the Esna Lock.'
          ],
          accommodation: 'Nile cruise: MS Medea or MS Miriam, or similar, subject to confirmation.',
          meals: 'Meals not individually specified; confirm the cruise meal plan.',
          travel: 'Nile cruise journey through the Esna Lock towards Edfu.'
        },
        {
          day: 4,
          title: 'Edfu to Aswan',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'Enjoy breakfast on board as your cruise continues along the Nile towards Kom Ombo and Aswan. The region is known for its remarkable archaeological heritage and its connection to ancient Egyptian civilisation.',
            'Discover the Philae Temple complex and the Temple of Isis. The day also includes an Egyptian cooking demonstration or tea with the Captain as part of the listed Insight Choice experience.',
            'In the evening, enjoy an Egyptian dinner and a traditional galabeya party on board.',
            'Accommodation: MS Medea or MS Miriam, or similar.',
            'Activities: Nile cruise, Kom Ombo route, Aswan, Philae Temple complex and Egyptian cultural experience.'
          ],
          accommodation: 'Nile cruise: MS Medea or MS Miriam, or similar, subject to confirmation.',
          meals: 'Egyptian dinner is mentioned in the itinerary; confirm other meals with the cruise supplier.',
          travel: 'Nile cruise from Edfu towards Kom Ombo and Aswan.'
        },
        {
          day: 5,
          title: 'Discover Aswan',
          image: 'https://images.pexels.com/photos/1009991/pexels-photo-1009991.jpeg',
          paragraphs: [
            'Explore some of Aswan’s important landmarks, beginning with a visit to the High Dam and the granite quarries, where you can see the enormous unfinished obelisk.',
            'Travel by motorboat to the Temple of Isis on Philae Island. Learn about the stories of Isis and Hathor and the ancient significance of the Nile through the planned cultural presentation.',
            'The remainder of the day is free to relax and enjoy the facilities on your cruise ship.',
            'Accommodation: MS Medea or MS Miriam, or similar.',
            'Activities: Aswan High Dam, granite quarries, unfinished obelisk and Philae Temple.'
          ],
          accommodation: 'Nile cruise: MS Medea or MS Miriam, or similar, subject to confirmation.',
          meals: 'Meals not individually specified; confirm the cruise meal plan.',
          travel: 'Local sightseeing transfers and motorboat transfer to Philae Island.'
        },
        {
          day: 6,
          title: 'Aswan and Nile Felucca Experience',
          image: 'https://images.pexels.com/photos/161401/felucca-nile-egypt-water-161401.jpeg',
          paragraphs: [
            'Experience the Nile from a traditional felucca sailing boat. Meet a local sailor and learn about the history and techniques behind navigating this traditional vessel.',
            'Continue with a visit to a local women’s cooperative. Discover how discarded materials are transformed into handicrafts and learn about the community initiative supporting local women.',
            'As the day draws to a close, enjoy high tea at the historic Old Cataract Hotel. Later, experience the Sound and Light Show at Philae Island, where the illuminated temple provides a dramatic setting for stories of ancient Egypt.',
            'Accommodation: MS Medea or MS Miriam, or similar.',
            'Activities: Traditional felucca sailing, women’s cooperative visit, Old Cataract Hotel high tea and Philae Sound and Light Show.'
          ],
          accommodation: 'Nile cruise: MS Medea or MS Miriam, or similar, subject to confirmation.',
          meals: 'High tea is mentioned in the itinerary; confirm other meals with the cruise supplier.',
          travel: 'Traditional felucca sailing and local transfers in Aswan.'
        },
        {
          day: 7,
          title: 'Aswan to Kom Ombo',
          image: 'https://images.pexels.com/photos/1790316/pexels-photo-1790316.jpeg',
          paragraphs: [
            'Enjoy a relaxed morning in Aswan. An optional excursion to Abu Simbel may be available, offering the opportunity to see the monumental temples overlooking Lake Nasser: the Great Temple of Ramesses II and the Temple of Hathor.',
            'Later, sail towards Kom Ombo and visit Egypt’s distinctive double temple. Dedicated to the crocodile-headed Sobek and the falcon-headed Horus the Elder, the complex offers a fascinating insight into ancient Egyptian religious traditions.',
            'Return to your cruise ship after the visit.',
            'Accommodation: MS Medea or MS Miriam, or similar.',
            'Activities: Kom Ombo double temple and optional Abu Simbel excursion.'
          ],
          accommodation: 'Nile cruise: MS Medea or MS Miriam, or similar, subject to confirmation.',
          meals: 'Meals not individually specified; confirm the cruise meal plan.',
          travel: 'Nile cruise towards Kom Ombo. Abu Simbel is described as an optional excursion.'
        },
        {
          day: 8,
          title: 'Kom Ombo to Luxor',
          image: 'https://images.pexels.com/photos/3889742/pexels-photo-3889742.jpeg',
          paragraphs: [
            'Continue your Nile cruise towards Luxor. Spend time enjoying the views from the ship and watching everyday life unfold along the riverbanks.',
            'In the evening, visit Luxor Temple, an important monument located close to the Nile. Explore its historic architecture and atmospheric surroundings before returning to the ship.',
            'Accommodation: MS Medea or MS Miriam, or similar.',
            'Activities: Nile cruise and visit to Luxor Temple.'
          ],
          accommodation: 'Nile cruise: MS Medea or MS Miriam, or similar, subject to confirmation.',
          meals: 'Meals not individually specified; confirm the cruise meal plan.',
          travel: 'Nile cruise from Kom Ombo towards Luxor and local sightseeing transfer.'
        },
        {
          day: 9,
          title: 'Luxor West Bank and Return to Cairo',
          image: 'https://images.pexels.com/photos/161401/pexels-photo-161401.jpeg',
          paragraphs: [
            'Disembark from your cruise and travel to the West Bank of the Nile. Visit the Temple of Hatshepsut and explore the Valley of the Kings, the historic burial ground of many Egyptian pharaohs.',
            'Continue to the village of Geziret Bahirat for a community visit. Meet local residents and share bread with the Bahirat family while learning about everyday life in the area.',
            'Later, transfer to the airport for your return flight to Cairo.',
            'Accommodation: Cairo Marriott & Omar Khayyam Casino, as listed in the itinerary.',
            'Activities: Temple of Hatshepsut, Valley of the Kings and Geziret Bahirat village visit.'
          ],
          accommodation: 'Cairo Marriott & Omar Khayyam Casino, subject to supplier confirmation.',
          meals: 'Meals not individually specified; confirm with the supplier.',
          travel: 'West Bank sightseeing, transfer to Luxor Airport and flight to Cairo.'
        },
        {
          day: 10,
          title: 'Cairo Citadel and Grand Egyptian Museum',
          image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
          paragraphs: [
            'Begin the day with a visit to the Citadel of Cairo, which offers sweeping views across the city. Explore the Alabaster Mosque, also known as the Great Mosque of Muhammad Ali Pasha, an important landmark in Egypt’s capital.',
            'Continue to the Grand Egyptian Museum and discover its extensive collection of ancient artefacts. The itinerary highlights the treasures of Tutankhamun, the statue of Ramses II and the solar barque.',
            'Accommodation: Cairo Marriott & Omar Khayyam Casino, as listed in the itinerary.',
            'Activities: Cairo Citadel, Alabaster Mosque and Grand Egyptian Museum.'
          ],
          accommodation: 'Cairo Marriott & Omar Khayyam Casino, subject to supplier confirmation.',
          meals: 'Meals not specified for this day; confirm with the supplier.',
          travel: 'Local sightseeing transfers in Cairo.'
        },
        {
          day: 11,
          title: 'Cairo',
          image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
          paragraphs: [
            'Enjoy another day in Cairo. Use the time to explore the city at your own pace, revisit a favourite landmark or discover its markets and neighbourhoods.',
            'The day’s exact sightseeing programme and included visits should be confirmed with the tour operator.',
            'Accommodation: Cairo hotel, to be confirmed.'
          ],
          accommodation: 'Cairo hotel; confirm the property with the supplier.',
          meals: 'Meals not specified for this day; confirm with the supplier.',
          travel: 'Local transfers and sightseeing arrangements to be confirmed.'
        },
        {
          day: 12,
          title: 'Departure from Cairo',
          image: 'https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg',
          paragraphs: [
            'Enjoy breakfast at the hotel, subject to your departure schedule. At the appropriate time, transfer to Cairo International Airport for your onward journey.',
            'Your Egyptian journey concludes with memories of ancient temples, the Nile and the historic landmarks of Cairo.',
            'Departure transfer and flight arrangements are subject to final supplier confirmation.'
          ],
          accommodation: 'No overnight accommodation; departure day.',
          meals: 'Breakfast subject to hotel and booking confirmation.',
          travel: 'Transfer to Cairo International Airport.'
        }
      ]
    }
  ],

  included: [
    'Accommodation in Cairo as listed in the itinerary, subject to confirmation.',
    'Nile cruise accommodation as listed, subject to confirmation of vessel and cabin category.',
    'English-speaking tour manager and Egyptologist/tour guide, as specified in the supplier confirmation.',
    'Airport and sightseeing transfers as listed.',
    'Air-conditioned modern touring vehicle.',
    'Meals and entrance fees only as specified in the final supplier confirmation.'
  ],

  includedNote: 'Confirm the final hotel list, cruise vessel, cabin category, meals, entrance fees, flights and transfers with the supplier before publishing or confirming a booking.',

  excluded: [
    'International airfare unless separately confirmed.',
    'Optional excursions, including the Abu Simbel excursion, unless confirmed as included.',
    'Meals, drinks, tips and personal expenses not listed as included.',
    'Travel insurance and visa charges unless confirmed.',
    'Any service not specifically listed in the final supplier confirmation.'
  ],

  travelInfo: [
    {
      country: 'Egypt',
      blocks: [
        {
          icon: 'wallet',
          title: 'Currency',
          body: 'The local currency is the Egyptian Pound (EGP). Carry a suitable payment method and some local currency for personal expenses.'
        },
        {
          icon: 'shield',
          title: 'Travel Essentials',
          body: 'Carry your passport, booking confirmations and travel documents. Pack comfortable walking shoes, sun protection and clothing suited to warm weather and temple visits.'
        },
        {
          icon: 'stamp',
          title: 'Visa',
          body: 'Visa and entry requirements depend on your nationality and travel route. Check current official requirements before departure.'
        },
        {
          icon: 'calendar',
          title: 'Best Time to Visit',
          body: 'October to April is generally more comfortable for sightseeing in Egypt. Summer temperatures can be very high, particularly in southern Egypt.'
        },
        {
          icon: 'heart',
          title: 'Local Experiences',
          body: 'Experience Egyptian history and culture through temple visits, traditional felucca sailing, local community encounters and a journey along the Nile.'
        }
      ]
    }
  ],

  travelInfoNote: 'Seasonal guidance and general travel information are provided for planning context. Check current local conditions and official travel advice before departure.',

  relatedPackageIds: [
    'ancient-egypt-nile-cruise',
    'best-of-jordan',
    'turkey-in-depth'
  ]
},
{
  slug: 'best-of-jordan',
  title: 'Best of Jordan: Amman, Petra, Wadi Rum and the Dead Sea',
  titleAccent: 'Amman, Petra, Wadi Rum and the Dead Sea',
  headingBefore: 'Discover',
  headingAccent: 'Jordan',
  eyebrow: 'JORDAN · CULTURE · NATURE · DISCOVERY',
  durationDays: 8,
  nights: 7,
  countries: 1,
  price: 195000,
  priceNote: 'INR 1,95,000 per person for 7 nights / 8 days',
  bestTime: 'March to May and September to November are generally pleasant for Jordan.',
  heroImage: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
  heroAlt: 'Jordanian desert and sandstone landscape',

  overview: [
    "Explore Jordan's historic cities and desert landscapes, from Amman's ancient layers to Petra, Wadi Rum and the Dead Sea.",
    "Discover Jerash with a local guide, connect with local community initiatives and hike the Shaq Al-Reesh Trail in Dana Nature Reserve.",
    "Approach Petra by its quieter backdoor route, enjoy a Bedouin-led 4x4 experience in Wadi Rum and relax by the Dead Sea."
  ],

  highlights: [
    {
      icon: 'heritage',
      value: 'Amman and Jerash',
      label: 'Ancient History',
      note: "Explore Amman's historic landmarks and the impressive Roman ruins of Jerash."
    },
    {
      icon: 'mountain',
      value: 'Dana Nature Reserve',
      label: 'Scenic Hike',
      note: 'Walk the Shaq Al-Reesh Trail through rocky canyons and wide valley landscapes.'
    },
    {
      icon: 'heritage',
      value: 'Petra Backdoor Hike',
      label: 'World Heritage',
      note: 'Approach the rose-red city through a quieter route framed by sandstone cliffs.'
    },
    {
      icon: 'yurt',
      value: 'Wadi Rum Desert',
      label: 'Desert Stay',
      note: 'Enjoy a Bedouin-led 4x4 journey and spend a night beneath the desert sky.'
    },
    {
      icon: 'cities',
      value: 'Dead Sea',
      label: 'Relaxation',
      note: 'Take time to float in the mineral-rich waters of the Dead Sea.'
    },
    {
      icon: 'days',
      value: '8 Days',
      label: 'Journey',
      note: 'A week-long journey combining culture, nature, local food and desert experiences.'
    }
  ],

  summary: [
    {
      days: 'Day 1',
      country: 'Jordan',
      places: 'Amman',
      stay: 'Hotel in Amman'
    },
    {
      days: 'Day 2',
      country: 'Jordan',
      places: 'Amman city tour and Iraq Al-Amir',
      stay: 'Hotel in Amman'
    },
    {
      days: 'Day 3',
      country: 'Jordan',
      places: 'Jerash and Amman',
      stay: 'Hotel in Amman'
    },
    {
      days: 'Day 4',
      country: 'Jordan',
      places: 'Amman, Dana Nature Reserve and Little Petra',
      stay: 'Ammarine Camp'
    },
    {
      days: 'Day 5',
      country: 'Jordan',
      places: 'Little Petra and Petra',
      stay: 'Hotel in Petra'
    },
    {
      days: 'Day 6',
      country: 'Jordan',
      places: 'Petra and Wadi Rum',
      stay: 'Desert glamping camp'
    },
    {
      days: 'Day 7',
      country: 'Jordan',
      places: 'Wadi Rum, Dead Sea and Amman',
      stay: 'Hotel in Amman'
    },
    {
      days: 'Day 8',
      country: 'Jordan',
      places: 'Amman and departure',
      stay: 'Departure'
    }
  ],

  routeStops: [
    {
      label: 'Amman',
      country: 'Jordan',
      dayRange: 'Days 1–3, 7–8',
      coords: [31.9539, 35.9106]
    },
    {
      label: 'Jerash',
      country: 'Jordan',
      dayRange: 'Day 3',
      coords: [32.2808, 35.8993]
    },
    {
      label: 'Dana Nature Reserve',
      country: 'Jordan',
      dayRange: 'Day 4',
      coords: [30.6775, 35.586]
    },
    {
      label: 'Little Petra',
      country: 'Jordan',
      dayRange: 'Days 4–5',
      coords: [30.374, 35.451]
    },
    {
      label: 'Petra',
      country: 'Jordan',
      dayRange: 'Days 5–6',
      coords: [30.3285, 35.4444]
    },
    {
      label: 'Wadi Rum',
      country: 'Jordan',
      dayRange: 'Days 6–7',
      coords: [29.5321, 35.42]
    },
    {
      label: 'Dead Sea',
      country: 'Jordan',
      dayRange: 'Day 7',
      coords: [31.559, 35.4732]
    }
  ],

  routeTitle: 'A Journey Through Jordan',
  routeDescription: 'Travel from Amman to the Roman ruins of Jerash, continue through Dana Nature Reserve and Petra, experience the desert landscapes of Wadi Rum and return via the Dead Sea.',
  routeNote: 'Route-stop coordinates are approximate city or landmark reference points for map display.',

  chapters: [
    {
      id: 'best-of-jordan',
      country: 'Jordan',
      dayRange: 'Days 1–8',
      image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
      imageAlt: 'Desert mountains and sandstone scenery in Jordan',
      intro: "Discover Jordan's ancient heritage and dramatic landscapes, from Amman's lively streets and Jerash's Roman remains to Petra's sandstone wonders, Wadi Rum's desert scenery and the Dead Sea.",
      days: [
        {
          day: 1,
          title: 'Amman',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            "Welcome to Amman, Jordan's buzzing capital, packed with Bronze Age ruins, art galleries and a restored Roman theatre. It is the perfect place to begin the adventure. Meet your fellow travellers before heading out for dinner at a local restaurant."
          ],
          accommodation: 'Hotel in Amman. The property name is not specified in the source.',
          meals: 'Dinner at a local restaurant.',
          travel: 'Arrival in Amman and local transfers as arranged.'
        },
        {
          day: 2,
          title: 'Explore Amman with a Local Guide',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            "After breakfast, head out on a city tour with a local guide to discover Amman's story. Visit the Citadel, the iconic Amphitheatre and the Archaeological Museum.",
            'Continue to the Iraq Al-Amir Women Association for a hands-on local activity and lunch. The day brings together history, culture and a meaningful community experience.'
          ],
          accommodation: 'Hotel in Amman. The property name is not specified in the source.',
          meals: 'Breakfast and lunch.',
          travel: 'Guided city sightseeing and local transfers.'
        },
        {
          day: 3,
          title: 'Jerash and Amman',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            "Explore Jerash, one of the region's remarkable Roman archaeological sites, with its colonnaded streets and ancient ruins.",
            "After exploring, enjoy lunch at Bait Al-Khairat, a popular spot known for local food. Return to Amman in the afternoon and enjoy some free time at your own pace."
          ],
          accommodation: 'Hotel in Amman. The property name is not specified in the source.',
          meals: 'Breakfast and lunch.',
          travel: 'Road transfer between Amman and Jerash.'
        },
        {
          day: 4,
          title: 'Amman to Little Petra',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            'Leave the city behind and travel south towards the open landscapes of Jordan.',
            'At Dana Nature Reserve, stretch your legs on the Shaq Al-Reesh Trail. Follow winding paths through rocky canyons and wide valley views on an easygoing scenic hike. A packed lunch is provided during the walk.',
            "Continue to Little Petra and settle in at Ammarine Camp. In the evening, enjoy a Bedouin-style dinner with local flavours before spending the night beneath the desert sky."
          ],
          accommodation: 'Ammarine Camp, as named in the source itinerary.',
          meals: 'Breakfast, packed lunch and dinner.',
          travel: 'Road journey from Amman through Dana Nature Reserve to Little Petra.'
        },
        {
          day: 5,
          title: 'Little Petra to Petra',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            'After breakfast, set off on the backdoor hike into Petra, following quieter desert paths framed by sandstone cliffs and wide-open views.',
            "Continue exploring Petra as the site opens up in full, entering through the main gates and discovering the famous rose-red archaeological city. Take time to appreciate its remarkable rock-carved architecture and historic atmosphere."
          ],
          accommodation: 'Hotel in Petra. The property name is not specified in the source.',
          meals: 'Breakfast.',
          travel: 'Backdoor hiking route from Little Petra into Petra.'
        },
        {
          day: 6,
          title: 'Petra to Wadi Rum',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            'After breakfast, say goodbye to Petra and travel south towards the wide-open desert landscapes of Wadi Rum.',
            'Enjoy a two-hour Bedouin-led jeep ride through the desert, stopping at places such as Siq Um Tawaqi, ancient rock inscriptions and scenic viewpoints.',
            'As evening approaches, settle into your desert camp. Enjoy dinner and a night surrounded by the quiet atmosphere of the desert.'
          ],
          accommodation: 'Desert glamping camp. The source mentions Victoria Camp and also describes Amber Camp; confirm the final property with the supplier.',
          meals: 'Breakfast and dinner.',
          travel: 'Road transfer from Petra to Wadi Rum and a two-hour Bedouin-led 4x4 excursion.'
        },
        {
          day: 7,
          title: 'Wadi Rum to Amman via the Dead Sea',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            'After breakfast, leave the desert behind and begin the journey north.',
            'Stop at the Dead Sea for lunch and time to experience its famously buoyant, salty water. Relax by the shore and enjoy the unusual sensation of floating.',
            "Continue to Amman by evening. The journey concludes with an optional farewell dinner featuring authentic Jordanian food prepared with locally sourced ingredients and supporting women in the local community."
          ],
          accommodation: 'Hotel in Amman. The property name is not specified in the source.',
          meals: 'Breakfast, lunch at the Dead Sea and farewell dinner.',
          travel: 'Road transfer from Wadi Rum to the Dead Sea and onward to Amman.'
        },
        {
          day: 8,
          title: 'Amman and Departure',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            'Your wonderful week in Jordan comes to an end. After breakfast, prepare for your departure and transfer to the airport according to your flight schedule.',
            'Fly home with memories of ancient cities, desert landscapes, local encounters and the remarkable sights of Jordan.'
          ],
          accommodation: 'Check-out and departure.',
          meals: 'Breakfast, subject to departure timing.',
          travel: 'Airport transfer from Amman.'
        }
      ]
    }
  ],

  included: [
    'Coach transportation as specified in the itinerary.',
    '5 nights in hotels.',
    '1 night in a special stay.',
    '1 night in a glamping tent.',
    '10 experiences.',
    '7 breakfasts.',
    '4 lunches.',
    '3 dinners.',
    'Expert Tour Manager.'
  ],

  includedNote: 'The package source lists these inclusions for the 7-night / 8-day journey. Confirm the final accommodation names, activity schedule and transport arrangements with the supplier before publishing.',

  excluded: [
    'International flights unless separately confirmed.',
    'Visa fees and entry charges unless specified.',
    'Travel insurance and personal expenses.',
    'Tips and gratuities.',
    'Optional activities and services not listed in the package inclusions.',
    'Any meals or services not specifically included in the itinerary.'
  ],

  travelInfo: [
    {
      country: 'Jordan',
      blocks: [
        {
          icon: 'wallet',
          title: 'Currency',
          body: 'The local currency is the Jordanian Dinar (JOD). Carry a suitable payment method and some local currency for small purchases and personal expenses.'
        },
        {
          icon: 'shield',
          title: 'Travel Essentials',
          body: 'Pack comfortable walking shoes for the trails and archaeological sites, sun protection for outdoor excursions and suitable layers for cooler desert evenings.'
        },
        {
          icon: 'stamp',
          title: 'Visa',
          body: 'Entry and visa requirements depend on your nationality. Check the latest official Jordanian entry requirements before travelling.'
        },
        {
          icon: 'calendar',
          title: 'Best Time to Visit',
          body: 'March to May and September to November are generally comfortable periods for exploring Jordan.'
        },
        {
          icon: 'heart',
          title: 'Local Experiences',
          body: 'Experience Jordanian hospitality through local food, the Iraq Al-Amir Women Association visit, a Bedouin-led desert excursion and a traditional desert camp stay.'
        }
      ]
    }
  ],

  travelInfoNote: 'Seasonal guidance and general travel information are provided for planning. Check current local conditions and official travel requirements before departure.',

  relatedPackageIds: [
    'ancient-egypt-nile-cruise',
    'egypt-nile-journey',
    'morocco-desert-tangier-to-south',
    'morocco-imperial-cities-desert'
  ]
},
{
  slug: 'turkey-in-depth',
  title: 'Turkey in Depth: Istanbul, Cappadocia and the Aegean Coast',
  titleAccent: 'Istanbul, Cappadocia and the Aegean Coast',
  headingBefore: 'Explore',
  headingAccent: 'Turkey',
  eyebrow: 'TURKEY · HISTORY · CULTURE · LANDSCAPES',
  durationDays: 15,
  nights: 14,
  countries: 1,
  price: 300000,
  priceNote: 'Price on request',
  bestTime: 'April to June and September to October are generally pleasant for exploring Turkey.',
  heroImage: 'https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg',
  heroAlt: 'Historic Turkish architecture and landscape',

  overview: [
    "Discover Turkey on a 15-day journey connecting Istanbul's historic neighbourhoods with central Anatolia, Cappadocia and the Mediterranean and Aegean coasts.",
    'Travel by high-speed train, public coach and road through Ankara, Goreme, Egirdir, Kas, Koycegiz and Pamukkale.',
    'Explore ancient cities and archaeological treasures including Ephesus, Aphrodisias, Sardis, Pergamon and Troy before returning to Istanbul.'
  ],

  highlights: [
    {
      icon: 'heritage',
      value: 'Istanbul',
      label: 'Imperial Heritage',
      note: 'Discover the Blue Mosque, historic Sultanahmet district, bazaars and Bosphorus waterfront.'
    },
    {
      icon: 'mountain',
      value: 'Cappadocia',
      label: 'Fairy Chimneys',
      note: 'Walk through dramatic valleys and explore the rock-carved churches of Goreme.'
    },
    {
      icon: 'cities',
      value: 'Ankara',
      label: 'Modern Turkey',
      note: 'Visit Ataturk Mausoleum, Ankara Castle and the Museum of Anatolian Civilisations.'
    },
    {
      icon: 'heritage',
      value: 'Ephesus and Troy',
      label: 'Ancient Cities',
      note: 'Explore remarkable archaeological sites that reveal the region’s Greek, Roman and ancient Anatolian past.'
    },
    {
      icon: 'mountain',
      value: 'Pamukkale',
      label: 'Natural Wonder',
      note: 'See the white travertine terraces and the ancient spa city of Hierapolis.'
    },
    {
      icon: 'days',
      value: '15 Days',
      label: 'In-depth Journey',
      note: 'A comprehensive route through Turkey’s historic cities, mountain landscapes and coastal towns.'
    }
  ],

  summary: [
    {
      days: 'Day 1',
      country: 'Turkey',
      places: 'Istanbul',
      stay: 'Hotel in Istanbul'
    },
    {
      days: 'Day 2',
      country: 'Turkey',
      places: 'Istanbul',
      stay: 'Hotel in Istanbul'
    },
    {
      days: 'Day 3',
      country: 'Turkey',
      places: 'Istanbul to Ankara',
      stay: 'Hotel in Ankara'
    },
    {
      days: 'Day 4',
      country: 'Turkey',
      places: 'Ankara to Goreme',
      stay: 'Hotel in Cappadocia'
    },
    {
      days: 'Day 5',
      country: 'Turkey',
      places: 'Cappadocia',
      stay: 'Hotel in Cappadocia'
    },
    {
      days: 'Day 6',
      country: 'Turkey',
      places: 'Cappadocia to Egirdir',
      stay: 'Hotel in Egirdir'
    },
    {
      days: 'Day 7',
      country: 'Turkey',
      places: 'Egirdir to Kas',
      stay: 'Hotel in Kas'
    },
    {
      days: 'Day 8',
      country: 'Turkey',
      places: 'Kas',
      stay: 'Hotel in Kas'
    },
    {
      days: 'Day 9',
      country: 'Turkey',
      places: 'Kas to Koycegiz',
      stay: 'Hotel in Koycegiz'
    },
    {
      days: 'Day 10',
      country: 'Turkey',
      places: 'Koycegiz, Aphrodisias and Pamukkale',
      stay: 'Hotel in Pamukkale'
    },
    {
      days: 'Day 11',
      country: 'Turkey',
      places: 'Ephesus and Kusadasi',
      stay: 'Hotel in Kusadasi'
    },
    {
      days: 'Day 12',
      country: 'Turkey',
      places: 'Birgi, Bozdag and Sardis',
      stay: 'Hotel in Salihli'
    },
    {
      days: 'Day 13',
      country: 'Turkey',
      places: 'Pergamon and Troy',
      stay: 'Hotel in Canakkale'
    },
    {
      days: 'Day 14',
      country: 'Turkey',
      places: 'Canakkale to Istanbul',
      stay: 'Hotel in Istanbul'
    },
    {
      days: 'Day 15',
      country: 'Turkey',
      places: 'Istanbul and departure',
      stay: 'Departure'
    }
  ],

  routeStops: [
    {
      label: 'Istanbul',
      country: 'Turkey',
      dayRange: 'Days 1–2, 14–15',
      coords: [41.0082, 28.9784]
    },
    {
      label: 'Ankara',
      country: 'Turkey',
      dayRange: 'Day 3',
      coords: [39.9334, 32.8597]
    },
    {
      label: 'Cappadocia',
      country: 'Turkey',
      dayRange: 'Days 4–5',
      coords: [38.6431, 34.8289]
    },
    {
      label: 'Egirdir',
      country: 'Turkey',
      dayRange: 'Day 6',
      coords: [37.8746, 30.8504]
    },
    {
      label: 'Kas',
      country: 'Turkey',
      dayRange: 'Days 7–8',
      coords: [36.2018, 29.6377]
    },
    {
      label: 'Koycegiz',
      country: 'Turkey',
      dayRange: 'Day 9',
      coords: [36.9658, 28.6869]
    },
    {
      label: 'Pamukkale',
      country: 'Turkey',
      dayRange: 'Day 10',
      coords: [37.9204, 29.1209]
    },
    {
      label: 'Ephesus',
      country: 'Turkey',
      dayRange: 'Day 11',
      coords: [37.939, 27.341]
    },
    {
      label: 'Salihli',
      country: 'Turkey',
      dayRange: 'Day 12',
      coords: [38.4826, 28.1477]
    },
    {
      label: 'Canakkale',
      country: 'Turkey',
      dayRange: 'Days 13–14',
      coords: [40.1553, 26.4142]
    }
  ],

  routeTitle: 'A Journey Through Turkey',
  routeDescription: 'Travel from Istanbul to Ankara and Cappadocia, continue towards the Mediterranean coast, explore Pamukkale and the Aegean archaeological sites, then return to Istanbul through Canakkale.',
  routeNote: 'Route-stop coordinates are approximate city or landmark reference points for map display.',

  chapters: [
    {
      id: 'turkey-in-depth',
      country: 'Turkey',
      dayRange: 'Days 1–15',
      image: 'https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg',
      imageAlt: 'Historic Turkish architecture and landscapes',
      intro: 'Discover Turkey in depth through its imperial capital, central Anatolian landscapes, Mediterranean towns and extraordinary archaeological heritage.',
      days: [
        {
          day: 1,
          title: 'Arrive in Istanbul',
          image: 'https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg',
          paragraphs: [
            "Begin your journey in Istanbul, a city shaped by the Byzantine and Ottoman empires. Located between Europe and Asia, its history and culture are reflected in its architecture, markets and celebrated cuisine.",
            'After arriving, settle into your hotel. If you arrive early, you may explore the Grand Bazaar, Blue Mosque or Topkapi Palace area independently. A welcome meeting with your tour leader is planned for the evening, followed by an optional group dinner.'
          ],
          accommodation: 'Hotel in Istanbul. The source mentions two possible starting hotels near the Sultanahmet district; confirm the assigned property.',
          meals: 'Welcome dinner is optional; other meals are not specified.',
          travel: 'Arrival transfers can be arranged separately. Istanbul Airport and Sabiha Gokcen Airport are both used for international arrivals.'
        },
        {
          day: 2,
          title: 'Explore Istanbul',
          image: 'https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg',
          paragraphs: [
            'Start the day with a traditional Turkish breakfast before walking towards Sultanahmet Square, once the Hippodrome of Constantinople. Discover its historic monuments and enjoy a guided visit to the Blue Mosque.',
            'Continue through the back streets to Suleymaniye Mosque, an imperial landmark commissioned by Suleiman the Magnificent. Later, explore the Spice Bazaar area and enjoy a Bosphorus cruise of approximately two hours, offering views of the city from the water.',
            'Depending on your interests and available time, you may also visit Hagia Sophia, Galata Tower, Topkapi Palace Museum or Basilica Cistern.'
          ],
          accommodation: 'Hotel in Istanbul.',
          meals: 'Breakfast.',
          travel: 'Walking sightseeing and an approximately two-hour Bosphorus cruise.'
        },
        {
          day: 3,
          title: 'Istanbul to Ankara',
          image: 'https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg',
          paragraphs: [
            'Walk to Sirkeci station and take the Marmaray rail service beneath the Bosphorus to the Asian side of Istanbul. Continue by high-speed train in business class to Ankara, a journey of approximately four and a half hours.',
            'On arrival, meet your vehicle and travel to the hotel. Visit the Mausoleum of Mustafa Kemal Ataturk, then explore Ankara Castle and the Museum of Anatolian Civilisations, which presents the country’s history from prehistoric times through the Greek, Roman and Byzantine periods.'
          ],
          accommodation: 'Hotel in central Ankara.',
          meals: 'Meals are not specifically confirmed in the source for this day.',
          travel: 'Marmaray rail service, high-speed train to Ankara and local vehicle transfers.'
        },
        {
          day: 4,
          title: 'Ankara to Goreme',
          image: 'https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg',
          paragraphs: [
            'Travel by metro to Ankara bus station and board a comfortable public coach to Goreme in Cappadocia. The journey takes approximately three hours. Your luggage is transferred separately so you can enjoy a walk through town on arrival.',
            'After lunch, join your tour leader for a walk through one of Cappadocia’s iconic valleys, such as Love Valley or Red Valley. The walk generally lasts two to three hours, depending on conditions and the group.',
            'Later, visit the Goreme Open Air Museum, a UNESCO World Heritage Site known for its rock-carved churches and monastic buildings. Settle into your hotel for the next two nights.'
          ],
          accommodation: 'Modern hotel on the outskirts of Goreme, with a restaurant and outdoor swimming pool that may close during winter.',
          meals: 'Lunch is mentioned; other meals are not specified.',
          travel: 'Metro, public coach from Ankara to Goreme and local luggage transfer.'
        },
        {
          day: 5,
          title: 'Discover Cappadocia',
          image: 'https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg',
          paragraphs: [
            'Explore Kaymakli Underground City, one of Cappadocia’s remarkable subterranean settlements. Discover its network of tunnels and rooms, including areas once used for storage, worship and everyday life.',
            'Continue to Uchisar Castle, a natural rock citadel offering wide views across the surrounding valleys. The afternoon offers further opportunities to explore Cappadocia on foot or enjoy an alternative local experience.',
            'Hot-air balloon flights may be available as an optional experience, subject to weather, availability and separate booking.'
          ],
          accommodation: 'Hotel in Cappadocia.',
          meals: 'Meals are not specifically confirmed in the source for this day.',
          travel: 'Local road transfers to Kaymakli and Uchisar.'
        },
        {
          day: 6,
          title: 'Cappadocia to Egirdir',
          image: 'https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg',
          paragraphs: [
            'Leave Cappadocia and stop at the 13th-century Sultanhani Caravanserai, once an important resting point along historic trade routes.',
            'Continue to Konya to visit the Mevlana Museum and learn about the Sufi tradition associated with the Whirling Dervishes. After lunch, visit Beysehir’s Esrefoglu Mosque and the Hittite monument at Eflatunpinar.',
            'Travel onward to Egirdir, a peaceful town beside one of Turkey’s largest freshwater lakes. This is a longer travel day, with several stops along the way.'
          ],
          accommodation: 'Simple locally run hotel near the shore of Egirdir Lake.',
          meals: 'Lunch is mentioned; other meals are not specifically confirmed.',
          travel: 'Long road journey with sightseeing stops; approximately seven hours of driving in total.'
        },
        {
          day: 7,
          title: 'Egirdir to Kas',
          image: 'https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg',
          paragraphs: [
            'Leave Egirdir and visit the ancient city of Sagalassos, dramatically positioned on a mountain slope. Explore its Roman remains, theatre, carved monuments and the restored Nymphaeum fountain.',
            'After a lunch stop in Aglasun, continue towards the Mediterranean coast. Visit Elmali, a traditional Ottoman town known for its historic timber houses, mosque and museum.',
            'Arrive in Kas, a picturesque coastal town that will be your base for the next two nights.'
          ],
          accommodation: 'Hotel in Kas.',
          meals: 'Lunch is mentioned; other meals are not specifically confirmed.',
          travel: 'Road journey with sightseeing stops at Sagalassos and Elmali.'
        },
        {
          day: 8,
          title: 'Discover Kas',
          image: 'https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg',
          paragraphs: [
            'Enjoy a relaxed day in Kas, a small Mediterranean harbour town known for its old Greek houses, charming balconies and laid-back atmosphere.',
            'Spend time exploring the streets, browsing local shops or enjoying Turkish tea in an open-air cafe. For a more active day, optional experiences may include a boat trip to the sunken ruins at Kekova or sea kayaking.'
          ],
          accommodation: 'Hotel in Kas.',
          meals: 'Meals are not specifically confirmed in the source for this day.',
          travel: 'Free day; optional local excursions are at additional cost unless confirmed otherwise.'
        },
        {
          day: 9,
          title: 'Kas to Koycegiz',
          image: 'https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg',
          paragraphs: [
            'Travel from Kas towards Patara, where you can walk from the village of Gelemis through olive groves to the ancient archaeological site. Continue across the sand dunes to Patara Beach and enjoy the coastal scenery.',
            'Explore the remains of ancient Patara, once an important city of Lycia, before continuing to Saklikent Canyon. Walk beside the picturesque stream through the impressive canyon landscape.',
            'End the day in Koycegiz, a scenic lakeside town surrounded by natural beauty.'
          ],
          accommodation: 'Hotel beside Koycegiz Lake, within walking distance of the lakeside restaurants.',
          meals: 'Meals are not specifically confirmed in the source for this day.',
          travel: 'Road journey with walking visits at Patara and Saklikent Canyon.'
        },
        {
          day: 10,
          title: 'Koycegiz to Pamukkale',
          image: 'https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg',
          paragraphs: [
            'Visit Aphrodisias, an important Greco-Roman city associated with the goddess Aphrodite. Explore its impressive gateway, museum, theatre, odeon, stadium and sculpted remains.',
            'Continue to Pamukkale, famous for its white mineral terraces formed by thermal waters. Explore the ancient spa city of Hierapolis, including its theatre, Temple of Apollo, Frontinus Gate and archaeological remains.',
            'Walk alongside the striking travertine pools and enjoy views across the Menderes Valley.'
          ],
          accommodation: 'Hotel in Pamukkale. Confirm the property with the supplier.',
          meals: 'Meals are not specifically confirmed in the source for this day.',
          travel: 'Road journey from Koycegiz via Aphrodisias to Pamukkale.'
        },
        {
          day: 11,
          title: 'Ephesus and Kusadasi',
          image: 'https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg',
          paragraphs: [
            'Explore Ephesus, one of the best-known ancient Greco-Roman cities in the region. Walk along its historic streets and discover the Library of Celsus, the Great Theatre, the Temple of Hadrian and other remarkable remains.',
            'Continue to the site of the Temple of Artemis, once counted among the Seven Wonders of the Ancient World. Later, travel to the coastal town of Kusadasi and settle into your resort-style accommodation overlooking the sea.'
          ],
          accommodation: 'Resort-style hotel overlooking the ocean in Kusadasi.',
          meals: 'Meals are not specifically confirmed in the source for this day.',
          travel: 'Road transfers between Pamukkale, Ephesus, the Temple of Artemis and Kusadasi.'
        },
        {
          day: 12,
          title: 'Selcuk to Salihli',
          image: 'https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg',
          paragraphs: [
            'Travel through the fertile Little Meander Valley to Birgi, a beautifully preserved Ottoman town. Discover its historic mosque and traditional architecture, including the distinctive painted mansion of Cakirag.',
            'Continue into the Bozdag mountains, with a stop in the mountain village for lunch. Later, visit Sardis, the ancient capital of the Lydian Kingdom, known for its historic wealth and early coinage.',
            'Explore the archaeological remains, including the synagogue, baths, Temple of Artemis and reconstructed Roman Gymnasium before continuing to Salihli.'
          ],
          accommodation: 'Hotel in or near Salihli. Confirm the property with the supplier.',
          meals: 'Lunch is mentioned; other meals are not specifically confirmed.',
          travel: 'Road journey with visits to Birgi, Bozdag and Sardis.'
        },
        {
          day: 13,
          title: 'Salihli to Canakkale',
          image: 'https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg',
          paragraphs: [
            'Travel north through landscapes dotted with olive groves and the ancient burial mounds of the Lydian royal families. Visit Pergamon, an important Greco-Roman city overlooking modern Bergama.',
            'Take the cable car to the ancient Acropolis and discover its theatre and the Temple of Trajan. Continue towards Troy, the legendary city associated with Homer’s Iliad and the story of the Trojan Horse.',
            'Explore the archaeological site, where the remains of successive settlements reveal thousands of years of history. Later, continue to Canakkale for the night.'
          ],
          accommodation: 'Hotel in Canakkale.',
          meals: 'Meals are not specifically confirmed in the source for this day.',
          travel: 'Long road journey of approximately six hours, with sightseeing stops at Pergamon and Troy.'
        },
        {
          day: 14,
          title: 'Canakkale to Istanbul',
          image: 'https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg',
          paragraphs: [
            'Leave Canakkale and travel back towards Istanbul. Enjoy the changing scenery as you make your way from the Dardanelles region towards the historic city.',
            'On arrival, check in to your hotel and enjoy the remainder of the day at leisure. You may wish to revisit a favourite neighbourhood, browse the bazaars or enjoy a final meal beside the Bosphorus.'
          ],
          accommodation: 'Hotel in Istanbul. Confirm the property with the supplier.',
          meals: 'Meals are not specifically confirmed in the source for this day.',
          travel: 'Road transfer from Canakkale to Istanbul. Confirm the exact transport arrangement.'
        },
        {
          day: 15,
          title: 'Departure from Istanbul',
          image: 'https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg',
          paragraphs: [
            'Your journey through Turkey comes to an end today. After breakfast, check out of the hotel and prepare for your onward journey.',
            'Depending on your flight schedule, you may have some free time in Istanbul before your airport transfer.'
          ],
          accommodation: 'Check-out and departure.',
          meals: 'Breakfast, subject to departure timing and final package confirmation.',
          travel: 'Airport transfer to Istanbul Airport or Sabiha Gokcen Airport, according to flight arrangements.'
        }
      ]
    }
  ],

  included: [
    'Accommodation throughout the itinerary as specified by the supplier.',
    'High-speed train journey from Istanbul to Ankara in business class, as described in the source.',
    'Public coach journey from Ankara to Goreme.',
    'Local transport and sightseeing transfers as described in the itinerary.',
    'Guided sightseeing and visits listed in the confirmed programme.'
  ],

  includedNote: 'The source itinerary does not provide a complete consolidated inclusions list or confirmed meal count. Verify accommodation, transport, entrance fees, guide services and meals with the supplier before publishing.',

  excluded: [
    'International flights unless separately confirmed.',
    'Airport transfers unless included in the booking.',
    'Visa fees and travel documentation costs.',
    'Travel insurance and personal expenses.',
    'Optional hot-air balloon flight in Cappadocia.',
    'Optional activities such as sea kayaking and boat trips.',
    'Meals not specifically included in the final package.',
    'Tips, gratuities and services not listed in the confirmed inclusions.'
  ],

  travelInfo: [
    {
      country: 'Turkey',
      blocks: [
        {
          icon: 'wallet',
          title: 'Currency',
          body: 'The local currency is the Turkish Lira (TRY). Carry a suitable payment method and some local currency for smaller purchases and personal expenses.'
        },
        {
          icon: 'shield',
          title: 'Travel Essentials',
          body: 'Comfortable walking shoes are useful for historic sites, uneven archaeological paths and valley walks. Carry sun protection and layers for changing temperatures.'
        },
        {
          icon: 'stamp',
          title: 'Visa',
          body: 'Visa requirements depend on your nationality. Check the latest official Turkish entry requirements before travelling.'
        },
        {
          icon: 'calendar',
          title: 'Best Time to Visit',
          body: 'Spring and autumn are generally comfortable for a multi-region journey. Summer can be hot, particularly during outdoor sightseeing.'
        },
        {
          icon: 'heart',
          title: 'Local Experiences',
          body: 'Enjoy traditional Turkish breakfast, explore historic bazaars, cruise the Bosphorus and discover local food and culture along the route.'
        }
      ]
    }
  ],

  travelInfoNote: 'Travel information is general guidance. Confirm current entry requirements, seasonal conditions and transport schedules before departure.',

  relatedPackageIds: [
    'premium-turkey-12-days',
    'best-of-jordan',
    'ancient-egypt-nile-cruise'
  ]
},
{
  slug: "premium-turkey-12-days",
  title: "12-Day Private Premium Turkey Tour",
  titleAccent: "12-Day Private Premium Turkey Tour",
  headingBefore: "Discover",
  headingAccent: "Turkey",
  eyebrow: "TURKEY · CULTURE · NATURE · DISCOVERY",
  durationDays: 12,
  nights: 11,
  countries: 1,
  price: 245000,
  priceNote: "INR 2,45,000 per person; source lists 11N12D",
  bestTime: "April to June and September to October.",
  heroImage: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
  heroAlt: "Historic Turkish architecture and landscapes",

  overview: [
    "Experience Turkey on a private guided journey through Istanbul, Ankara, Cappadocia, the Mediterranean coast and the Aegean region.",
    "Discover Istanbul's historic landmarks and Bosphorus, travel by high-speed train to Ankara, and explore Cappadocia's extraordinary valleys and underground city.",
    "Continue through ancient settlements, coastal towns and natural wonders before completing the journey in Istanbul."
  ],

  highlights: [
    {
      icon: "heritage",
      value: "Istanbul Old City",
      label: "Historic discovery",
      note: "Explore the city's iconic mosques, historic squares and traditional bazaars."
    },
    {
      icon: "mountain",
      value: "Cappadocia",
      label: "Natural landscapes",
      note: "Walk through spectacular valleys and discover the region's underground city."
    },
    {
      icon: "heritage",
      value: "Ankara",
      label: "Cultural heritage",
      note: "Visit Atatürk's mausoleum and the Museum of Anatolian Civilisations."
    },
    {
      icon: "heritage",
      value: "Sagalassos",
      label: "Ancient city",
      note: "Discover Roman remains and a beautifully restored ancient fountain."
    },
    {
      icon: "cities",
      value: "Kaş",
      label: "Coastal escape",
      note: "Enjoy the relaxed atmosphere of this picturesque Mediterranean town."
    },
    {
      icon: "mountain",
      value: "Pamukkale",
      label: "Natural wonder",
      note: "Explore the white travertine terraces and ancient Hierapolis."
    }
  ],

  summary: [
    { days: "Day 1", country: "Turkey", places: "Istanbul", stay: "Istanbul hotel" },
    { days: "Day 2", country: "Turkey", places: "Istanbul", stay: "Istanbul hotel" },
    { days: "Day 3", country: "Turkey", places: "Istanbul to Ankara", stay: "Ankara hotel" },
    { days: "Day 4", country: "Turkey", places: "Ankara to Göreme", stay: "Cappadocia hotel" },
    { days: "Day 5", country: "Turkey", places: "Cappadocia", stay: "Cappadocia hotel" },
    { days: "Day 6", country: "Turkey", places: "Cappadocia to Eğirdir", stay: "Eğirdir hotel" },
    { days: "Day 7", country: "Turkey", places: "Eğirdir to Kaş", stay: "Kaş hotel" },
    { days: "Day 8", country: "Turkey", places: "Kaş", stay: "Kaş hotel" },
    { days: "Day 9", country: "Turkey", places: "Kaş to Köyceğiz", stay: "Köyceğiz hotel" },
    { days: "Day 10", country: "Turkey", places: "Köyceğiz to Pamukkale", stay: "Pamukkale hotel" },
    { days: "Day 11", country: "Turkey", places: "Ephesus and Kuşadası", stay: "Kuşadası area" },
    { days: "Day 12", country: "Turkey", places: "Return to Istanbul and departure", stay: "End of tour" }
  ],

  routeStops: [
    {
      label: "Istanbul",
      country: "Turkey",
      dayRange: "Days 1–2 and 12",
      coords: [41.0082, 28.9784]
    },
    {
      label: "Ankara",
      country: "Turkey",
      dayRange: "Day 3",
      coords: [39.9334, 32.8597]
    },
    {
      label: "Cappadocia",
      country: "Turkey",
      dayRange: "Days 4–5",
      coords: [38.6431, 34.8289]
    },
    {
      label: "Eğirdir",
      country: "Turkey",
      dayRange: "Day 6",
      coords: [37.8746, 30.8504]
    },
    {
      label: "Kaş",
      country: "Turkey",
      dayRange: "Days 7–8",
      coords: [36.2018, 29.6377]
    },
    {
      label: "Köyceğiz",
      country: "Turkey",
      dayRange: "Day 9",
      coords: [36.9658, 28.6889]
    },
    {
      label: "Pamukkale",
      country: "Turkey",
      dayRange: "Day 10",
      coords: [37.9204, 29.1209]
    },
    {
      label: "Ephesus",
      country: "Turkey",
      dayRange: "Day 11",
      coords: [37.939, 27.341]
    }
  ],

  routeTitle: "A Journey Through Turkey",
  routeDescription: "Travel from Istanbul to Ankara and Cappadocia before continuing through the ancient sites and Mediterranean landscapes of southern and western Turkey.",
  routeNote: "Map coordinates are approximate destination reference points.",

  chapters: [
    {
      id: "premium-turkey-12-days",
      country: "Turkey",
      dayRange: "Days 1–12",
      image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
      imageAlt: "Historic architecture in Turkey",
      intro: "A private journey through Turkey's historic cities, extraordinary landscapes, ancient sites and Mediterranean coastline.",
      days: [
        {
          day: 1,
          title: "Arrival in Istanbul",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Welcome to Istanbul, the historic city once known as Constantinople. Straddling Europe and Asia, Istanbul has been shaped by the Byzantine and Ottoman empires and remains one of the world's most fascinating cultural crossroads.",
            "Upon arrival, transfer to your hotel in the historic Sultanahmet district. The remainder of the day is free to relax or explore the surrounding streets.",
            "If you arrive early, you may visit the Grand Bazaar, Blue Mosque or Topkapi Palace. A welcome meeting and dinner are planned for the evening."
          ],
          accommodation: "Hotel in Istanbul.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Arrival transfer; airport transfers should be confirmed."
        },
        {
          day: 2,
          title: "Discover Historic Istanbul",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Begin the day with a traditional Turkish breakfast before exploring Sultanahmet Square, the historic Hippodrome of Constantinople.",
            "Visit the Blue Mosque and continue on foot through the city's historic streets to Süleymaniye Mosque. Discover the Spice Bazaar, where colourful stalls and traditional food shops offer a glimpse into Istanbul's vibrant trading culture.",
            "In the afternoon, enjoy a Bosphorus cruise and admire the skyline from the waterway separating Europe and Asia. Depending on available time, you may also explore Hagia Sophia, Galata Tower, Topkapi Palace Museum or Basilica Cistern."
          ],
          accommodation: "Hotel in Istanbul.",
          meals: "Breakfast and other meals as specified in the confirmed package.",
          travel: "Walking tour and Bosphorus cruise."
        },
        {
          day: 3,
          title: "Istanbul to Ankara",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Travel across the Bosphorus by Marmaray rail service before boarding a business-class high-speed train to Ankara. The journey takes approximately four and a half hours and passes through the landscapes of northwestern Anatolia.",
            "On arrival, meet your vehicle and transfer to the hotel. Continue to Anıtkabir, the mausoleum of Mustafa Kemal Atatürk, founder of modern Turkey.",
            "Explore Ankara Castle and its historic streets before visiting the Museum of Anatolian Civilisations, which presents the region's rich history from prehistoric times through the Greek, Roman and Byzantine periods."
          ],
          accommodation: "Hotel in Ankara.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Marmaray rail, business-class high-speed train and local transfers."
        },
        {
          day: 4,
          title: "Ankara to Göreme",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Travel by public coach from Ankara to Göreme in Cappadocia, a journey of approximately three hours.",
            "After arriving, enjoy a walk through the town and discover the region's remarkable volcanic landscapes. Depending on conditions, explore one of the area's famous valleys, such as Love Valley or Red Valley.",
            "Later, visit the Göreme Open Air Museum, a UNESCO World Heritage Site known for its rock-carved churches and monastic buildings. The surrounding landscape is famous for its distinctive fairy chimneys and cave dwellings."
          ],
          accommodation: "Hotel in Göreme, Cappadocia.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Public coach and local transfers; walking excursion."
        },
        {
          day: 5,
          title: "Explore Cappadocia",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Spend the day discovering Cappadocia's underground settlements and dramatic rock formations. Begin with a visit to Kaymaklı Underground City, an extensive subterranean settlement that once provided shelter to local communities.",
            "Continue to Uçhisar Castle, a natural rock citadel offering panoramic views across the valleys.",
            "The afternoon offers another opportunity to explore Cappadocia on foot. An optional hot-air-balloon experience may also be available, subject to weather and separate arrangements."
          ],
          accommodation: "Hotel in Cappadocia.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Local road transfers and walking excursions."
        },
        {
          day: 6,
          title: "Cappadocia to Eğirdir",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Leave Cappadocia and visit the 13th-century Sultanhani Caravanserai, once an important stopping point for merchants travelling along historic trade routes.",
            "Continue to Konya to visit the Mevlana Museum and learn about the life and teachings associated with the Whirling Dervish tradition.",
            "The journey continues with stops at Beyşehir's Eşrefoğlu Mosque and the Hittite monument at Eflatunpınar before reaching Eğirdir Lake. Settle into your lakeside accommodation and enjoy the peaceful surroundings."
          ],
          accommodation: "Locally run hotel near Eğirdir Lake.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Road journey with sightseeing stops; approximately seven hours of driving overall."
        },
        {
          day: 7,
          title: "Eğirdir to Kaş",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Depart Eğirdir and travel towards the ancient city of Sagalassos, dramatically positioned on a mountain slope. Explore its Roman remains, carved structures, theatre and the restored Nymphaeum fountain.",
            "Stop for lunch in Ağlasun before continuing towards the Mediterranean coast.",
            "En route, visit Elmalı, a traditional Ottoman town known for its historic timber houses, mosque and archaeological museum. Continue to Kaş, a picturesque coastal town where you will spend the next two nights."
          ],
          accommodation: "Hotel in Kaş.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Road transfers with sightseeing stops."
        },
        {
          day: 8,
          title: "Leisure Day in Kaş",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Enjoy a relaxed day in Kaş, a charming harbour town on the Turkish Riviera. Its narrow streets, old Greek houses and waterfront cafés create a welcoming atmosphere.",
            "Spend the day at leisure or choose an optional activity. Possibilities include a boat trip to the sunken ruins around Kekova, sea kayaking or exploring the town's shops and cafés.",
            "The day is an opportunity to enjoy the Mediterranean coastline at your own pace."
          ],
          accommodation: "Hotel in Kaş.",
          meals: "Meals as specified in the confirmed package.",
          travel: "At leisure; optional local activities are subject to separate arrangements."
        },
        {
          day: 9,
          title: "Kaş to Köyceğiz",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Travel from Kaş towards Patara, where you can explore the remains of the ancient Lycian city and walk through olive groves towards the archaeological site.",
            "Continue across the dunes to Patara Beach, with time to enjoy the shoreline and surrounding views.",
            "Later, visit Saklıkent Canyon and walk alongside its picturesque stream between towering canyon walls. Continue to Köyceğiz, a peaceful lakeside town surrounded by natural scenery."
          ],
          accommodation: "Hotel beside Köyceğiz Lake.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Road transfers, walking at Patara and Saklıkent Canyon."
        },
        {
          day: 10,
          title: "Köyceğiz to Pamukkale",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Depart Köyceğiz and visit Aphrodisias, an important Greco-Roman city associated with the worship of Aphrodite. Explore its monumental gateway, museum, theatre, odeon and impressive ancient stadium.",
            "Continue to Pamukkale, famous for its white mineral-rich travertine terraces, often called the Cotton Castle.",
            "Explore the ancient city of Hierapolis, including its theatre, historic gates and archaeological remains. Enjoy views across the terraces and the surrounding Menderes Valley."
          ],
          accommodation: "Hotel in the Pamukkale area.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Road transfers and sightseeing."
        },
        {
          day: 11,
          title: "Ephesus and Kuşadası",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Continue towards the Aegean region and explore the ancient city of Ephesus, one of the most significant archaeological sites of the classical world.",
            "Discover the remains of the ancient streets, monumental structures and historic public spaces that reveal the importance of Ephesus as a major centre of trade and culture.",
            "Continue to the Kuşadası area for your overnight stay."
          ],
          accommodation: "Accommodation in the Kuşadası area; confirm the property with the supplier.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Road transfer and local sightseeing."
        },
        {
          day: 12,
          title: "Return to Istanbul and Departure",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Complete your journey through Turkey and make your way back to Istanbul according to the confirmed transport arrangements.",
            "Depending on your departure schedule, there may be time for a final look around the city before transferring to the airport.",
            "Your private premium Turkey tour concludes with wonderful memories of its historic cities, ancient sites, natural landscapes and welcoming coastal towns."
          ],
          accommodation: "No overnight stay; tour concludes.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Return transfer to Istanbul and onward airport transfer; exact transport arrangements to be confirmed."
        }
      ]
    }
  ],

  included: [
    "Accommodation during the itinerary as described by the supplier.",
    "Sightseeing and visits listed in the itinerary.",
    "High-speed train journey from Istanbul to Ankara in business class.",
    "Public coach journey from Ankara to Cappadocia.",
    "Local transport for scheduled sightseeing."
  ],

  includedNote: "Confirm the final inclusions, meals, airport transfers, entrance fees and private transport arrangements with the supplier before publishing.",

  excluded: [
    "International flights unless specifically included.",
    "Optional hot-air-balloon experience.",
    "Optional activities and excursions not listed as included.",
    "Personal expenses and purchases.",
    "Meals and drinks not specified in the confirmed package.",
    "Travel insurance and visa expenses."
  ],

  travelInfo: [
    {
      country: "Turkey",
      blocks: [
        {
          icon: "wallet",
          title: "Currency",
          body: "The local currency is the Turkish lira (TRY). Keep some local currency available for small purchases and personal expenses."
        },
        {
          icon: "shield",
          title: "Travel Insurance",
          body: "Travel insurance is recommended to cover medical assistance, unexpected travel changes and personal belongings."
        },
        {
          icon: "stamp",
          title: "Visa",
          body: "Visa requirements depend on your nationality and passport. Check the current entry requirements before travelling."
        },
        {
          icon: "calendar",
          title: "Best Time to Visit",
          body: "April to June and September to October are generally comfortable periods for exploring Turkey."
        },
        {
          icon: "heart",
          title: "Travel Experience",
          body: "Expect a mix of guided sightseeing, walking tours, scenic road journeys, historic sites and relaxed coastal time."
        }
      ]
    }
  ],

  travelInfoNote: "Tour timings, transport schedules, accommodation and optional activities are subject to confirmation at the time of booking.",

  relatedPackageIds: [
    "turkey-in-depth",
    "best-of-jordan",
    "ancient-egypt-nile-cruise"
  ]
},
{
  slug: "peru-undone-16-days",
  title: "Peru Undone in 16 Days",
  titleAccent: "Peru Undone in 16 Days",
  headingBefore: "Discover",
  headingAccent: "Peru",
  eyebrow: "PERU · CULTURE · NATURE · DISCOVERY",
  durationDays: 16,
  nights: 15,
  countries: 1,
  price: 885309,
  priceNote: "INR 8,85,309 per person",
  bestTime: "May to September is generally the drier season for the Andes; coastal weather varies by region.",
  heroImage: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
  heroAlt: "Andean mountains and Peruvian landscapes",

  overview: [
    "Discover Peru's Pacific coast, desert landscapes, colonial cities and Andean heritage on a 16-day journey.",
    "Explore Paracas, the Ballestas Islands, Huacachina, the Nazca Lines and Arequipa before travelling to Lake Titicaca and its traditional island communities.",
    "Continue along the Route of the Sun to Cusco, the Sacred Valley and Machu Picchu, then experience the spectacular landscapes of Rainbow Mountain."
  ],

  highlights: [
    {
      icon: "heritage",
      value: "Ballestas Islands",
      label: "Wildlife experience",
      note: "Explore the coastal wildlife and dramatic scenery of the Ballestas Islands."
    },
    {
      icon: "mountain",
      value: "Nazca Lines",
      label: "Desert mystery",
      note: "Discover the extraordinary geoglyphs etched into the Nazca Desert."
    },
    {
      icon: "cities",
      value: "Arequipa",
      label: "Colonial heritage",
      note: "Explore the historic architecture and cultural atmosphere of the White City."
    },
    {
      icon: "heritage",
      value: "Lake Titicaca",
      label: "Island culture",
      note: "Meet local communities and discover Uros, Amantaní and Taquile."
    },
    {
      icon: "heritage",
      value: "Machu Picchu",
      label: "Inca heritage",
      note: "Explore the remarkable mountain citadel of the Inca civilisation."
    },
    {
      icon: "mountain",
      value: "Rainbow Mountain",
      label: "Andean adventure",
      note: "Experience the colourful mountain slopes beneath the Ausangate region."
    }
  ],

  summary: [
    { days: "Day 1", country: "Peru", places: "Lima", stay: "Lima hotel" },
    { days: "Day 2", country: "Peru", places: "Lima to Paracas", stay: "Paracas hotel" },
    { days: "Day 3", country: "Peru", places: "Paracas, Ica and Huacachina", stay: "Huacachina area" },
    { days: "Day 4", country: "Peru", places: "Huacachina, Nazca and Arequipa", stay: "Arequipa hotel" },
    { days: "Day 5", country: "Peru", places: "Arequipa", stay: "Arequipa hotel" },
    { days: "Day 6", country: "Peru", places: "Arequipa to Puno", stay: "Puno hotel" },
    { days: "Day 7", country: "Peru", places: "Puno, Uros and Amantaní", stay: "Amantaní homestay" },
    { days: "Day 8", country: "Peru", places: "Amantaní, Taquile and Puno", stay: "Puno hotel" },
    { days: "Day 9", country: "Peru", places: "Puno to Cusco", stay: "Cusco hotel" },
    { days: "Day 10", country: "Peru", places: "Cusco", stay: "Cusco hotel" },
    { days: "Day 11", country: "Peru", places: "Cusco, Moray and Maras", stay: "Cusco hotel" },
    { days: "Day 12", country: "Peru", places: "Pisac, Ollantaytambo and Machu Picchu Pueblo", stay: "Machu Picchu Pueblo hotel" },
    { days: "Day 13", country: "Peru", places: "Machu Picchu and Cusco", stay: "Cusco hotel" },
    { days: "Day 14", country: "Peru", places: "Cusco and Rainbow Mountain", stay: "Cusco hotel" },
    { days: "Day 15", country: "Peru", places: "Cusco to Lima", stay: "Lima hotel" },
    { days: "Day 16", country: "Peru", places: "Lima and departure", stay: "End of tour" }
  ],

  routeStops: [
    {
      label: "Lima",
      country: "Peru",
      dayRange: "Days 1, 15–16",
      coords: [-12.0464, -77.0428]
    },
    {
      label: "Paracas",
      country: "Peru",
      dayRange: "Days 2–3",
      coords: [-13.835, -76.25]
    },
    {
      label: "Huacachina",
      country: "Peru",
      dayRange: "Days 3–4",
      coords: [-14.0875, -75.7626]
    },
    {
      label: "Nazca",
      country: "Peru",
      dayRange: "Day 4",
      coords: [-14.835, -74.9328]
    },
    {
      label: "Arequipa",
      country: "Peru",
      dayRange: "Days 4–6",
      coords: [-16.409, -71.5375]
    },
    {
      label: "Puno",
      country: "Peru",
      dayRange: "Days 6–9",
      coords: [-15.8402, -70.0219]
    },
    {
      label: "Lake Titicaca",
      country: "Peru",
      dayRange: "Days 7–8",
      coords: [-15.765, -69.45]
    },
    {
      label: "Cusco",
      country: "Peru",
      dayRange: "Days 9–15",
      coords: [-13.532, -71.9675]
    },
    {
      label: "Machu Picchu",
      country: "Peru",
      dayRange: "Days 12–13",
      coords: [-13.1631, -72.545]
    },
    {
      label: "Rainbow Mountain",
      country: "Peru",
      dayRange: "Day 14",
      coords: [-13.869, -71.302]
    }
  ],

  routeTitle: "A Journey Through Peru",
  routeDescription: "Follow Peru's Pacific coast before travelling through the Andes, Lake Titicaca, Cusco, the Sacred Valley and Machu Picchu.",
  routeNote: "Route-stop coordinates are approximate city or landmark reference points for map display.",

  chapters: [
    {
      id: "peru-undone-16-days",
      country: "Peru",
      dayRange: "Days 1–16",
      image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
      imageAlt: "Andean mountain scenery in Peru",
      intro: "A wide-ranging exploration of Peru, from the Pacific coast and desert landscapes to ancient Inca sites and the high Andes.",
      days: [
        {
          day: 1,
          title: "Arrival in Lima",
          image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
          paragraphs: [
            "Arrive in Lima, Peru's lively capital on the Pacific coast. The city combines colonial architecture, historic neighbourhoods and a celebrated food culture.",
            "Transfer to your hotel and take time to settle in after your journey. Depending on your arrival time, you may explore the surrounding area or enjoy the city's restaurants.",
            "The rest of the day is at leisure before the journey continues towards Peru's southern coastline."
          ],
          accommodation: "Hotel in Lima.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Arrival transfer; confirm airport transfer arrangements."
        },
        {
          day: 2,
          title: "Lima to Paracas",
          image: "https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg",
          paragraphs: [
            "Leave Lima and travel south along the Pacific coast towards Paracas. The route offers views of the coastal desert, where arid landscapes meet the ocean.",
            "On arrival, settle into the coastal town and enjoy time at leisure. Paracas is the gateway to the nearby marine reserve and the Ballestas Islands.",
            "Prepare for the next day's exploration of the region's remarkable wildlife and coastal scenery."
          ],
          accommodation: "Hotel in Paracas.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Road transfer from Lima to Paracas."
        },
        {
          day: 3,
          title: "Paracas, Ica and Huacachina",
          image: "https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg",
          paragraphs: [
            "Discover the coastal landscapes around Paracas and the nearby Ballestas Islands, known for their marine wildlife and dramatic rock formations.",
            "Continue towards Ica, a region associated with vineyards and traditional Peruvian pisco production. Enjoy a visit to a local vineyard, subject to the itinerary arrangements.",
            "Later, visit Huacachina, a desert oasis surrounded by enormous sand dunes. Enjoy the striking scenery and the atmosphere of this unusual settlement."
          ],
          accommodation: "Accommodation in the Huacachina or Ica area; confirm the property with the supplier.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Road transfers and scheduled local excursions; boat excursion subject to sea conditions."
        },
        {
          day: 4,
          title: "Huacachina, Nazca and Arequipa",
          image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
          paragraphs: [
            "Continue south through Peru's desert landscapes towards Nazca, famous for its enormous geoglyphs etched into the arid plateau.",
            "The Nazca Lines depict a range of shapes and figures and remain one of the country's most fascinating archaeological mysteries. An aerial viewing experience may be available as an optional activity, subject to arrangements.",
            "Continue the journey towards Arequipa, a beautiful city set beneath the surrounding volcanic peaks."
          ],
          accommodation: "Hotel in Arequipa.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Long-distance road journey; confirm the transport schedule and any optional flight."
        },
        {
          day: 5,
          title: "Explore Arequipa",
          image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
          paragraphs: [
            "Spend the day discovering Arequipa, often called the White City because of its distinctive buildings made from pale volcanic stone.",
            "Explore the historic centre, its traditional streets and colonial architecture. The city's main square and surrounding buildings offer an insight into its cultural and architectural heritage.",
            "Enjoy time to discover local cafés, markets and viewpoints, with the dramatic volcanic landscape providing a striking backdrop."
          ],
          accommodation: "Hotel in Arequipa.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Local sightseeing and transfers as arranged."
        },
        {
          day: 6,
          title: "Arequipa to Puno",
          image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
          paragraphs: [
            "Depart Arequipa and travel towards Puno, the gateway to Lake Titicaca. The journey crosses the high-altitude landscapes of the Peruvian Andes.",
            "Along the way, enjoy views of open plains, mountain scenery and traditional rural settlements.",
            "Arrive in Puno and settle into your accommodation before the upcoming visit to the communities and islands of Lake Titicaca."
          ],
          accommodation: "Hotel in Puno.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Road transfer from Arequipa to Puno."
        },
        {
          day: 7,
          title: "Puno, Uros Floating Islands and Amantaní",
          image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
          paragraphs: [
            "Travel across Lake Titicaca to visit the Uros Floating Islands, remarkable man-made islands constructed from layers of totora reeds.",
            "Learn about the traditions and daily life of the Uros communities and discover how the reeds are used to build their homes and floating platforms.",
            "Continue by boat to Amantaní Island, where you will experience the local community and spend the night in a homestay. This offers an opportunity to learn about island life and local customs."
          ],
          accommodation: "Community homestay on Amantaní Island.",
          meals: "Meals as specified in the confirmed package; confirm the homestay meal arrangements.",
          travel: "Boat journey across Lake Titicaca."
        },
        {
          day: 8,
          title: "Amantaní, Taquile and Return to Puno",
          image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
          paragraphs: [
            "Leave Amantaní and continue by boat to Taquile Island, known for its traditional community life and distinctive textile traditions.",
            "Explore the island and discover its scenic paths, agricultural terraces and views across the deep blue waters of Lake Titicaca.",
            "After the visit, return by boat to Puno and enjoy the evening at leisure."
          ],
          accommodation: "Hotel in Puno.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Boat transfers between Amantaní, Taquile and Puno."
        },
        {
          day: 9,
          title: "Puno to Cusco – Route of the Sun",
          image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
          paragraphs: [
            "Travel from Puno to Cusco along the scenic Route of the Sun, crossing the high Andean plateau and passing through traditional towns and mountain landscapes.",
            "The journey connects two of Peru's most important cultural destinations and offers opportunities to appreciate the region's history and scenery.",
            "Arrive in Cusco, the former capital of the Inca Empire, and settle into your hotel."
          ],
          accommodation: "Hotel in Cusco.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Road journey from Puno to Cusco; confirm whether the service is a sightseeing coach or private transfer."
        },
        {
          day: 10,
          title: "Discover Cusco",
          image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
          paragraphs: [
            "Explore Cusco, a city where Inca foundations and Spanish colonial architecture come together in a remarkable historic setting.",
            "Discover its traditional streets, atmospheric plazas and historic buildings. The city is also an ideal place to learn more about the Inca civilisation and its lasting influence on the region.",
            "Enjoy time at leisure to explore local markets, cafés and artisan shops while acclimatising to the altitude."
          ],
          accommodation: "Hotel in Cusco.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Local sightseeing and transfers as arranged."
        },
        {
          day: 11,
          title: "Moray and Maras",
          image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
          paragraphs: [
            "Travel into the Sacred Valley to discover the remarkable agricultural terraces of Moray. These circular terraces are believed to have been used by the Incas for agricultural experimentation.",
            "Continue to Maras, famous for its extensive salt ponds built into the mountainside. The terraced pools create a striking landscape and remain part of a traditional salt-harvesting operation.",
            "Return to Cusco after exploring these distinctive examples of Andean ingenuity and landscape adaptation."
          ],
          accommodation: "Hotel in Cusco.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Road excursion from Cusco to Moray and Maras."
        },
        {
          day: 12,
          title: "Sacred Valley and Journey to Machu Picchu Pueblo",
          image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
          paragraphs: [
            "Begin the day in the Sacred Valley with a visit to Pisac, known for its archaeological remains, traditional market and impressive mountain setting.",
            "Continue to Ollantaytambo, an important Inca settlement with remarkable stone terraces and archaeological structures.",
            "Later, travel by train through the beautiful mountain scenery towards Machu Picchu Pueblo, also known as Aguas Calientes, where you will spend the night before visiting the famous citadel."
          ],
          accommodation: "Hotel in Machu Picchu Pueblo.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Road sightseeing and train journey to Machu Picchu Pueblo."
        },
        {
          day: 13,
          title: "Discover Machu Picchu",
          image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
          paragraphs: [
            "Today is dedicated to Machu Picchu, the remarkable Inca citadel set high among the Andes. Travel from Machu Picchu Pueblo to the archaeological site according to the confirmed entry arrangements.",
            "Explore the ancient stone structures, terraces and ceremonial areas while learning about the history and significance of this extraordinary UNESCO World Heritage Site.",
            "After your visit, return by train towards Cusco and continue to your hotel."
          ],
          accommodation: "Hotel in Cusco.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Local transfer to Machu Picchu, guided site visit and return train journey."
        },
        {
          day: 14,
          title: "Rainbow Mountain Excursion",
          image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
          paragraphs: [
            "Set out early from Cusco for an excursion towards Rainbow Mountain, known for its striking bands of mineral colours across the Andean slopes.",
            "The journey takes you into the high-altitude landscapes beneath the Ausangate region. Enjoy the spectacular mountain scenery and the distinctive colours that make this destination so recognisable.",
            "After the excursion, return to Cusco. The hike takes place at high altitude, so a good level of fitness and proper acclimatisation are important."
          ],
          accommodation: "Hotel in Cusco.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Early-morning road transfer and high-altitude hiking excursion."
        },
        {
          day: 15,
          title: "Cusco to Lima",
          image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
          paragraphs: [
            "Transfer to the airport for your flight from Cusco to Lima.",
            "On arrival in the capital, transfer to your hotel and enjoy the remainder of the day at leisure.",
            "You may choose to explore Lima's neighbourhoods, sample local cuisine or relax before the final day of your Peruvian journey."
          ],
          accommodation: "Hotel in Lima.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Airport transfer and domestic flight from Cusco to Lima."
        },
        {
          day: 16,
          title: "Departure from Lima",
          image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
          paragraphs: [
            "Enjoy breakfast and some final time in Lima, depending on your departure schedule.",
            "At the appropriate time, transfer to the airport for your onward flight.",
            "Your 16-day journey through Peru concludes with memories of its coastal landscapes, ancient cultures, mountain scenery and unforgettable historic sites."
          ],
          accommodation: "No overnight stay; tour concludes.",
          meals: "Meals as specified in the confirmed package.",
          travel: "Airport transfer for departure; confirm transfer arrangements."
        }
      ]
    }
  ],

  included: [
    "Accommodation during the itinerary as specified by the supplier.",
    "Scheduled sightseeing and excursions described in the itinerary.",
    "Visit to the Ballestas Islands, subject to the confirmed programme and sea conditions.",
    "Visits to the Uros, Amantaní and Taquile communities on Lake Titicaca.",
    "Sacred Valley and Machu Picchu sightseeing as arranged.",
    "Transport between destinations as specified in the confirmed package."
  ],

  includedNote: "Confirm the final package inclusions, domestic flights, train tickets, entrance fees, guide services, meals and transfers with the supplier before publishing.",

  excluded: [
    "International flights unless specifically included.",
    "Optional Nazca Lines scenic flight.",
    "Optional activities not listed as included.",
    "Personal expenses and purchases.",
    "Meals and drinks not specified in the confirmed package.",
    "Travel insurance and visa expenses.",
    "Tips and gratuities unless specifically included."
  ],

  travelInfo: [
    {
      country: "Peru",
      blocks: [
        {
          icon: "wallet",
          title: "Currency",
          body: "The official currency is the Peruvian sol (PEN). Carry some local currency for small purchases, markets and local expenses."
        },
        {
          icon: "shield",
          title: "Altitude and Health",
          body: "Several destinations are at high altitude. Allow time to acclimatise, stay hydrated and follow local guidance during high-altitude excursions."
        },
        {
          icon: "stamp",
          title: "Visa",
          body: "Entry requirements depend on your nationality and passport. Check the latest requirements before travelling."
        },
        {
          icon: "calendar",
          title: "Best Time to Visit",
          body: "May to September is generally the drier period for the Andes. Coastal and regional weather conditions can vary."
        },
        {
          icon: "heart",
          title: "Travel Experience",
          body: "Expect a varied journey with coastal excursions, long-distance road travel, boat trips, cultural visits, train journeys and high-altitude walks."
        }
      ]
    }
  ],

  travelInfoNote: "High-altitude activities, boat excursions, train schedules and site access are subject to local conditions and supplier confirmation.",

  relatedPackageIds: [
    "peru-lima-cusco-machu-picchu-puno",
    "best-of-patagonia-argentina-chile-11-days",
    "patagonia-peaks-glaciers-13-days",
    "patagonia-highlights-buenos-aires-santiago-12-days"
  ]
},
{
  slug: 'peru-lima-cusco-machu-picchu-puno',
  title: 'Peru: Lima, Cusco, Machu Picchu and Puno',
  titleAccent: 'Lima, Cusco, Machu Picchu and Puno',
  headingBefore: 'Discover',
  headingAccent: 'Peru',
  eyebrow: 'PERU · CULTURE · NATURE · DISCOVERY',
  durationDays: 11,
  nights: 10,
  countries: 1,
  price: 485000,
  priceNote: 'INR 4,85,000 per person; source lists 10N11D',
  bestTime: 'May to September is generally the drier season for the Andes.',
  heroImage: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg',
  heroAlt: 'Andean mountains and Peruvian landscapes',

  overview: [
    "Combine Peru's capital and Pacific coast with the Andes, Machu Picchu, Rainbow Mountain, Humantay Lake and Lake Titicaca.",
    'The route includes a Ballestas Islands excursion, Ica vineyard visit and Huacachina desert oasis before flying to Cusco.',
    'Explore the Sacred Valley, Machu Picchu and high-altitude landscapes before travelling the Route of the Sun to Puno and Lake Titicaca.'
  ],

  highlights: [
    {
      icon: 'heritage',
      value: 'Paracas Marine Reserve',
      label: 'Coastal Discovery',
      note: 'Explore the coastal landscapes and wildlife around the Paracas region.'
    },
    {
      icon: 'yurt',
      value: 'Huacachina Oasis',
      label: 'Desert Escape',
      note: 'Discover the desert oasis surrounded by the dramatic dunes of Ica.'
    },
    {
      icon: 'heritage',
      value: 'Machu Picchu',
      label: 'Inca Heritage',
      note: 'Visit the remarkable Inca citadel set high in the Andes.'
    },
    {
      icon: 'mountain',
      value: 'Rainbow Mountain',
      label: 'Andean Scenery',
      note: 'Experience the striking coloured mountain landscapes near Cusco.'
    },
    {
      icon: 'mountain',
      value: 'Humantay Lake',
      label: 'Nature',
      note: 'Discover a beautiful high-altitude lake surrounded by mountain scenery.'
    },
    {
      icon: 'cities',
      value: 'Lake Titicaca',
      label: 'Local Culture',
      note: 'Explore the lake and its traditional island communities.'
    }
  ],

  summary: [
    {
      days: 'Day 1',
      country: 'Peru',
      places: 'Arrival in Lima',
      stay: 'Overnight in Lima; hotel to be confirmed.'
    },
    {
      days: 'Day 2',
      country: 'Peru',
      places: 'Lima – Paracas – Ica – Huacachina',
      stay: 'Overnight in the Ica or Huacachina area; confirm property.'
    },
    {
      days: 'Day 3',
      country: 'Peru',
      places: 'Lima to Cusco',
      stay: 'Overnight in Cusco; hotel to be confirmed.'
    },
    {
      days: 'Day 4',
      country: 'Peru',
      places: 'Sacred Valley – Chinchero – Maras – Moray – Aguas Calientes',
      stay: 'Overnight in Aguas Calientes; confirm property.'
    },
    {
      days: 'Day 5',
      country: 'Peru',
      places: 'Machu Picchu – Cusco',
      stay: 'Overnight in Cusco; hotel to be confirmed.'
    },
    {
      days: 'Day 6',
      country: 'Peru',
      places: 'Rainbow Mountain',
      stay: 'Overnight in Cusco; hotel to be confirmed.'
    },
    {
      days: 'Day 7',
      country: 'Peru',
      places: 'Humantay Lake',
      stay: 'Overnight in Cusco; hotel to be confirmed.'
    },
    {
      days: 'Day 8',
      country: 'Peru',
      places: 'Cusco to Puno – Route of the Sun',
      stay: 'Overnight in Puno; hotel to be confirmed.'
    },
    {
      days: 'Day 9',
      country: 'Peru',
      places: 'Lake Titicaca – Uros and Taquile Islands',
      stay: 'Overnight in Puno; hotel to be confirmed.'
    },
    {
      days: 'Day 10',
      country: 'Peru',
      places: 'Puno – Juliaca Airport',
      stay: 'Overnight arrangement to be confirmed against flight schedule.'
    },
    {
      days: 'Day 11',
      country: 'Peru',
      places: 'Programme completion / onward transfer',
      stay: 'Departure.'
    }
  ],

  routeStops: [
    {
      label: 'Lima',
      country: 'Peru',
      dayRange: 'Day 1',
      coords: [-12.0464, -77.0428]
    },
    {
      label: 'Paracas',
      country: 'Peru',
      dayRange: 'Day 2',
      coords: [-13.835, -76.25]
    },
    {
      label: 'Huacachina',
      country: 'Peru',
      dayRange: 'Day 2',
      coords: [-14.0875, -75.7626]
    },
    {
      label: 'Cusco',
      country: 'Peru',
      dayRange: 'Days 3–7',
      coords: [-13.532, -71.9675]
    },
    {
      label: 'Sacred Valley',
      country: 'Peru',
      dayRange: 'Day 4',
      coords: [-13.226, -72.297]
    },
    {
      label: 'Machu Picchu',
      country: 'Peru',
      dayRange: 'Day 5',
      coords: [-13.1631, -72.545]
    },
    {
      label: 'Rainbow Mountain',
      country: 'Peru',
      dayRange: 'Day 6',
      coords: [-13.869, -71.302]
    },
    {
      label: 'Humantay Lake',
      country: 'Peru',
      dayRange: 'Day 7',
      coords: [-13.412, -72.624]
    },
    {
      label: 'Puno',
      country: 'Peru',
      dayRange: 'Days 8–10',
      coords: [-15.8402, -70.0219]
    },
    {
      label: 'Lake Titicaca',
      country: 'Peru',
      dayRange: 'Day 9',
      coords: [-15.765, -69.5]
    }
  ],

  routeTitle: 'A Journey Through Peru',
  routeDescription: 'Travel from Lima and the Pacific coast into the Andes, discovering Cusco, Machu Picchu, Rainbow Mountain, Humantay Lake and Lake Titicaca.',
  routeNote: 'Route-stop coordinates are approximate reference points for map display. Confirm the final transport sequence and airport arrangements before publishing.',

  chapters: [
    {
      id: 'peru-lima-cusco-machu-picchu-puno',
      country: 'Peru',
      dayRange: 'Days 1–11',
      image: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg',
      imageAlt: 'Mountain scenery in the Peruvian Andes',
      intro: "Discover Peru through its coastal landscapes, ancient Inca heritage, mountain scenery and traditional communities around Lake Titicaca.",
      days: [
        {
          day: 1,
          title: 'Arrival in Lima',
          image: 'https://images.pexels.com/photos/2444403/pexels-photo-2444403.jpeg',
          paragraphs: [
            'Arrive in Lima, Peru’s capital, and transfer to your accommodation.',
            'The remainder of the day is available to relax after your journey or explore the surrounding neighbourhood at your own pace.'
          ],
          accommodation: 'Overnight in Lima; hotel name and category to be confirmed.',
          meals: 'Meals not specified in the available itinerary details.',
          travel: 'Arrival transfer; confirm whether it is included.'
        },
        {
          day: 2,
          title: 'Paracas, Ica and Huacachina',
          image: 'https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg',
          paragraphs: [
            'Travel south from Lima towards the Paracas region and the Pacific coast.',
            'Explore the Ballestas Islands area and discover the coastal scenery and marine environment.',
            'Continue towards Ica for a vineyard visit before discovering Huacachina, the desert oasis surrounded by impressive sand dunes.'
          ],
          accommodation: 'Overnight in the Ica or Huacachina area; confirm the property.',
          meals: 'Meals not specified in the available itinerary details.',
          travel: 'Road journey from Lima through Paracas and Ica; confirm excursions and transport inclusions.'
        },
        {
          day: 3,
          title: 'Lima to Cusco',
          image: 'https://images.pexels.com/photos/259967/pexels-photo-259967.jpeg',
          paragraphs: [
            'Transfer for your onward journey from Lima to Cusco.',
            'On arrival, settle into your accommodation and allow time to adjust to the altitude.',
            'Enjoy the remainder of the day at a relaxed pace.'
          ],
          accommodation: 'Overnight in Cusco; hotel name and category to be confirmed.',
          meals: 'Meals not specified in the available itinerary details.',
          travel: 'Flight or other transfer from Lima to Cusco; confirm the booking arrangement.'
        },
        {
          day: 4,
          title: 'Sacred Valley, Chinchero, Maras and Moray',
          image: 'https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg',
          paragraphs: [
            'Discover the Sacred Valley and its remarkable Andean landscapes.',
            'Visit Chinchero, known for its traditional culture and textile heritage.',
            'Continue to the Maras salt terraces and the circular agricultural terraces of Moray.',
            'Proceed towards the railway connection for Aguas Calientes, the gateway to Machu Picchu.'
          ],
          accommodation: 'Overnight in Aguas Calientes; confirm the property.',
          meals: 'Meals not specified in the available itinerary details.',
          travel: 'Road transfers and onward rail journey; confirm ticket and transfer inclusions.'
        },
        {
          day: 5,
          title: 'Machu Picchu',
          image: 'https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg',
          paragraphs: [
            'Visit Machu Picchu, the celebrated Inca citadel set high in the Andes.',
            'Explore its stone structures, terraces and mountain surroundings while learning about the history and significance of this remarkable site.',
            'After the visit, return towards Cusco according to the confirmed train and transfer arrangements.'
          ],
          accommodation: 'Overnight in Cusco; hotel name and category to be confirmed.',
          meals: 'Meals not specified in the available itinerary details.',
          travel: 'Local transport, train and return transfers; confirm the exact arrangements.'
        },
        {
          day: 6,
          title: 'Rainbow Mountain',
          image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg',
          paragraphs: [
            'Set out from Cusco towards the high-altitude landscapes of Rainbow Mountain.',
            'Discover the striking natural bands of colour across the mountain slopes and the surrounding Andean scenery.',
            'Return to Cusco after the excursion.'
          ],
          accommodation: 'Overnight in Cusco; hotel name and category to be confirmed.',
          meals: 'Meals not specified in the available itinerary details.',
          travel: 'Excursion by road with walking at altitude; confirm transport and guide arrangements.'
        },
        {
          day: 7,
          title: 'Humantay Lake',
          image: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg',
          paragraphs: [
            'Travel towards the mountain region surrounding Humantay Lake.',
            'Enjoy the dramatic scenery of the turquoise lake beneath the snow-capped Andean peaks.',
            'After time to appreciate the landscape, return to Cusco.'
          ],
          accommodation: 'Overnight in Cusco; hotel name and category to be confirmed.',
          meals: 'Meals not specified in the available itinerary details.',
          travel: 'Road excursion and high-altitude walk; confirm transport and guide arrangements.'
        },
        {
          day: 8,
          title: 'Cusco to Puno – Route of the Sun',
          image: 'https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg',
          paragraphs: [
            'Depart Cusco and travel towards Puno through the Andean highlands.',
            'The journey follows the Route of the Sun, passing through landscapes and cultural areas between the two destinations.',
            'Arrive in Puno, located beside Lake Titicaca.'
          ],
          accommodation: 'Overnight in Puno; hotel name and category to be confirmed.',
          meals: 'Meals not specified in the available itinerary details.',
          travel: 'Overland journey from Cusco to Puno; confirm the transport service and sightseeing stops.'
        },
        {
          day: 9,
          title: 'Lake Titicaca – Uros and Taquile Islands',
          image: 'https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg',
          paragraphs: [
            'Explore Lake Titicaca, one of the most distinctive high-altitude lake regions in South America.',
            'Visit the Uros floating islands and learn about the traditional way of life associated with their reed-built communities.',
            'Continue to Taquile Island, known for its cultural traditions and scenic views across the lake.',
            'Return to Puno after the island visits.'
          ],
          accommodation: 'Overnight in Puno; hotel name and category to be confirmed.',
          meals: 'Meals not specified in the available itinerary details.',
          travel: 'Boat excursion on Lake Titicaca; confirm boat and island visit arrangements.'
        },
        {
          day: 10,
          title: 'Puno to Juliaca Airport',
          image: 'https://images.pexels.com/photos/2444403/pexels-photo-2444403.jpeg',
          paragraphs: [
            'Transfer from Puno towards Juliaca Airport for your onward journey.',
            'The exact schedule and overnight arrangement depend on the confirmed flight timings and final supplier programme.'
          ],
          accommodation: 'Overnight arrangement requires confirmation against the final flight schedule.',
          meals: 'Meals not specified in the available itinerary details.',
          travel: 'Transfer from Puno to Juliaca Airport; confirm flight details and transfer inclusion.'
        },
        {
          day: 11,
          title: 'Programme Completion',
          image: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg',
          paragraphs: [
            'Complete the Peru programme and continue with your onward travel arrangements.',
            'Departure transfer and final arrangements should be confirmed with the supplier.'
          ],
          accommodation: 'No overnight stay specified.',
          meals: 'Meals not specified in the available itinerary details.',
          travel: 'Onward transfer; confirm departure city, flight and transfer arrangements.'
        }
      ]
    }
  ],

  included: [
    'Services and experiences specifically confirmed in the final supplier itinerary.',
    'Accommodation and transfers only as confirmed in the final booking documentation.',
    'Sightseeing and excursions where explicitly included in the supplier package.'
  ],
  includedNote: 'The available itinerary summary does not establish a complete list of inclusions. Confirm accommodation, flights, rail tickets, entrance fees, guides and meals with the supplier before publishing.',

  excluded: [
    'International airfare unless separately confirmed.',
    'Optional Nazca Lines scenic flight.',
    'Meals and activities not explicitly stated as included.',
    'Travel insurance, visa charges, tips and personal expenses.'
  ],

  travelInfo: [
    {
      country: 'Peru',
      blocks: [
        {
          icon: 'wallet',
          title: 'Currency',
          body: 'The local currency is the Peruvian Sol (PEN). Carry a suitable payment method and some local currency for personal expenses.'
        },
        {
          icon: 'shield',
          title: 'Travel Essentials',
          body: 'Carry your passport, booking confirmations and travel documents. Pack comfortable walking shoes and clothing suited to the region’s weather and planned activities. Allow time to adjust to high altitude.'
        },
        {
          icon: 'stamp',
          title: 'Visa',
          body: 'Visa and entry requirements depend on your nationality and transit route. Check current official requirements before booking.'
        },
        {
          icon: 'calendar',
          title: 'Best Time to Visit',
          body: 'May to September is generally the drier season for the Andes. Coastal and other regional weather conditions vary.'
        },
        {
          icon: 'heart',
          title: 'Local Experiences',
          body: 'The journey combines coastal landscapes, Inca heritage, Andean nature and traditional island communities around Lake Titicaca.'
        }
      ]
    }
  ],

  travelInfoNote: 'Seasonal guidance and general travel information are included for planning context. Check current local conditions and official travel advice before departure.',

  relatedPackageIds: [
    'peru-undone-16-days',
    'best-of-patagonia-argentina-chile-11-days',
    'patagonia-peaks-glaciers-13-days',
    'patagonia-highlights-buenos-aires-santiago-12-days'
  ]
},



{
  slug: 'best-of-patagonia-argentina-chile-11-days',
  title: 'Best of Patagonia: Argentina and Chile – 11 Days',
  titleAccent: 'Argentina and Chile – 11 Days',
  headingBefore: 'Discover',
  headingAccent: 'Argentina and Chile',
  eyebrow: 'ARGENTINA AND CHILE · CULTURE · NATURE · DISCOVERY',
  durationDays: 11,
  nights: 10,
  countries: 2,
  price: 733265,
  priceNote: 'INR 7,33,265 per person',
  bestTime: 'October to April is generally the main travel season for Patagonia; conditions vary by region.',
  heroImage: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
  heroAlt: 'Patagonian mountains, lakes and glaciers',

  overview: [
    'Explore the dramatic landscapes of Patagonia across Argentina and Chile, combining vibrant cities, glaciers, lakes and mountain national parks.',
    'Travel from Buenos Aires to Ushuaia for Tierra del Fuego National Park and Beagle Channel navigation, then continue to El Calafate and Perito Moreno Glacier.',
    'Cross into Chile for Puerto Natales, Torres del Paine and glacier scenery before finishing in Santiago.'
  ],

  highlights: [
    {
      icon: 'cities',
      value: 'Ushuaia',
      label: 'End of the World',
      note: 'Discover the southernmost city and its remarkable Patagonian surroundings.'
    },
    {
      icon: 'mountain',
      value: 'Beagle Channel',
      label: 'Scenic Navigation',
      note: 'Cruise through dramatic coastal scenery and observe local wildlife.'
    },
    {
      icon: 'mountain',
      value: 'Perito Moreno Glacier',
      label: 'Ice Adventure',
      note: 'Experience the spectacular glacier and its surrounding landscapes.'
    },
    {
      icon: 'heritage',
      value: 'Torres del Paine',
      label: 'National Park',
      note: 'Explore one of Patagonia’s most celebrated mountain landscapes.'
    },
    {
      icon: 'mountain',
      value: 'Grey Glacier',
      label: 'Glacier Views',
      note: 'Discover floating icebergs and spectacular views around Grey Lake.'
    },
    {
      icon: 'cities',
      value: 'Santiago',
      label: 'City Discovery',
      note: 'Finish the journey in Chile’s vibrant capital city.'
    }
  ],

  summary: [
    {
      days: 'Day 1',
      country: 'Argentina',
      places: 'Buenos Aires',
      stay: 'Overnight in Buenos Aires.'
    },
    {
      days: 'Day 2',
      country: 'Argentina',
      places: 'Buenos Aires – Ushuaia',
      stay: 'Overnight in Ushuaia.'
    },
    {
      days: 'Day 3',
      country: 'Argentina',
      places: 'Tierra del Fuego National Park – Beagle Channel',
      stay: 'Overnight in Ushuaia.'
    },
    {
      days: 'Day 4',
      country: 'Argentina',
      places: 'Ushuaia – Escondido Lake – Off-road Adventure',
      stay: 'Overnight in Ushuaia.'
    },
    {
      days: 'Day 5',
      country: 'Argentina',
      places: 'Ushuaia – El Calafate',
      stay: 'Overnight in El Calafate.'
    },
    {
      days: 'Day 6',
      country: 'Argentina',
      places: 'Perito Moreno Glacier',
      stay: 'Overnight in El Calafate.'
    },
    {
      days: 'Day 7',
      country: 'Argentina – Chile',
      places: 'El Calafate – Puerto Natales',
      stay: 'Overnight in Puerto Natales.'
    },
    {
      days: 'Day 8',
      country: 'Chile',
      places: 'Milodón Cave – Torres del Paine – Grey Lake',
      stay: 'Overnight in Puerto Natales.'
    },
    {
      days: 'Day 9',
      country: 'Chile',
      places: 'Balmaceda Glacier – Serrano Glacier',
      stay: 'Overnight in Puerto Natales.'
    },
    {
      days: 'Day 10',
      country: 'Chile',
      places: 'Puerto Natales – Santiago',
      stay: 'Overnight in Santiago.'
    },
    {
      days: 'Day 11',
      country: 'Chile',
      places: 'Santiago – Departure',
      stay: 'Departure.'
    }
  ],

  routeStops: [
    {
      label: 'Buenos Aires',
      country: 'Argentina',
      dayRange: 'Day 1',
      coords: [-34.6037, -58.3816]
    },
    {
      label: 'Ushuaia',
      country: 'Argentina',
      dayRange: 'Days 2–4',
      coords: [-54.8019, -68.303]
    },
    {
      label: 'El Calafate',
      country: 'Argentina',
      dayRange: 'Days 5–6',
      coords: [-50.337, -72.2648]
    },
    {
      label: 'Puerto Natales',
      country: 'Chile',
      dayRange: 'Days 7–9',
      coords: [-51.729, -72.506]
    },
    {
      label: 'Torres del Paine',
      country: 'Chile',
      dayRange: 'Day 8',
      coords: [-50.9423, -73.4068]
    },
    {
      label: 'Santiago',
      country: 'Chile',
      dayRange: 'Days 10–11',
      coords: [-33.4489, -70.6693]
    }
  ],

  routeTitle: 'A Journey Through Argentina and Chile',
  routeDescription: 'Follow the journey from Buenos Aires to Ushuaia, El Calafate, Puerto Natales, Torres del Paine and Santiago.',
  routeNote: 'Route-stop coordinates are approximate city or landmark reference points for map display. Verify transport connections and exact stop locations before publishing.',

  chapters: [
    {
      id: 'best-of-patagonia-argentina-chile-11-days',
      country: 'Argentina and Chile',
      dayRange: 'Days 1–11',
      image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
      imageAlt: 'Patagonian mountains, lakes and glaciers',
      intro: 'Explore the dramatic landscapes of Patagonia across Argentina and Chile, combining vibrant cities, glaciers, lakes and mountain national parks.',
      days: [
        {
          day: 1,
          title: 'Arrival in Buenos Aires',
          image: 'https://images.pexels.com/photos/2444403/pexels-photo-2444403.jpeg',
          paragraphs: [
            'Arrive at Buenos Aires International Airport, where you will be met and transferred to your hotel.',
            'The remainder of the day is free to relax or explore the wonders of Buenos Aires at your own pace.',
            'Discover the city’s lively streets, architecture and local atmosphere.'
          ],
          accommodation: 'Overnight in Buenos Aires; hotel details to be confirmed.',
          meals: 'Meals as specified in the final supplier itinerary.',
          travel: 'Airport pickup and hotel transfer.'
        },
        {
          day: 2,
          title: 'Buenos Aires to Ushuaia',
          image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
          paragraphs: [
            'Travel from Buenos Aires to Ushuaia, the remarkable city often known as the End of the World.',
            'On arrival, a vehicle will meet you at the airport and transfer you to your hotel.',
            'Enjoy time to settle in and acclimatise before the adventures planned for the following days.'
          ],
          accommodation: 'Overnight in Ushuaia; hotel details to be confirmed.',
          meals: 'Meals as specified in the final supplier itinerary.',
          travel: 'Flight from Buenos Aires to Ushuaia and airport transfer; confirm flight inclusion.'
        },
        {
          day: 3,
          title: 'Tierra del Fuego National Park and Beagle Channel',
          image: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg',
          paragraphs: [
            'Discover Tierra del Fuego National Park and immerse yourself in the pristine natural landscapes of Patagonia.',
            'Enjoy breathtaking views of the Beagle Channel, surrounded by mountains and forests. Continue towards Bahía Lapataia and stop at Lago Roca, whose colours change with the weather.',
            'Later, board a catamaran from Ushuaia Port and navigate through Ushuaia Bay and the Beagle Channel.',
            'Pass Bird Island and Sea Lion Island, where seabirds and sea lions can be observed in their natural environment. Continue towards the famous lighthouse known as the Lighthouse at the End of the World.',
            'The excursion and transportation are shared with a group.'
          ],
          accommodation: 'Overnight in Ushuaia; hotel details to be confirmed.',
          meals: 'Meals as specified in the final supplier itinerary.',
          travel: 'Tierra del Fuego excursion and shared catamaran navigation.'
        },
        {
          day: 4,
          title: 'Ushuaia Lakes Off-road Adventure',
          image: 'https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg',
          paragraphs: [
            'Set out on an exciting off-road adventure through the Patagonian lakes region.',
            'Travel aboard a Land Rover Defender along challenging roads while enjoying panoramic views of the surrounding mountains and forests.',
            'Enjoy a walk around the beautiful Escondido Lake and take in the peaceful natural surroundings.',
            'Later, head to a cosy shelter for lunch surrounded by spectacular landscapes before returning to Ushuaia.',
            'Activities and transportation are shared with a group.'
          ],
          accommodation: 'Overnight in Ushuaia; hotel details to be confirmed.',
          meals: 'Lunch at the shelter is described in the excursion; confirm the final meal plan.',
          travel: 'Shared 4x4 off-road excursion and return transfer.'
        },
        {
          day: 5,
          title: 'Ushuaia to El Calafate',
          image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
          paragraphs: [
            'Continue your Patagonia journey from Ushuaia to El Calafate.',
            'On arrival, transfer to your accommodation and enjoy the remainder of the day at leisure.',
            'Explore the picturesque streets, local restaurants and welcoming atmosphere of El Calafate. You may discover the town on foot or by bicycle at your own pace.'
          ],
          accommodation: 'Overnight in El Calafate; hotel details to be confirmed.',
          meals: 'Meals as specified in the final supplier itinerary.',
          travel: 'Transfer to the airport and onward flight to El Calafate; confirm flight arrangements.'
        },
        {
          day: 6,
          title: 'Perito Moreno Glacier Adventure',
          image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg',
          paragraphs: [
            'Experience the impressive Perito Moreno Glacier in Los Glaciares National Park.',
            'Begin at Bajo de las Sombras Bay, where you will board a boat to cross Brazo Rico. Enjoy close views of the glacier’s southern face and the Iceberg Channel during the navigation.',
            'After reaching the opposite shore, meet your guides and prepare for the glacier trekking experience. Walk along the shoreline before receiving instructions and equipment for the ice walk.',
            'Explore the glacier on a guided trek, discovering its fascinating ice formations, crevasses and small lagoons while learning about the natural processes that shape this immense ice field.',
            'Return through the Magellanic forest and board the boat again. Enjoy further views of the glacier before returning to the port.',
            'The itinerary also describes an optional bus transfer to the glacier viewpoints and walkways, where panoramic views can be enjoyed.',
            'The source specifies that the Minitrekking activity is suitable for participants aged 8 to 65 years, inclusive. Confirm current operator restrictions and availability before booking.'
          ],
          accommodation: 'Overnight in El Calafate; hotel details to be confirmed.',
          meals: 'Meals as specified in the final supplier itinerary.',
          travel: 'Boat crossing, guided glacier trekking and shared excursion transport.'
        },
        {
          day: 7,
          title: 'El Calafate to Puerto Natales',
          image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
          paragraphs: [
            'Travel from El Calafate to Puerto Natales in Chile by regular bus service.',
            'Enjoy the changing scenery along the journey, including vast Patagonian plains, rugged mountains and open wilderness.',
            'On arrival in Puerto Natales, settle into your accommodation and enjoy the afternoon at leisure.',
            'Explore this charming Patagonian town independently and prepare for your upcoming national park adventures.',
            'Transportation is shared with a group.'
          ],
          accommodation: 'Overnight in Puerto Natales; hotel details to be confirmed.',
          meals: 'Meals as specified in the final supplier itinerary.',
          travel: 'Regular bus service from El Calafate to Puerto Natales.'
        },
        {
          day: 8,
          title: 'Torres del Paine National Park',
          image: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg',
          paragraphs: [
            'Begin the journey from Puerto Natales towards the spectacular Torres del Paine National Park.',
            'Make your first stop at Milodón Cave, an important archaeological site that offers a glimpse into the region’s ancient natural history.',
            'Continue towards Laguna Amarga, where clear weather can provide beautiful views of the iconic Torres del Paine peaks.',
            'Discover the impressive Cuernos del Paine, followed by a visit to Salto Grande waterfall.',
            'Continue to Grey Lake and walk through a Coigue forest, crossing a suspension bridge over the Pingo River.',
            'Reach the lake shore to admire floating icebergs from Grey Glacier, with Paine Grande rising in the background.',
            'Activities and transportation are shared with a group.'
          ],
          accommodation: 'Overnight in Puerto Natales; hotel details to be confirmed.',
          meals: 'Meals as specified in the final supplier itinerary.',
          travel: 'Shared guided excursion to Torres del Paine National Park.'
        },
        {
          day: 9,
          title: 'Balmaceda and Serrano Glaciers',
          image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg',
          paragraphs: [
            'Set sail from Puerto Bories dock towards Bernardo O’Higgins National Park through the scenic Senoret Channel.',
            'Enjoy the views of Mount Balmaceda and the surrounding glacier landscapes during the navigation.',
            'Visit the historic Frigorífico Bories site, founded in 1913, and take in the surrounding natural scenery, including Condor Cliffs and a waterfall.',
            'Continue towards Puerto Toro and disembark for a guided walk along the shores of Témpanos Lagoon through native Coigue forest.',
            'Admire the impressive Serrano Glacier before returning to the boat and sailing closer to Balmaceda Glacier.',
            'The experience concludes with a traditional Magellanic-style roasted lamb feast at an estancia before returning to Puerto Natales.',
            'The cruise, guided walk and transportation are shared with a group.'
          ],
          accommodation: 'Overnight in Puerto Natales; hotel details to be confirmed.',
          meals: 'Coffee, snack and traditional Magellanic-style lamb meal are described; confirm the final meal inclusion.',
          travel: 'Boat excursion through Senoret Channel and Bernardo O’Higgins National Park.'
        },
        {
          day: 10,
          title: 'Puerto Natales to Santiago',
          image: 'https://images.pexels.com/photos/2444403/pexels-photo-2444403.jpeg',
          paragraphs: [
            'Leave the Patagonian region and transfer to the airport in Puerto Natales.',
            'Board your onward flight to Santiago, Chile’s capital city.',
            'On arrival, meet the local tour representative and transfer to your hotel in the downtown area.',
            'Enjoy the remainder of the day at leisure.'
          ],
          accommodation: 'Overnight in Santiago; hotel details to be confirmed.',
          meals: 'Meals as specified in the final supplier itinerary.',
          travel: 'Airport transfer from Puerto Natales, flight to Santiago and arrival hotel transfer.'
        },
        {
          day: 11,
          title: 'Santiago and Departure',
          image: 'https://images.pexels.com/photos/2444403/pexels-photo-2444403.jpeg',
          paragraphs: [
            'Enjoy breakfast at the hotel and make the most of your remaining time in Santiago, depending on your departure schedule.',
            'You may explore the city independently or arrange an extension to discover more of Chile.',
            'At the appropriate time, transfer from the hotel to the airport for your onward flight.',
            'If you wish to extend your stay in Santiago or add another destination, additional arrangements can be requested.'
          ],
          accommodation: 'Departure; no overnight stay specified.',
          meals: 'Breakfast as described in the source itinerary; confirm inclusion.',
          travel: 'Hotel-to-airport transfer.'
        }
      ]
    }
  ],

  included: [
    'Accommodation as described in the supplier itinerary.',
    'Guide services for the specified excursions.',
    'Meals listed as included in the source itinerary.',
    'Transport and transfers specified in the itinerary.',
    'Visa items listed as included in the source; confirm exact scope and applicable entry requirements.',
    'Park access and activities specified in the confirmed package.'
  ],
  includedNote: 'The source lists accommodation, guide, meals, transport and visa items as included. Confirm the exact scope, hotel names, flight arrangements, park fees and activity inclusions with the supplier.',

  excluded: [
    'Flights and travel insurance, listed as excluded in the source.',
    'Personal expenses.',
    'Optional activities not included in the selected package.',
    'Any services not stated in the confirmed itinerary.'
  ],

  travelInfo: [
    {
      country: 'Argentina and Chile',
      blocks: [
        {
          icon: 'wallet',
          title: 'Currency',
          body: 'Argentina uses the Argentine Peso (ARS), while Chile uses the Chilean Peso (CLP). Carry a suitable payment method and some local currency for personal expenses.'
        },
        {
          icon: 'shield',
          title: 'Travel Essentials',
          body: 'Carry your passport, booking confirmations and travel documents. Pack comfortable walking shoes, layered clothing and weather-resistant outerwear for changing Patagonian conditions.'
        },
        {
          icon: 'stamp',
          title: 'Visa',
          body: 'Visa and entry requirements depend on your nationality and travel route. Check the current official entry requirements for both Argentina and Chile before departure.'
        },
        {
          icon: 'calendar',
          title: 'Best Time to Visit',
          body: 'October to April is generally the main travel season for Patagonia. Weather can change quickly, particularly around mountain and glacier areas.'
        },
        {
          icon: 'heart',
          title: 'Local Experiences',
          body: 'Experience Patagonian wildlife, glacier landscapes, mountain scenery, local food traditions and the contrasting cultures of Argentina and Chile.'
        }
      ]
    }
  ],

  travelInfoNote: 'Seasonal guidance and general travel information are provided for planning context. Check current local conditions and official travel advice before departure.',

  relatedPackageIds: [
    'peru-undone-16-days',
    'peru-lima-cusco-machu-picchu-puno',
    'patagonia-peaks-glaciers-13-days',
    'patagonia-highlights-buenos-aires-santiago-12-days'
  ]
},
{
  slug: 'patagonia-peaks-glaciers-13-days',
  title: 'Patagonia, Peaks and Glaciers – 13 Days',
  titleAccent: 'Patagonia, Peaks and Glaciers',
  headingBefore: 'Discover',
  headingAccent: 'Argentina and Chile',
  eyebrow: 'ARGENTINA AND CHILE · CULTURE · NATURE · DISCOVERY',
  durationDays: 13,
  nights: 12,
  countries: 2,
  price: 912671,
  priceNote: 'INR 9,12,671 per person',
  bestTime: 'October to April is generally the main travel season for Patagonia.',
  heroImage: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
  heroAlt: 'Patagonian mountains, lakes and glaciers',

  overview: [
    "A 13-day journey through Argentina and Chile's iconic southern landscapes, from Buenos Aires to the Perito Moreno Glacier and Torres del Paine.",
    'Enjoy time in El Calafate and Los Glaciares National Park, with opportunities for glacier viewing, hiking and boat excursions.',
    "Continue to Torres del Paine for guided and independent outdoor activities before finishing with Santiago's historic and modern highlights."
  ],

  highlights: [
    {
      icon: 'cities',
      value: 'Buenos Aires',
      label: 'City Discovery',
      note: 'Explore historic neighbourhoods, cultural landmarks and the lively atmosphere of Argentina’s capital.'
    },
    {
      icon: 'mountain',
      value: 'Perito Moreno Glacier',
      label: 'Glacier Experience',
      note: 'Discover the remarkable ice formations and viewpoints of this famous Patagonian glacier.'
    },
    {
      icon: 'heritage',
      value: 'Los Glaciares National Park',
      label: 'Natural Heritage',
      note: 'Explore dramatic mountain and glacier landscapes around Argentino Lake.'
    },
    {
      icon: 'mountain',
      value: 'Torres del Paine',
      label: 'National Park',
      note: 'Experience the mountains, lakes and outdoor activities of Chilean Patagonia.'
    },
    {
      icon: 'mountain',
      value: 'Grey Glacier',
      label: 'Glacier Views',
      note: 'Discover the spectacular lake and glacier scenery of the Torres del Paine region.'
    },
    {
      icon: 'cities',
      value: 'Santiago',
      label: 'City Experience',
      note: 'Explore historic landmarks, traditional neighbourhoods and modern Santiago.'
    }
  ],

  summary: [
    {
      days: 'Day 1',
      country: 'Argentina',
      places: 'Buenos Aires – Arrival',
      stay: 'Overnight in Buenos Aires.'
    },
    {
      days: 'Day 2',
      country: 'Argentina',
      places: 'Buenos Aires City Tour',
      stay: 'Overnight in Buenos Aires.'
    },
    {
      days: 'Day 3',
      country: 'Argentina',
      places: 'Buenos Aires – Leisure Day',
      stay: 'Overnight in Buenos Aires.'
    },
    {
      days: 'Day 4',
      country: 'Argentina',
      places: 'Buenos Aires – El Calafate',
      stay: 'Overnight in El Calafate.'
    },
    {
      days: 'Day 5',
      country: 'Argentina',
      places: 'Perito Moreno – Los Glaciares National Park',
      stay: 'Overnight in El Calafate.'
    },
    {
      days: 'Day 6',
      country: 'Argentina',
      places: 'El Calafate – Glacier Region',
      stay: 'Overnight in El Calafate.'
    },
    {
      days: 'Day 7',
      country: 'Argentina – Chile',
      places: 'El Calafate – Torres del Paine',
      stay: 'Overnight in Torres del Paine.'
    },
    {
      days: 'Day 8',
      country: 'Chile',
      places: 'Torres del Paine National Park',
      stay: 'Overnight in Torres del Paine.'
    },
    {
      days: 'Day 9',
      country: 'Chile',
      places: 'Torres del Paine National Park',
      stay: 'Overnight in Torres del Paine.'
    },
    {
      days: 'Day 10',
      country: 'Chile',
      places: 'Torres del Paine – Punta Arenas – Santiago',
      stay: 'Overnight in Santiago.'
    },
    {
      days: 'Day 11',
      country: 'Chile',
      places: 'Santiago City Tour',
      stay: 'Overnight in Santiago.'
    },
    {
      days: 'Day 12',
      country: 'Chile',
      places: 'Santiago – Leisure Day',
      stay: 'Overnight in Santiago.'
    },
    {
      days: 'Day 13',
      country: 'Chile',
      places: 'Santiago – Departure',
      stay: 'Departure.'
    }
  ],

  routeStops: [
    {
      label: 'Buenos Aires',
      country: 'Argentina',
      dayRange: 'Days 1–3',
      coords: [-34.6037, -58.3816]
    },
    {
      label: 'El Calafate',
      country: 'Argentina',
      dayRange: 'Days 4–6',
      coords: [-50.337, -72.2648]
    },
    {
      label: 'Perito Moreno Glacier',
      country: 'Argentina',
      dayRange: 'Days 5–6',
      coords: [-50.495, -73.137]
    },
    {
      label: 'Torres del Paine',
      country: 'Chile',
      dayRange: 'Days 7–9',
      coords: [-50.9423, -73.4068]
    },
    {
      label: 'Punta Arenas',
      country: 'Chile',
      dayRange: 'Day 10',
      coords: [-53.1638, -70.9171]
    },
    {
      label: 'Santiago',
      country: 'Chile',
      dayRange: 'Days 10–13',
      coords: [-33.4489, -70.6693]
    }
  ],

  routeTitle: 'A Journey Through Argentina and Chile',
  routeDescription: 'Travel from Buenos Aires to the glaciers of El Calafate, explore Torres del Paine in Chilean Patagonia and finish in Santiago.',
  routeNote: 'Route-stop coordinates are approximate city or landmark reference points for map display. Confirm transport connections and exact stop locations before publishing.',

  chapters: [
    {
      id: 'patagonia-peaks-glaciers-13-days',
      country: 'Argentina and Chile',
      dayRange: 'Days 1–13',
      image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
      imageAlt: 'Patagonian mountains, lakes and glaciers',
      intro: "A 13-day journey through Argentina and Chile's iconic southern landscapes, from Buenos Aires to the Perito Moreno Glacier and Torres del Paine.",
      days: [
        {
          day: 1,
          title: 'Arrival in Buenos Aires',
          image: 'https://images.pexels.com/photos/2444403/pexels-photo-2444403.jpeg',
          paragraphs: [
            'Welcome to Argentina! Upon arrival at the airport, you will be met and transferred to your hotel.',
            'After hotel check-in, enjoy the afternoon at leisure and explore this bustling metropolis at your own pace.',
            'Discover the city’s architecture, cafés and lively neighbourhoods.'
          ],
          accommodation: 'Overnight in Buenos Aires; hotel details to be confirmed.',
          meals: 'Meals as specified in the final supplier itinerary.',
          travel: 'Airport pickup and hotel transfer.'
        },
        {
          day: 2,
          title: 'Buenos Aires City Tour',
          image: 'https://images.pexels.com/photos/2444403/pexels-photo-2444403.jpeg',
          paragraphs: [
            'After breakfast, embark on a guided tour of Buenos Aires and discover its contrasting neighbourhoods.',
            'Begin at Plaza de Mayo, an important symbol of the capital’s history, and visit the Cathedral and Old City Hall.',
            'Continue to San Telmo, known for its cobbled streets and colonial architecture, before heading to La Boca, a colourful neighbourhood with a strong European influence.',
            'Explore Puerto Madero, Palermo and its botanical gardens, followed by Recoleta, known for its elegant architecture and historic cemetery.',
            'Return to your hotel and enjoy the evening at leisure.'
          ],
          accommodation: 'Overnight in Buenos Aires; hotel details to be confirmed.',
          meals: 'Breakfast as described in the source itinerary; confirm inclusion.',
          travel: 'Guided city tour and local sightseeing transportation.'
        },
        {
          day: 3,
          title: 'Buenos Aires at Leisure',
          image: 'https://images.pexels.com/photos/2444403/pexels-photo-2444403.jpeg',
          paragraphs: [
            'Spend the day at leisure discovering more of Buenos Aires.',
            'Explore museums and galleries, enjoy a coffee at the iconic Café La Biela or discover the city’s food and wine culture.',
            'You may also follow in the footsteps of celebrated Argentine literary figures and explore the city’s historic cafés and cultural landmarks.',
            'Enjoy the day at your own pace before returning to your hotel.'
          ],
          accommodation: 'Overnight in Buenos Aires; hotel details to be confirmed.',
          meals: 'Meals as specified in the final supplier itinerary.',
          travel: 'Independent exploration; additional transportation not specified.'
        },
        {
          day: 4,
          title: 'Buenos Aires to El Calafate',
          image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
          paragraphs: [
            'After breakfast, make your way to Buenos Aires Airport for your flight to El Calafate.',
            'Known as the gateway to the famous Perito Moreno Glacier, El Calafate offers spectacular mountain and lake scenery.',
            'On arrival, transfer to your hotel and enjoy the remainder of the evening at leisure.'
          ],
          accommodation: 'Overnight in El Calafate; hotel details to be confirmed.',
          meals: 'Breakfast as described in the source itinerary; confirm inclusion.',
          travel: 'Airport transfer and flight to El Calafate; confirm flight arrangements.'
        },
        {
          day: 5,
          title: 'Perito Moreno Glacier – Los Glaciares National Park',
          image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg',
          paragraphs: [
            'Discover the world-renowned Perito Moreno Glacier on a full-day excursion to Los Glaciares National Park.',
            'Travel alongside the vast Argentino Lake and admire the surrounding pre-Andean landscapes as you approach the national park.',
            'Look out for floating icebergs in the Brazo Rico area before continuing to the glacier viewpoints.',
            'Walk along the viewing paths and take time to admire the enormous ice formations and the surrounding natural scenery.',
            'A boat excursion may be arranged locally, subject to availability and additional cost.',
            'Return to your hotel in El Calafate later in the day.'
          ],
          accommodation: 'Overnight in El Calafate; hotel details to be confirmed.',
          meals: 'Meals as specified in the final supplier itinerary.',
          travel: 'Full-day excursion to Los Glaciares National Park; boat excursion subject to confirmation.'
        },
        {
          day: 6,
          title: 'El Calafate – Glacier Region at Leisure',
          image: 'https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg',
          paragraphs: [
            'Enjoy another day in the spectacular glacier region surrounding El Calafate.',
            'You may choose to revisit Perito Moreno Glacier, explore further viewpoints or arrange additional excursions towards the Upsala Glacier.',
            'Alternatively, enjoy a relaxed day exploring El Calafate and the southern landscapes of Los Glaciares National Park.',
            'Return to your hotel after your day of exploration.'
          ],
          accommodation: 'Overnight in El Calafate; hotel details to be confirmed.',
          meals: 'Meals as specified in the final supplier itinerary.',
          travel: 'Leisure day; optional excursions and transport to be arranged separately.'
        },
        {
          day: 7,
          title: 'El Calafate to Torres del Paine',
          image: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg',
          paragraphs: [
            'Enjoy some free time in El Calafate before continuing your journey towards Chilean Patagonia.',
            'Travel towards Torres del Paine, where you will spend the next three nights surrounded by dramatic mountain scenery.',
            'On arrival, settle into your accommodation and enjoy the natural surroundings of the national park region.'
          ],
          accommodation: 'Overnight in the Torres del Paine area; lodge details to be confirmed.',
          meals: 'Meals as specified in the final supplier itinerary.',
          travel: 'Road transfer from El Calafate towards Torres del Paine; border and transfer arrangements to be confirmed.'
        },
        {
          day: 8,
          title: 'Torres del Paine National Park',
          image: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg',
          paragraphs: [
            'Discover the contrasting landscapes of Torres del Paine National Park through the activities available at your accommodation.',
            'Follow scenic hiking trails alongside turquoise lakes and towering mountains, or explore the area on horseback or by mountain bike.',
            'You may also enjoy kayaking or catamaran excursions on Lake Grey, passing impressive mountain scenery and floating icebergs.',
            'Other possible experiences include visiting a local ranch, fishing or relaxing with a massage at the property’s spa.',
            'Keep an eye out for local wildlife, including Andean deer and foxes, as you explore the natural surroundings.',
            'Activities are subject to the hotel programme, availability and weather conditions.'
          ],
          accommodation: 'Overnight in the Torres del Paine area; lodge details to be confirmed.',
          meals: 'Meals as specified in the confirmed all-inclusive accommodation package.',
          travel: 'Activities and local transportation according to the accommodation programme.'
        },
        {
          day: 9,
          title: 'Torres del Paine – Outdoor Experiences',
          image: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg',
          paragraphs: [
            'Continue exploring Torres del Paine and its remarkable mountain and lake landscapes.',
            'Choose from the available trails and outdoor experiences offered by your accommodation.',
            'Depending on the programme, activities may include hiking, horseback riding, mountain biking, kayaking and catamaran excursions on Lake Grey.',
            'You may also enjoy a ranch visit, fishing or time to relax at the lodge.',
            'Enjoy another evening surrounded by the spectacular scenery of Chilean Patagonia.'
          ],
          accommodation: 'Overnight in the Torres del Paine area; lodge details to be confirmed.',
          meals: 'Meals as specified in the confirmed all-inclusive accommodation package.',
          travel: 'Activities and local transportation according to the accommodation programme.'
        },
        {
          day: 10,
          title: 'Torres del Paine to Santiago',
          image: 'https://images.pexels.com/photos/2444403/pexels-photo-2444403.jpeg',
          paragraphs: [
            'Leave the Torres del Paine region and travel towards Punta Arenas Airport.',
            'Board your onward flight to Santiago, Chile’s vibrant capital city.',
            'On arrival, transfer to your hotel and enjoy some free time to relax and unwind.'
          ],
          accommodation: 'Overnight in Santiago; hotel details to be confirmed.',
          meals: 'Meals as specified in the final supplier itinerary.',
          travel: 'Transfer to Punta Arenas Airport, flight to Santiago and arrival hotel transfer.'
        },
        {
          day: 11,
          title: 'Santiago City Tour',
          image: 'https://images.pexels.com/photos/2444403/pexels-photo-2444403.jpeg',
          paragraphs: [
            'Discover Santiago’s appealing blend of historic landmarks and modern city life.',
            'Begin at Plaza de Armas, where the cathedral, main post office and city hall reflect the city’s history.',
            'Continue to the civic district and the surroundings of La Moneda Government Palace.',
            'Explore traditional neighbourhoods such as Concha y Toro or República, known for their elegant architecture.',
            'Later, visit a local handicraft store to discover lapis lazuli creations, featuring the distinctive blue stone associated with Chile.',
            'Enjoy the opportunity to experience the local culture and perhaps sample a Pisco Sour.'
          ],
          accommodation: 'Overnight in Santiago; hotel details to be confirmed.',
          meals: 'Breakfast as specified in the final supplier itinerary.',
          travel: 'Guided Santiago city tour and local sightseeing transportation.'
        },
        {
          day: 12,
          title: 'Santiago at Leisure',
          image: 'https://images.pexels.com/photos/2444403/pexels-photo-2444403.jpeg',
          paragraphs: [
            'Enjoy a day at leisure to discover more of Santiago.',
            'Explore the city’s neighbourhoods, cafés, cultural attractions and local markets at your own pace.',
            'Nature lovers may head towards the hills surrounding the city to enjoy panoramic views of Santiago and the Andes.',
            'Return to your hotel for your final evening in Chile.'
          ],
          accommodation: 'Overnight in Santiago; hotel details to be confirmed.',
          meals: 'Meals as specified in the final supplier itinerary.',
          travel: 'Independent exploration; additional transportation not specified.'
        },
        {
          day: 13,
          title: 'Santiago – Departure',
          image: 'https://images.pexels.com/photos/2444403/pexels-photo-2444403.jpeg',
          paragraphs: [
            'Enjoy breakfast and complete your hotel check-out.',
            'At the scheduled time, transfer to Santiago Airport for your onward departure journey.',
            'Your memorable journey through Argentina and Chile comes to an end.'
          ],
          accommodation: 'Departure; no overnight stay specified.',
          meals: 'Breakfast as specified in the final supplier itinerary.',
          travel: 'Hotel-to-airport transfer.'
        }
      ]
    }
  ],

  included: [
    'Accommodation as described in the supplier itinerary.',
    'Guide services for the specified excursions.',
    'Meals as specified in the confirmed package.',
    'Transport and transfers listed in the supplier itinerary.',
    'Park access and activities specifically included in the confirmed programme.'
  ],
  includedNote: 'The source lists accommodation, guide, meals, transport and visa as included. Confirm the exact scope, hotel names, flights, park fees and activity inclusions with the supplier.',

  excluded: [
    'Travel insurance, subject to confirmation.',
    'Optional activities and excursions not included in the selected package.',
    'Personal expenses.',
    'Any services not specifically stated in the confirmed itinerary.'
  ],

  travelInfo: [
    {
      country: 'Argentina and Chile',
      blocks: [
        {
          icon: 'wallet',
          title: 'Currency',
          body: 'Argentina uses the Argentine Peso (ARS), while Chile uses the Chilean Peso (CLP). Carry a suitable payment method and some local currency for personal expenses.'
        },
        {
          icon: 'shield',
          title: 'Travel Essentials',
          body: 'Carry your passport, booking confirmations and travel documents. Pack comfortable walking shoes and layered clothing suited to changing Patagonian weather.'
        },
        {
          icon: 'stamp',
          title: 'Visa',
          body: 'Visa and entry requirements depend on your nationality and travel route. Check the current official entry requirements for both Argentina and Chile before departure.'
        },
        {
          icon: 'calendar',
          title: 'Best Time to Visit',
          body: 'October to April is generally the main travel season for Patagonia. Weather can change quickly, particularly around mountain and glacier areas.'
        },
        {
          icon: 'heart',
          title: 'Local Experiences',
          body: 'Experience Patagonian wildlife, glacier landscapes, mountain scenery, local food traditions and the contrasting cultures of Argentina and Chile.'
        }
      ]
    }
  ],

  travelInfoNote: 'Seasonal guidance and general travel information are provided for planning context. Check current local conditions and official travel advice before departure.',

  relatedPackageIds: [
    'best-of-patagonia-argentina-chile-11-days',
    'patagonia-highlights-buenos-aires-santiago-12-days',
    'peru-undone-16-days',
    'peru-lima-cusco-machu-picchu-puno'
  ]
},
{
  slug: 'patagonia-highlights-buenos-aires-santiago-12-days',
  title: 'Patagonia Highlights: Buenos Aires to Santiago – 12 Days',
  titleAccent: 'Buenos Aires to Santiago – 12 Days',
  headingBefore: 'Discover',
  headingAccent: 'Argentina and Chile',
  eyebrow: 'ARGENTINA AND CHILE · CULTURE · NATURE · DISCOVERY',
  durationDays: 12,
  nights: 11,
  countries: 2,
  price: 411765,
  priceNote: 'INR 4,11,765 per person',
  bestTime: 'October to April is generally the main travel season for Patagonia.',
  heroImage: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
  heroAlt: 'Patagonian mountains, lakes and glaciers',
  overview: [
    'Discover Patagonia on a 12-day journey from Buenos Aires to Santiago, combining city experiences with glaciers and national parks.',
    'Visit Perito Moreno Glacier, cross into Chile and explore Torres del Paine National Park and Puerto Natales.',
    'Conclude with a guided introduction to Santiago’s landmarks and free time in the Chilean capital.'
  ],
  highlights: [
    {
      icon: 'cities',
      value: 'Buenos Aires',
      label: 'Argentine Capital',
      note: 'Explore historic neighbourhoods, grand avenues and the vibrant culture of Buenos Aires.'
    },
    {
      icon: 'mountain',
      value: 'Perito Moreno',
      label: 'Glacier Experience',
      note: 'Discover one of Patagonia’s most celebrated glaciers and its spectacular viewpoints.'
    },
    {
      icon: 'cities',
      value: 'Puerto Natales',
      label: 'Patagonia Gateway',
      note: 'Experience the peaceful waterfront town and its dramatic natural surroundings.'
    },
    {
      icon: 'heritage',
      value: 'Torres del Paine',
      label: 'National Park',
      note: 'Explore mountain scenery, turquoise lakes, waterfalls and the Grey Glacier region.'
    },
    {
      icon: 'cities',
      value: 'Santiago',
      label: 'Chilean Capital',
      note: 'Discover historic landmarks, colonial architecture and the atmosphere of Santiago.'
    },
    {
      icon: 'mountain',
      value: 'Patagonia',
      label: 'Natural Landscapes',
      note: 'Journey through remarkable mountain, lake and glacier landscapes across Argentina and Chile.'
    }
  ],
  summary: [
    {
      days: 'Day 1',
      country: 'Argentina',
      places: 'Buenos Aires',
      stay: 'Overnight in Buenos Aires.'
    },
    {
      days: 'Day 2',
      country: 'Argentina',
      places: 'Buenos Aires city tour',
      stay: 'Overnight in Buenos Aires.'
    },
    {
      days: 'Day 3',
      country: 'Argentina',
      places: 'Buenos Aires',
      stay: 'Overnight in Buenos Aires.'
    },
    {
      days: 'Day 4',
      country: 'Argentina',
      places: 'Buenos Aires / El Calafate / Perito Moreno Glacier',
      stay: 'Overnight in El Calafate.'
    },
    {
      days: 'Day 5',
      country: 'Argentina',
      places: 'El Calafate',
      stay: 'Confirm programme and accommodation with supplier.'
    },
    {
      days: 'Day 6',
      country: 'Argentina',
      places: 'El Calafate',
      stay: 'Overnight in El Calafate.'
    },
    {
      days: 'Day 7',
      country: 'Argentina and Chile',
      places: 'El Calafate to Puerto Natales',
      stay: 'Overnight in Puerto Natales.'
    },
    {
      days: 'Day 8',
      country: 'Chile',
      places: 'Torres del Paine National Park',
      stay: 'Overnight in Puerto Natales.'
    },
    {
      days: 'Day 9',
      country: 'Chile',
      places: 'Puerto Natales',
      stay: 'Overnight in Puerto Natales.'
    },
    {
      days: 'Day 10',
      country: 'Chile',
      places: 'Puerto Natales / Punta Arenas / Santiago',
      stay: 'Overnight in Santiago.'
    },
    {
      days: 'Day 11',
      country: 'Chile',
      places: 'Santiago city tour',
      stay: 'Overnight in Santiago.'
    },
    {
      days: 'Day 12',
      country: 'Chile',
      places: 'Santiago / Departure',
      stay: 'Departure.'
    }
  ],
  routeStops: [
    {
      label: 'Buenos Aires',
      country: 'Argentina',
      dayRange: 'Days 1–3',
      coords: [-34.6037, -58.3816]
    },
    {
      label: 'El Calafate',
      country: 'Argentina',
      dayRange: 'Days 4–6',
      coords: [-50.337, -72.2648]
    },
    {
      label: 'Puerto Natales',
      country: 'Chile',
      dayRange: 'Days 7–9',
      coords: [-51.729, -72.506]
    },
    {
      label: 'Torres del Paine',
      country: 'Chile',
      dayRange: 'Day 8',
      coords: [-50.9423, -73.4068]
    },
    {
      label: 'Santiago',
      country: 'Chile',
      dayRange: 'Days 10–12',
      coords: [-33.4489, -70.6693]
    }
  ],
  routeTitle: 'A Journey Through Argentina and Chile',
  routeDescription: 'Travel from Buenos Aires through the spectacular glacier landscapes of El Calafate and the national parks around Puerto Natales before concluding in Santiago.',
  routeNote: 'Route-stop coordinates are approximate city or landmark reference points for map display. Confirm transport connections and exact stop locations before publishing.',
  chapters: [
    {
      id: 'patagonia-highlights-buenos-aires-santiago-12-days',
      country: 'Argentina and Chile',
      dayRange: 'Days 1–12',
      image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
      imageAlt: 'Patagonian mountains, lakes and glaciers',
      intro: 'Discover Patagonia on a 12-day journey from Buenos Aires to Santiago, combining city experiences with glaciers and national parks.',
      days: [
        {
          day: 1,
          title: 'Arrival in Buenos Aires',
          image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
          paragraphs: [
            'On arrival at the airport, you will be welcomed by your local Argentine host and transferred to your hotel.',
            'Settle in and enjoy the remainder of the day at leisure, getting your first introduction to the atmosphere of Buenos Aires.',
            'Overnight in Buenos Aires.'
          ],
          accommodation: 'Hotel in Buenos Aires; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Airport arrival transfer to the hotel.'
        },
        {
          day: 2,
          title: 'Buenos Aires City Highlights',
          image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
          paragraphs: [
            'After breakfast, explore the most visited sights of Buenos Aires on a guided city tour with hotel pickup and drop-off.',
            'Visit the iconic Casa Rosada presidential palace on Plaza de Mayo and stroll along the grand Avenida de Mayo. Continue through the cobblestone streets of historic San Telmo.',
            'Head to La Boca to see the colourful houses along Caminito Street, explore the lively Puerto Madero waterfront and visit Recoleta Cemetery, the resting place of Eva Perón.',
            'Overnight in Buenos Aires.'
          ],
          accommodation: 'Hotel in Buenos Aires; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Guided city tour with hotel pickup and drop-off.'
        },
        {
          day: 3,
          title: 'Buenos Aires at Leisure',
          image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
          paragraphs: [
            'Enjoy breakfast and spend the day at leisure discovering the cultural attractions, neighbourhoods and cafés of Buenos Aires at your own pace.',
            'An optional evening experience is available for those wishing to enjoy a traditional Argentine feast accompanied by a tango show.',
            'The optional tango experience is listed at US$119 per person in the supplied itinerary and should be reconfirmed before booking.',
            'Overnight in Buenos Aires.'
          ],
          accommodation: 'Hotel in Buenos Aires; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package. Optional tango dinner is separately chargeable unless confirmed otherwise.',
          travel: 'Day at leisure; optional tango experience available.'
        },
        {
          day: 4,
          title: 'Buenos Aires to El Calafate and Perito Moreno Glacier',
          image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
          paragraphs: [
            'Travel towards the spectacular Patagonian glacier region and discover the impressive Perito Moreno Glacier.',
            'Begin with a walk through the Patagonian Andean forest, stopping at the Curva de Los Suspiros viewpoint for your first views of the glacier.',
            'Continue along a series of walkways offering panoramic views of the ice formation. Watch for pieces of ice breaking away and falling into Lake Argentino.',
            'Board a boat at Bajo de las Sombras Bay for a closer view of the glacier’s southern wall. An optional mini-trekking experience on the glacier may also be available, subject to operating conditions and eligibility.',
            'Overnight in El Calafate.'
          ],
          accommodation: 'Hotel in El Calafate; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Transfer and sightseeing arrangements for the Perito Moreno Glacier excursion; confirm flight and tour logistics.'
        },
        {
          day: 5,
          title: 'El Calafate – Programme to Be Confirmed',
          image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
          paragraphs: [
            'The supplied itinerary does not provide a separate day-by-day programme for this date.',
            'Keep this day available for the supplier-confirmed schedule in El Calafate. Possible activities in the region include glacier sightseeing or time to explore the town, but these should not be treated as included services unless confirmed.',
            'Overnight arrangements and transport for this day must be confirmed with the supplier.'
          ],
          accommodation: 'Confirm hotel arrangements with the supplier.',
          meals: 'Confirm the daily meal plan with the supplier.',
          travel: 'No separate transport programme specified; confirm with the supplier.'
        },
        {
          day: 6,
          title: 'El Calafate at Leisure',
          image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
          paragraphs: [
            'Enjoy breakfast at the hotel and spend the day at leisure exploring El Calafate and its surroundings.',
            'You may choose to relax at the hotel or visit the Glaciarium Patagonian Ice Museum to learn more about the region’s glaciers.',
            'Optional activities suggested in the itinerary include a glacier cruise or an excursion to a traditional estancia. These experiences should be booked and confirmed separately.',
            'Overnight in El Calafate.'
          ],
          accommodation: 'Hotel in El Calafate; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Day at leisure; optional excursions available.'
        },
        {
          day: 7,
          title: 'El Calafate to Puerto Natales',
          image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
          paragraphs: [
            'After breakfast, transfer to the bus station to board the scheduled bus service to Puerto Natales in Chile.',
            'Cross the Argentina–Chile border and enjoy the Patagonian scenery along the journey.',
            'On arrival at Puerto Natales bus station, transfer to your hotel and settle in.',
            'Overnight in Puerto Natales.'
          ],
          accommodation: 'Hotel in Puerto Natales; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Bus transfer from El Calafate to Puerto Natales, including the international border crossing.'
        },
        {
          day: 8,
          title: 'Torres del Paine National Park',
          image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
          paragraphs: [
            'After breakfast, set out on a full-day excursion to Torres del Paine National Park, one of Chile’s most spectacular natural landscapes.',
            'Begin with a visit to Milodón Cave, an important archaeological site associated with the region’s prehistoric wildlife and early human history.',
            'Continue towards El Castillo Hill and Laguna Amarga, where you can admire views of the Paine massif and the surrounding landscape.',
            'The journey continues past Nordenskjöld and Pehoé lakes, with opportunities to observe local wildlife such as guanacos and rheas.',
            'Walk to Salto Grande waterfall and take in views of the Cuernos peaks and Grey Lake. The itinerary also describes a walk through native lenga forest towards the Grey Glacier area.',
            'Return to Puerto Natales after the excursion.',
            'Overnight in Puerto Natales.'
          ],
          accommodation: 'Hotel in Puerto Natales; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Full-day guided excursion to Torres del Paine National Park. Walking routes and access are subject to weather and park conditions.'
        },
        {
          day: 9,
          title: 'Puerto Natales at Leisure',
          image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
          paragraphs: [
            'Enjoy breakfast at the hotel and spend the day discovering Puerto Natales at your own pace.',
            'Visit the local history museum or enjoy the views across the waterfront and nearby islets from the town’s Hand Monument.',
            'Take a relaxed walk along the waterfront and enjoy the peaceful atmosphere of this Patagonian town.',
            'An optional cruise on Grey Lake is recommended in the supplied itinerary, subject to availability and weather conditions.',
            'Overnight in Puerto Natales.'
          ],
          accommodation: 'Hotel in Puerto Natales; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Day at leisure; optional Grey Lake cruise available.'
        },
        {
          day: 10,
          title: 'Puerto Natales to Santiago',
          image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
          paragraphs: [
            'After breakfast, check out from your hotel and transfer to the Puerto Natales bus station.',
            'Board the bus to Punta Arenas Airport and continue by flight to Santiago, the capital of Chile.',
            'On arrival, transfer to your hotel. Spend the remainder of the day at leisure, with the Andes providing a dramatic backdrop to the city.',
            'Overnight in Santiago.'
          ],
          accommodation: 'Hotel in Santiago; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Bus transfer to Punta Arenas Airport and flight to Santiago; confirm flight arrangements.'
        },
        {
          day: 11,
          title: 'Santiago City Tour',
          image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
          paragraphs: [
            'After breakfast, enjoy a guided introduction to Santiago and its main landmarks.',
            'Explore the city’s historic areas and colonial architecture, with visits to Mercado Central, Santiago de Compostela Cathedral and La Moneda Palace.',
            'Discover the character of the Chilean capital and enjoy an overview of its cultural and historic attractions.',
            'Overnight in Santiago.'
          ],
          accommodation: 'Hotel in Santiago; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Guided city tour of Santiago.'
        },
        {
          day: 12,
          title: 'Departure from Santiago',
          image: 'https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg',
          paragraphs: [
            'Enjoy breakfast at the hotel and check out.',
            'You will be transferred to the airport for your onward journey, bringing your Argentina and Chile adventure to an end.',
            'Please reconfirm airport transfer timing and flight arrangements with the supplier.'
          ],
          accommodation: 'No overnight stay; departure day.',
          meals: 'Breakfast only if included in the confirmed package.',
          travel: 'Airport transfer for onward departure.'
        }
      ]
    }
  ],
  included: [
    'Accommodation, guide, meals, transport and visa are listed as included in the supplied source; obtain the detailed service breakdown from the supplier.',
    'Hotel transfers and the stated sightseeing programme, subject to confirmation.',
    'Perito Moreno Glacier sightseeing and the Torres del Paine excursion as described in the itinerary.'
  ],
  includedNote: 'The source lists accommodation, guide, meals, transport and visa as included. Confirm the exact inclusions, flight sectors, hotel category and daily meal plan before publishing or selling this package.',
  excluded: [
    'Flights and insurance are listed as excluded in the source, although the final-day section also lists flights as included. Confirm this inconsistency with the supplier.',
    'Optional tango show and dinner, listed at US$119 per person.',
    'Optional glacier activities, cruises and estancia excursions unless specifically included.',
    'Personal expenses and services not expressly listed as included.'
  ],
  travelInfo: [
    {
      country: 'Argentina and Chile',
      blocks: [
        {
          icon: 'wallet',
          title: 'Currency',
          body: 'Argentina uses the Argentine Peso (ARS), while Chile uses the Chilean Peso (CLP). Carry a suitable payment method and some local currency for smaller purchases.'
        },
        {
          icon: 'shield',
          title: 'Travel Essentials',
          body: 'Carry your passport, booking confirmations and travel documents. Pack comfortable walking shoes and layered clothing suitable for changing Patagonian weather.'
        },
        {
          icon: 'stamp',
          title: 'Visa and Entry',
          body: 'Entry and visa requirements depend on your nationality. Check the current official requirements for both Argentina and Chile, including the land border crossing.'
        },
        {
          icon: 'calendar',
          title: 'Best Time to Visit',
          body: 'October to April is generally the main travel season for Patagonia. Weather can change quickly, particularly around glaciers and national parks.'
        },
        {
          icon: 'heart',
          title: 'Local Experiences',
          body: 'Experience Argentine city culture, Patagonian glacier landscapes, Chilean national parks and the historic attractions of Santiago. Outdoor activities may be affected by seasonal conditions.'
        }
      ]
    }
  ],
  travelInfoNote: 'Seasonal guidance and general travel information are provided for planning context. Check current local conditions, park access and official entry requirements before travel.',
  relatedPackageIds: [
    'peru-undone-16-days',
    'peru-lima-cusco-machu-picchu-puno',
    'best-of-patagonia-argentina-chile-11-days',
    'patagonia-peaks-glaciers-13-days'
  ]
},
{
  slug: 'galapagos-island-hopping-10-days',
  title: '10 Days Galapagos Island Hopping: Santa Cruz and Isabela',
  titleAccent: 'Santa Cruz and Isabela',
  headingBefore: 'Discover',
  headingAccent: 'Ecuador',
  eyebrow: 'ECUADOR · CULTURE · NATURE · DISCOVERY',
  durationDays: 10,
  nights: 9,
  countries: 1,
  price: 417568,
  priceNote: 'INR 4,17,568 per person',
  bestTime: 'December to May is generally warmer and calmer; June to November is cooler and often richer in marine activity.',
  heroImage: 'https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg',
  heroAlt: 'Galapagos island and Pacific marine landscapes',
  overview: [
    'Explore the Galapagos Islands on a 10-day island-hopping journey combining wildlife, volcanic landscapes, beaches and marine encounters.',
    'Discover giant tortoises in the Santa Cruz Highlands, visit an uninhabited island, walk at Tortuga Bay and learn about conservation at the Charles Darwin Research Station.',
    'Continue to Isabela for Las Tintoreras, Sierra Negra Volcano and free time before returning to Santa Cruz and Quito.'
  ],
  highlights: [
    {
      icon: 'heritage',
      value: 'Giant Galapagos Tortoises',
      label: 'Wildlife Encounter',
      note: 'Observe the iconic giant tortoises in their natural highland habitat on Santa Cruz Island.'
    },
    {
      icon: 'mountain',
      value: 'Uninhabited Island',
      label: 'Island Excursion',
      note: 'Explore a remote Galapagos visitor site with unique wildlife and volcanic landscapes.'
    },
    {
      icon: 'cities',
      value: 'Tortuga Bay',
      label: 'Coastal Discovery',
      note: 'Walk through native vegetation to reach one of Santa Cruz Island’s beautiful beaches.'
    },
    {
      icon: 'heritage',
      value: 'Las Tintoreras',
      label: 'Marine Wildlife',
      note: 'Discover volcanic islets, marine iguanas, sea lions and white-tip reef sharks.'
    },
    {
      icon: 'mountain',
      value: 'Sierra Negra Volcano',
      label: 'Volcanic Landscape',
      note: 'Explore the remarkable volcanic terrain and enormous crater of Isabela Island.'
    },
    {
      icon: 'heritage',
      value: 'Charles Darwin Research Station',
      label: 'Conservation',
      note: 'Learn about the conservation work protecting the Galapagos Islands and their unique species.'
    }
  ],
  summary: [
    {
      days: 'Day 1',
      country: 'Ecuador',
      places: 'Quito',
      stay: 'Overnight in Quito.'
    },
    {
      days: 'Day 2',
      country: 'Ecuador',
      places: 'Quito / Baltra / Santa Cruz Highlands',
      stay: 'Overnight on Santa Cruz Island.'
    },
    {
      days: 'Day 3',
      country: 'Ecuador',
      places: 'Uninhabited Island Excursion',
      stay: 'Overnight on Santa Cruz Island.'
    },
    {
      days: 'Day 4',
      country: 'Ecuador',
      places: 'Tortuga Bay / Charles Darwin Research Station',
      stay: 'Overnight on Santa Cruz Island.'
    },
    {
      days: 'Day 5',
      country: 'Ecuador',
      places: 'Santa Cruz / Isabela / Las Tintoreras',
      stay: 'Overnight on Isabela Island.'
    },
    {
      days: 'Day 6',
      country: 'Ecuador',
      places: 'Sierra Negra Volcano',
      stay: 'Overnight on Isabela Island.'
    },
    {
      days: 'Day 7',
      country: 'Ecuador',
      places: 'Isabela Island / Puerto Villamil',
      stay: 'Overnight on Isabela Island.'
    },
    {
      days: 'Day 8',
      country: 'Ecuador',
      places: 'Isabela / Santa Cruz Bay Tour',
      stay: 'Overnight on Santa Cruz Island.'
    },
    {
      days: 'Day 9',
      country: 'Ecuador',
      places: 'Santa Cruz / Baltra / Quito',
      stay: 'Overnight in Quito.'
    },
    {
      days: 'Day 10',
      country: 'Ecuador',
      places: 'Quito / Departure',
      stay: 'Departure.'
    }
  ],
  routeStops: [
    {
      label: 'Quito',
      country: 'Ecuador',
      dayRange: 'Days 1, 9–10',
      coords: [-0.1807, -78.4678]
    },
    {
      label: 'Baltra Island',
      country: 'Ecuador',
      dayRange: 'Days 2 and 9',
      coords: [-0.453, -90.2659]
    },
    {
      label: 'Santa Cruz Island',
      country: 'Ecuador',
      dayRange: 'Days 2–5 and 8–9',
      coords: [-0.639, -90.337]
    },
    {
      label: 'Isabela Island',
      country: 'Ecuador',
      dayRange: 'Days 5–8',
      coords: [-0.83, -91.12]
    },
    {
      label: 'Puerto Villamil',
      country: 'Ecuador',
      dayRange: 'Days 5–7',
      coords: [-0.955, -90.965]
    }
  ],
  routeTitle: 'Discover the Galapagos Islands',
  routeDescription: 'Begin in Quito before flying to Baltra and exploring Santa Cruz Island. Continue by boat to Isabela for volcanic landscapes and marine wildlife before returning to Santa Cruz, Baltra and Quito.',
  routeNote: 'Route-stop coordinates are approximate city or island reference points for map display. Boat schedules, island access and excursion locations should be confirmed before travel.',
  chapters: [
    {
      id: 'galapagos-island-hopping-10-days',
      country: 'Ecuador',
      dayRange: 'Days 1–10',
      image: 'https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg',
      imageAlt: 'Galapagos island and Pacific marine landscapes',
      intro: 'Explore the Galapagos Islands on a 10-day island-hopping journey combining wildlife, volcanic landscapes, beaches and marine encounters.',
      days: [
        {
          day: 1,
          title: 'Arrival in Quito',
          image: 'https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg',
          paragraphs: [
            'Arrive in Quito, Ecuador, the gateway to your Galapagos adventure. Upon arrival at Mariscal Sucre International Airport, you will be met by your local representative and transferred to your hotel.',
            'Depending on your arrival time, you may have the opportunity to explore a little of Quito or simply settle in and prepare for the days ahead.',
            'Quito sits high in the Andes and offers a fascinating introduction to Ecuador before you continue to the Galapagos Islands.',
            'Overnight in Quito.'
          ],
          accommodation: 'Hotel in Quito; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Airport arrival transfer to the hotel.'
        },
        {
          day: 2,
          title: 'Quito to Baltra – Santa Cruz Highlands',
          image: 'https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg',
          paragraphs: [
            'Fly from Quito to Baltra Island and begin your Galapagos adventure on Santa Cruz Island. After arriving, cross the Itabaca Channel and continue into the highlands, where the landscape becomes greener and cooler than the coastal areas.',
            'Visit a private ranch in the highlands, one of the best places to observe giant Galapagos tortoises in their natural environment. These impressive animals can often be seen moving through the vegetation, feeding and resting around the ranch grounds.',
            'Enjoy the surrounding landscapes and learn more about the unique environment of Santa Cruz before continuing to Puerto Ayora, the island’s main town and your base for the next experiences in the Galapagos.',
            'Overnight on Santa Cruz Island.'
          ],
          accommodation: 'Hotel on Santa Cruz Island; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Flight from Quito to Baltra, transfer across the Itabaca Channel and highlands excursion.'
        },
        {
          day: 3,
          title: 'Uninhabited Island Excursion',
          image: 'https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg',
          paragraphs: [
            'Today, discover one of the Galapagos Islands’ uninhabited visitor sites on a full-day excursion surrounded by unique wildlife and striking natural landscapes.',
            'Travel by boat to an island where there are no towns or permanent settlements, allowing you to experience the Galapagos in a natural setting.',
            'Walk along designated trails with your guide and observe the wildlife living among the volcanic terrain, including marine birds, sea lions, iguanas and other native species.',
            'During the excursion, enjoy time in the water for snorkeling and the possibility of seeing colourful fish and other marine life.',
            'The combination of land exploration, wildlife and ocean activities makes this one of the most varied days of the journey.',
            'Overnight on Santa Cruz Island.'
          ],
          accommodation: 'Hotel on Santa Cruz Island; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Boat excursion to an uninhabited Galapagos visitor site; snorkeling equipment and arrangements to be confirmed.'
        },
        {
          day: 4,
          title: 'Tortuga Bay and Charles Darwin Research Station',
          image: 'https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg',
          paragraphs: [
            'Start the day with a visit to Tortuga Bay, one of the most beautiful coastal areas on Santa Cruz Island. Follow the trail through the dry forest towards the beach and enjoy the impressive combination of white sand, clear Pacific waters and native wildlife.',
            'Along the way, keep an eye out for marine iguanas, birds and other species that inhabit this protected area.',
            'After exploring Tortuga Bay, return to Puerto Ayora and continue in the afternoon with a visit to the Charles Darwin Research Station.',
            'Learn about the conservation work carried out in the Galapagos and the efforts to protect its unique ecosystems and native species.',
            'The day combines some of Santa Cruz’s most iconic landscapes with an insight into the scientific and conservation work that helps preserve the islands.',
            'Overnight on Santa Cruz Island.'
          ],
          accommodation: 'Hotel on Santa Cruz Island; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Local transfers and visits to Tortuga Bay and Charles Darwin Research Station.'
        },
        {
          day: 5,
          title: 'Santa Cruz to Isabela – Las Tintoreras',
          image: 'https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg',
          paragraphs: [
            'Leave Santa Cruz behind and travel by speedboat across the sea to Isabela Island, the largest island in the Galapagos and one of the most fascinating places to experience its volcanic landscapes and wildlife.',
            'After arriving in Puerto Villamil, continue to Las Tintoreras, a small group of volcanic islets surrounded by clear waters.',
            'Explore the area with your guide and look for marine iguanas, sea lions, Galapagos penguins and the white-tip reef sharks that give the site its name.',
            'There is also time to snorkel and discover the rich marine life around the islets.',
            'Return to Puerto Villamil and enjoy the atmosphere of this peaceful coastal town.',
            'Overnight on Isabela Island.'
          ],
          accommodation: 'Hotel on Isabela Island; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Speedboat transfer from Santa Cruz to Isabela and Las Tintoreras excursion.'
        },
        {
          day: 6,
          title: 'Sierra Negra Volcano',
          image: 'https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg',
          paragraphs: [
            'Today, discover the spectacular volcanic side of Isabela on an excursion to Sierra Negra Volcano.',
            'Follow the trail through changing landscapes, from highland vegetation to wide expanses of lava and volcanic rock, while your guide explains how volcanic activity has shaped the island.',
            'The viewpoint over the enormous crater provides an impressive perspective of Isabela’s geological history.',
            'Depending on the route and local conditions, continue towards the volcanic landscapes of the surrounding area before returning to Puerto Villamil.',
            'This active day offers a different experience from the marine excursions and highlights why Isabela is considered one of the most geologically fascinating islands in the Galapagos.',
            'Overnight on Isabela Island.'
          ],
          accommodation: 'Hotel on Isabela Island; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Guided Sierra Negra Volcano excursion; walking route and operating conditions to be confirmed.'
        },
        {
          day: 7,
          title: 'Explore Isabela Island',
          image: 'https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg',
          paragraphs: [
            'Enjoy a free day on Isabela Island and choose how you would like to experience more of Puerto Villamil and its surroundings.',
            'You can spend time on the beach, explore the town, visit nearby natural areas or choose an optional activity such as cycling to the Wall of Tears or snorkeling at Concha Perla.',
            'The Wall of Tears offers an interesting connection with Isabela’s more recent history, while Concha Perla is known for its clear waters and marine life.',
            'This flexible day allows you to add an experience that matches your interests or simply enjoy more time surrounded by the island’s beaches and wildlife.',
            'Overnight on Isabela Island.'
          ],
          accommodation: 'Hotel on Isabela Island; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Day at leisure; optional cycling and snorkeling activities available at additional cost.'
        },
        {
          day: 8,
          title: 'Isabela to Santa Cruz – Bay Tour',
          image: 'https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg',
          paragraphs: [
            'Travel by speedboat back to Santa Cruz Island and continue with a boat tour around the beautiful bay of Puerto Ayora.',
            'Explore several coastal sites where volcanic formations meet the clear waters of the Galapagos.',
            'Depending on conditions and the day’s operation, visit places such as La Lobería, Canal del Amor, Shark Channel and Las Grietas.',
            'Along the way, look for sea lions, marine iguanas, sea turtles, rays and tropical fish.',
            'Opportunities for snorkeling make this a wonderful final encounter with the underwater world of the Galapagos before returning to Puerto Ayora.',
            'Overnight on Santa Cruz Island.'
          ],
          accommodation: 'Hotel on Santa Cruz Island; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Speedboat transfer from Isabela to Santa Cruz and local bay tour.'
        },
        {
          day: 9,
          title: 'Santa Cruz to Baltra – Return to Quito',
          image: 'https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg',
          paragraphs: [
            'Your Galapagos adventure comes to an end today as you leave Puerto Ayora and travel towards Baltra Airport.',
            'The transfer takes you across Santa Cruz Island and through the Itabaca Channel area before continuing to the airport for your flight back to Quito.',
            'Along the way, you will have a final opportunity to appreciate the landscapes that have made Santa Cruz such an important part of your island-hopping experience.',
            'Upon arrival in Quito, transfer to your hotel and enjoy your final evening in Ecuador.',
            'Overnight in Quito.'
          ],
          accommodation: 'Hotel in Quito; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Transfer from Puerto Ayora to Baltra Airport and flight to Quito.'
        },
        {
          day: 10,
          title: 'Departure from Quito',
          image: 'https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg',
          paragraphs: [
            'Enjoy your final morning in Ecuador before your international departure.',
            'Depending on your flight schedule, you may have some free time to explore Quito independently, visit a nearby attraction or enjoy a final Ecuadorian breakfast.',
            'At the appropriate time, transfer to Mariscal Sucre International Airport for your onward flight.',
            'Your 10-day journey through the Galapagos Islands comes to an end, taking with you memories of giant tortoises, volcanic landscapes, uninhabited islands and unforgettable encounters with the wildlife of this unique archipelago.'
          ],
          accommodation: 'No overnight stay; departure day.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Airport transfer for international departure.'
        }
      ]
    }
  ],
  included: [
    'Accommodation, guide, meals, transport and visa are listed as included in the source; confirm the exact package scope.',
    'The stated island excursions and transfers as described in the itinerary.',
    'The listed travel services between Quito, Baltra, Santa Cruz and Isabela, subject to confirmation.'
  ],
  includedNote: 'The source lists accommodation, guide, meals, transport and visa as included. Confirm the exact hotel category, island transfers, domestic flights, boat excursions and daily meal plan before publishing or selling this package.',
  excluded: [
    'Flights and insurance are listed as excluded in the source, although the final-day section also lists flights as included. Confirm this inconsistency with the supplier.',
    'Personal expenses and optional activities not specifically listed as included.',
    'Optional activities on Isabela Island, including cycling and snorkeling experiences, unless confirmed as part of the package.',
    'Services and entrance fees not expressly listed as included.'
  ],
  travelInfo: [
    {
      country: 'Ecuador',
      blocks: [
        {
          icon: 'wallet',
          title: 'Currency',
          body: 'The official currency is the United States Dollar (USD). Carry a suitable payment method and some cash for smaller purchases, local services and personal expenses.'
        },
        {
          icon: 'shield',
          title: 'Travel Essentials',
          body: 'Carry your passport, booking confirmations and travel documents. Pack comfortable walking shoes, lightweight clothing, sun protection and swimwear for island and marine activities.'
        },
        {
          icon: 'stamp',
          title: 'Visa and Entry',
          body: 'Visa and entry requirements depend on your nationality and travel route. Check current official Ecuador entry requirements before booking and travelling.'
        },
        {
          icon: 'calendar',
          title: 'Best Time to Visit',
          body: 'December to May is generally warmer and calmer, while June to November is cooler and often offers richer marine activity. Wildlife sightings and sea conditions vary throughout the year.'
        },
        {
          icon: 'heart',
          title: 'Local Experiences',
          body: 'Discover giant tortoises, marine iguanas, sea lions, Galapagos penguins, volcanic landscapes and the conservation work that protects this unique archipelago. Follow local wildlife guidelines and maintain respectful distances from animals.'
        }
      ]
    }
  ],
  travelInfoNote: 'Seasonal guidance and general travel information are provided for planning context. Check current island access rules, marine conditions, excursion schedules and official entry requirements before travel.',
  relatedPackageIds: [
    'peru-undone-16-days',
    'peru-lima-cusco-machu-picchu-puno',
    'best-of-patagonia-argentina-chile-11-days',
    'patagonia-peaks-glaciers-13-days'
  ]
},
{
  slug: 'bolivia-highlights',
  title: 'Bolivia Highlights',
  titleAccent: 'Bolivia Highlights',
  headingBefore: 'Discover',
  headingAccent: 'Bolivia',
  eyebrow: 'BOLIVIA · CULTURE · NATURE · DISCOVERY',
  durationDays: 11,
  nights: 10,
  countries: 1,
  price: 347912,
  priceNote: 'INR 3,47,912 per person',
  bestTime: 'May to October is generally the drier season for the Bolivian Altiplano; nights can be very cold.',
  heroImage: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
  heroAlt: 'Bolivian Altiplano and salt-flat scenery',
  overview: [
    'Discover Bolivia’s high-altitude cities, vast salt flats, remote Andean landscapes and colonial heritage on an 11-day adventure.',
    'Begin in La Paz before travelling to Uyuni and exploring the Salar de Uyuni, desert landscapes and colourful lagoons by 4WD.',
    'Continue to Potosi and Sucre before returning to La Paz.'
  ],
  highlights: [
    {
      icon: 'cities',
      value: 'La Paz Witches Market',
      label: 'Cultural Discovery',
      note: 'Explore the colourful Witches Market and discover traditional Bolivian culture.'
    },
    {
      icon: 'mountain',
      value: 'Salar de Uyuni',
      label: 'Salt Flat Adventure',
      note: 'Experience the vast white landscapes of the world-famous Uyuni Salt Flats.'
    },
    {
      icon: 'heritage',
      value: 'Train Cemetery',
      label: 'Historic Landmark',
      note: 'Discover the abandoned locomotives and railway history near Uyuni.'
    },
    {
      icon: 'mountain',
      value: 'Laguna Colorada',
      label: 'Andean Landscape',
      note: 'Explore the striking red lake surrounded by remote high-altitude desert scenery.'
    },
    {
      icon: 'heritage',
      value: 'Potosi',
      label: 'Colonial Heritage',
      note: 'Discover the historic mining city and its colonial-era architecture.'
    },
    {
      icon: 'cities',
      value: 'Sucre',
      label: 'White City',
      note: 'Explore Bolivia’s constitutional capital and its beautifully preserved colonial streets.'
    }
  ],
  summary: [
    {
      days: 'Day 1',
      country: 'Bolivia',
      places: 'La Paz',
      stay: 'Overnight in La Paz.'
    },
    {
      days: 'Day 2',
      country: 'Bolivia',
      places: 'La Paz to Uyuni',
      stay: 'Overnight in Uyuni.'
    },
    {
      days: 'Day 3',
      country: 'Bolivia',
      places: 'Train Cemetery / Colchani / Salar de Uyuni',
      stay: 'Homestay-style accommodation in a local village.'
    },
    {
      days: 'Day 4',
      country: 'Bolivia',
      places: 'Siloli Desert / Laguna Colorada',
      stay: 'Local community accommodation at Huayllajara or Polques.'
    },
    {
      days: 'Day 5',
      country: 'Bolivia',
      places: 'Laguna Verde / Valle de Rocas / Uyuni',
      stay: 'Overnight in Uyuni.'
    },
    {
      days: 'Day 6',
      country: 'Bolivia',
      places: 'Uyuni to Potosi',
      stay: 'Overnight in Potosi.'
    },
    {
      days: 'Day 7',
      country: 'Bolivia',
      places: 'Potosi to Sucre',
      stay: 'Overnight in Sucre.'
    },
    {
      days: 'Day 8',
      country: 'Bolivia',
      places: 'Sucre / Cal Orcko',
      stay: 'Overnight in Sucre.'
    },
    {
      days: 'Day 9',
      country: 'Bolivia',
      places: 'Sucre / Chataquila Trek',
      stay: 'Overnight in Sucre.'
    },
    {
      days: 'Day 10',
      country: 'Bolivia',
      places: 'Sucre to La Paz',
      stay: 'Overnight in La Paz.'
    },
    {
      days: 'Day 11',
      country: 'Bolivia',
      places: 'La Paz / Departure',
      stay: 'Departure.'
    }
  ],
  routeStops: [
    {
      label: 'La Paz',
      country: 'Bolivia',
      dayRange: 'Days 1, 10–11',
      coords: [-16.4897, -68.1193]
    },
    {
      label: 'Uyuni',
      country: 'Bolivia',
      dayRange: 'Days 2–5',
      coords: [-20.46, -66.825]
    },
    {
      label: 'Salar de Uyuni',
      country: 'Bolivia',
      dayRange: 'Days 3–5',
      coords: [-20.1338, -67.4891]
    },
    {
      label: 'Laguna Colorada',
      country: 'Bolivia',
      dayRange: 'Day 4',
      coords: [-22.19, -67.78]
    },
    {
      label: 'Potosi',
      country: 'Bolivia',
      dayRange: 'Days 6–7',
      coords: [-19.5836, -65.7531]
    },
    {
      label: 'Sucre',
      country: 'Bolivia',
      dayRange: 'Days 7–10',
      coords: [-19.0196, -65.2619]
    }
  ],
  routeTitle: 'A Journey Through Bolivia',
  routeDescription: 'Discover Bolivia from the high-altitude streets of La Paz to the extraordinary Uyuni Salt Flats, remote Andean desert landscapes and the colonial cities of Potosi and Sucre.',
  routeNote: 'Route-stop coordinates are approximate city or landmark reference points for map display. Confirm transport connections and exact stop locations before publishing.',
  chapters: [
    {
      id: 'bolivia-highlights',
      country: 'Bolivia',
      dayRange: 'Days 1–11',
      image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
      imageAlt: 'Bolivian Altiplano and salt-flat scenery',
      intro: 'Discover Bolivia’s high-altitude cities, vast salt flats, remote Andean landscapes and colonial heritage on an 11-day adventure.',
      days: [
        {
          day: 1,
          title: 'Arrival in La Paz',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            'Hola! Welcome to Bolivia. Sitting in a deep canyon approximately 3,600 metres above sea level, La Paz offers an unforgettable introduction to the country.',
            'Your trip begins with a welcome meeting at 6 pm. Afterwards, you may head out for a walk with your local leader and group.',
            'Explore the colourful and fascinating Witches Market, discover the bohemian streets of Calle Jaen or take an urban cable car ride for spectacular views of the surrounding mountains.',
            'Overnight in La Paz.'
          ],
          accommodation: 'Hotel in La Paz; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Arrival transfer and local sightseeing as arranged.'
        },
        {
          day: 2,
          title: 'La Paz to Uyuni',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            'Leave La Paz this morning and travel by private vehicle towards Uyuni, the gateway to Bolivia’s celebrated salt flats.',
            'Arrive in the late afternoon after travelling through the vast landscapes of the Bolivian Altiplano.',
            'Uyuni is a remote town on the edge of the high plateau, surrounded by dramatic open scenery stretching towards the borders of Argentina and Chile.',
            'After checking into your hotel, enjoy the evening at leisure and prepare for the upcoming 4WD adventure.',
            'Overnight in Uyuni.'
          ],
          accommodation: 'Hotel in Uyuni; the source describes basic but comfortable facilities. Confirm the property.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Private road transfer from La Paz to Uyuni.'
        },
        {
          day: 3,
          title: 'Salar de Uyuni – Salt Flat Adventure',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            'Begin your 4WD adventure to Salar de Uyuni, one of the most extraordinary natural landscapes in the Andes.',
            'First, visit the eerie Train Cemetery, where abandoned locomotives stand as reminders of the region’s railway history.',
            'Continue to Colchani, a small town known for its traditional salt production, before entering the vast white expanse of the salt flats.',
            'Visit a fascinating salt hotel and continue towards Isla Incahuasi, also known as Fish Island, a remarkable rocky outcrop covered in giant cacti. An optional hike offers views across the surrounding salt landscape.',
            'Continue south to a local village for a homestay-style experience and an included dinner.',
            'Overnight in local community accommodation.'
          ],
          accommodation: 'Homestay-style accommodation in a small local village; confirm facilities with the supplier.',
          meals: 'Dinner included as stated in the source; confirm breakfast and lunch arrangements.',
          travel: '4WD excursion through the Train Cemetery, Colchani, Salar de Uyuni and Isla Incahuasi.'
        },
        {
          day: 4,
          title: 'Siloli Desert and Laguna Colorada',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            'After breakfast, travel through the incredible wilderness of the Andean Desert.',
            'Pass Chiguana Salt Lake and the active Ollague Volcano, continuing past smaller high-altitude lakes that display different colours depending on the minerals and surrounding conditions.',
            'Explore the Siloli Desert, known for its colourful mountains and the remarkable Arbol de Piedra, or Stone Tree, rock formation.',
            'Continue into Eduardo Avaroa National Reserve and visit Laguna Colorada, the striking Red Lake. Keep an eye out for llamas, vicuñas, foxes and flamingos along the way.',
            'After a full day of exploration, reach your accommodation in a local community, either Huayllajara or Polques, and enjoy the included dinner.',
            'Overnight in local community accommodation.'
          ],
          accommodation: 'Local community accommodation at Huayllajara or Polques; confirm the final location and facilities.',
          meals: 'Breakfast and dinner as described in the source; confirm remaining meal arrangements.',
          travel: '4WD Altiplano excursion through Chiguana Salt Lake, Ollague Volcano, Siloli Desert and Eduardo Avaroa National Reserve.'
        },
        {
          day: 5,
          title: 'Laguna Verde and Return to Uyuni',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            'Rise early to experience the sunrise over the surrounding geysers. The bubbling fumaroles are particularly active in the cold morning air.',
            'There may be an opportunity to visit a hot spring for an optional morning dip, depending on conditions and availability.',
            'Continue through dramatic desert scenery towards Laguna Verde, a striking green lake, and Valle de Rocas, known for its unusual rock formations.',
            'Pass through the mining town of San Cristobal before returning to Uyuni at approximately 5 pm.',
            'Spend the evening at leisure. After several days in the desert, you may wish to enjoy dinner and drinks at a local restaurant at your own expense.',
            'Overnight in Uyuni.'
          ],
          accommodation: 'Hotel in Uyuni; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package; optional evening meal at personal expense.',
          travel: '4WD journey through the geyser region, Laguna Verde, Valle de Rocas and San Cristobal.'
        },
        {
          day: 6,
          title: 'Uyuni to Potosi',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            'Say goodbye to Uyuni and board a local bus for a scenic journey to Potosi in Bolivia’s southern highlands.',
            'Potosi has a remarkable and complex history shaped by its mining industry. Once one of the wealthiest cities in the world during the colonial silver boom, it retains impressive architectural reminders of that period.',
            'Enjoy an orientation walk with your local leader before spending the remainder of the day at leisure.',
            'You may choose to visit the National Mint Museum or the Santa Teresa Convent Museum to explore the city’s historical collections and heritage.',
            'Overnight in Potosi.'
          ],
          accommodation: 'Hotel in Potosi; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Local bus transfer from Uyuni to Potosi and an orientation walk.'
        },
        {
          day: 7,
          title: 'Potosi to Sucre',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            'Enjoy a free morning in Potosi before travelling by local bus to Sucre, Bolivia’s constitutional capital.',
            'Recognised as a UNESCO World Heritage Site, Sucre is celebrated for its preserved colonial architecture, historic churches, museums and elegant mansions.',
            'Many of its colonial buildings are painted white, giving the city its familiar nickname, the White City.',
            'On arrival, enjoy the afternoon at leisure and explore the surroundings at your own pace.',
            'Overnight in Sucre.'
          ],
          accommodation: 'Hotel in Sucre; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Local bus transfer from Potosi to Sucre.'
        },
        {
          day: 8,
          title: 'Sucre and Cal Orcko',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            'Spend the day discovering Bolivia’s beautiful constitutional capital. Begin with an orientation walk through the historic city centre.',
            'Continue to Cal Orcko, a remarkable site famous for its extensive collection of dinosaur footprints preserved in a limestone wall.',
            'You may also visit Museo de la Recoleta, a historic convent with collections of sculptures and paintings, as well as impressive views across the city.',
            'Spend some time around Plaza 25 de Mayo and explore the ornate historic buildings and churches nearby.',
            'Overnight in Sucre.'
          ],
          accommodation: 'Hotel in Sucre; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Local sightseeing and excursion to Cal Orcko as arranged.'
        },
        {
          day: 9,
          title: 'Chataquila Pre-Inca Trek',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            'Today, set off on a hike along the ancient Pre-Inca path known as the Chataquila trek.',
            'The route is mostly downhill and offers beautiful views across the surrounding Andean landscape.',
            'After the trek, enjoy free time for the rest of the afternoon to relax or continue exploring Sucre independently.',
            'Overnight in Sucre.'
          ],
          accommodation: 'Hotel in Sucre; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Transfer to and from the Chataquila trekking route as arranged.'
        },
        {
          day: 10,
          title: 'Sucre to La Paz',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            'Depending on flight time and availability, travel back to La Paz by air in the morning or afternoon.',
            'After arriving, transfer to your hotel and enjoy some free time.',
            'You may choose to visit the Coca Museum to learn about the history and cultural significance of the coca plant in South American societies, or simply relax at your hotel.',
            'Overnight in La Paz.'
          ],
          accommodation: 'Hotel in La Paz; confirm the property with the supplier.',
          meals: 'Meals as per the confirmed package.',
          travel: 'Domestic flight from Sucre to La Paz, subject to flight schedule and availability.'
        },
        {
          day: 11,
          title: 'Departure from La Paz',
          image: 'https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg',
          paragraphs: [
            'Your Bolivian adventure comes to an end after breakfast.',
            'With no activities planned, you are free to depart at your convenience. Depending on your flight schedule, you may have some additional time to explore La Paz independently.',
            'For travellers wishing to extend their stay, additional nights and experiences can be arranged separately.',
            'Departure from La Paz.'
          ],
          accommodation: 'No overnight stay; departure day.',
          meals: 'Breakfast if included in the confirmed package.',
          travel: 'Airport transfer and onward departure arrangements to be confirmed.'
        }
      ]
    }
  ],
  included: [
    'Accommodation, guide, meals, transport and visa are listed as included in the source; confirm exact details with the operator.',
    '4WD excursion to the Salar de Uyuni and the Altiplano landscapes as described.',
    'Local transport between Uyuni, Potosi and Sucre, subject to supplier confirmation.'
  ],
  includedNote: 'The source lists accommodation, guide, meals, transport and visa as included. Confirm the exact accommodation standard, daily meal plan, domestic flight arrangements and transport services before publishing or selling this package.',
  excluded: [
    'Flights and insurance are listed as excluded in the source. Confirm whether the domestic Sucre–La Paz flight is included.',
    'Personal expenses and services not specifically included.',
    'Optional activities such as the Isla Incahuasi hike and hot spring visit unless confirmed as included.',
    'Optional meals, drinks and services during free time.'
  ],
  travelInfo: [
    {
      country: 'Bolivia',
      blocks: [
        {
          icon: 'wallet',
          title: 'Currency',
          body: 'The local currency is the Bolivian Boliviano (BOB). Carry a suitable payment method and some local currency for smaller purchases and personal expenses.'
        },
        {
          icon: 'shield',
          title: 'Travel Essentials',
          body: 'Carry your passport, travel documents and booking confirmations. Pack warm layers, gloves and comfortable walking shoes. Temperatures can fall sharply at night in the high-altitude desert.'
        },
        {
          icon: 'stamp',
          title: 'Visa and Entry',
          body: 'Visa and entry requirements depend on your nationality. Check current official Bolivian entry requirements before travelling.'
        },
        {
          icon: 'calendar',
          title: 'Best Time to Visit',
          body: 'May to October is generally the drier season for the Bolivian Altiplano. Nights can be very cold, particularly during the salt-flat and desert excursions.'
        },
        {
          icon: 'heart',
          title: 'Local Experiences',
          body: 'Discover traditional markets, colonial cities, vast salt flats, high-altitude lagoons and remote Andean communities. Respect local customs and follow your guide’s advice during high-altitude excursions.'
        }
      ]
    }
  ],
  travelInfoNote: 'Seasonal guidance and general travel information are provided for planning context. Check current local weather, altitude considerations, transport schedules and official entry requirements before travel.',
  relatedPackageIds: [
    'peru-undone-16-days',
    'peru-lima-cusco-machu-picchu-puno',
    'best-of-patagonia-argentina-chile-11-days',
    'patagonia-peaks-glaciers-13-days'
  ]
},
{
  slug: "classic-private-japan-tokyo-to-hiroshima",
  title: "10-Day Classic Private Tour of Japan from Tokyo",
  titleAccent: "10-Day Classic Private Tour of Japan from Tokyo",
  headingBefore: "Discover",
  headingAccent: "Japan",
  eyebrow: "JAPAN · CULTURE · NATURE · DISCOVERY",
  durationDays: 10,
  nights: 9,
  countries: 1,
  price: 0,
  priceNote: "Price on request",
  bestTime: "March to May and October to November are popular seasons for comfortable sightseeing; seasonal conditions vary.",
  heroImage: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
  heroAlt: "Japanese city and mountain scenery",
  overview: [
    "Explore Japan on a 10-day private tour linking Tokyo, Mount Fuji and Hakone, the Japanese Alps, historic villages and the Kansai region.",
    "Visit Takayama, Shirakawa-go and Kanazawa before travelling to Kyoto for temples, traditional districts and a tea ceremony.",
    "Continue to Nara and Hiroshima, including Miyajima Island and the Peace Memorial area, before departing from Osaka."
  ],
  highlights: [
    {
      icon: "cities",
      value: "Tokyo city tour",
      label: "Experience",
      note: "Discover Tokyo's historic shrines, imperial landmarks and lively riverside scenery."
    },
    {
      icon: "mountain",
      value: "Mount Fuji and Hakone",
      label: "Nature",
      note: "Experience volcanic landscapes, a ropeway journey and a scenic Lake Ashi cruise."
    },
    {
      icon: "heritage",
      value: "Takayama old town",
      label: "Heritage",
      note: "Explore traditional streets, historic buildings and local cultural landmarks."
    },
    {
      icon: "heritage",
      value: "Shirakawa-go",
      label: "Village",
      note: "Discover traditional gassho-style houses and mountain village scenery."
    },
    {
      icon: "heritage",
      value: "Kyoto temples",
      label: "Culture",
      note: "Visit iconic temples, shrines, traditional streets and experience a Japanese tea ceremony."
    },
    {
      icon: "cities",
      value: "Hiroshima and Miyajima",
      label: "Discovery",
      note: "Explore Miyajima Island and Hiroshima's important Peace Memorial landmarks."
    }
  ],
  summary: [
    {
      days: "Day 1",
      country: "Japan",
      places: "Arrival in Tokyo and airport pick-up",
      stay: "Tokyo"
    },
    {
      days: "Day 2",
      country: "Japan",
      places: "Tokyo city tour",
      stay: "Tokyo"
    },
    {
      days: "Day 3",
      country: "Japan",
      places: "Hakone, Mount Fuji, Owakudani Valley and Lake Ashi",
      stay: "Tokyo"
    },
    {
      days: "Day 4",
      country: "Japan",
      places: "Tokyo to Takayama and old town sightseeing",
      stay: "Takayama"
    },
    {
      days: "Day 5",
      country: "Japan",
      places: "Shirakawa-go and Kanazawa",
      stay: "Kanazawa"
    },
    {
      days: "Day 6",
      country: "Japan",
      places: "Kanazawa to Kyoto and traditional district sightseeing",
      stay: "Kyoto"
    },
    {
      days: "Day 7",
      country: "Japan",
      places: "Kyoto to Nara and return to Kyoto",
      stay: "Kyoto"
    },
    {
      days: "Day 8",
      country: "Japan",
      places: "Kyoto sightseeing and bullet train to Hiroshima",
      stay: "Hiroshima"
    },
    {
      days: "Day 9",
      country: "Japan",
      places: "Miyajima Island, Hiroshima and onward train to Osaka",
      stay: "Osaka"
    },
    {
      days: "Day 10",
      country: "Japan",
      places: "Osaka sightseeing and departure",
      stay: "Departure"
    }
  ],
  routeStops: [
    {
      label: "Tokyo",
      country: "Japan",
      dayRange: "Days 1–3",
      coords: [35.6762, 139.6503]
    },
    {
      label: "Hakone",
      country: "Japan",
      dayRange: "Day 3",
      coords: [35.2324, 139.1069]
    },
    {
      label: "Takayama",
      country: "Japan",
      dayRange: "Day 4",
      coords: [36.1461, 137.2522]
    },
    {
      label: "Shirakawa-go",
      country: "Japan",
      dayRange: "Day 5",
      coords: [36.2576, 136.9061]
    },
    {
      label: "Kanazawa",
      country: "Japan",
      dayRange: "Days 5–6",
      coords: [36.5613, 136.6562]
    },
    {
      label: "Kyoto",
      country: "Japan",
      dayRange: "Days 6–8",
      coords: [35.0116, 135.7681]
    },
    {
      label: "Nara",
      country: "Japan",
      dayRange: "Day 7",
      coords: [34.6851, 135.8048]
    },
    {
      label: "Hiroshima",
      country: "Japan",
      dayRange: "Days 8–9",
      coords: [34.3853, 132.4553]
    },
    {
      label: "Osaka",
      country: "Japan",
      dayRange: "Days 9–10",
      coords: [34.6937, 135.5023]
    }
  ],
  routeTitle: "A Journey Through Japan",
  routeDescription: "Travel from Tokyo through Hakone, Takayama, Shirakawa-go and Kanazawa before discovering Kyoto, Nara, Hiroshima and Osaka.",
  routeNote: "Route-stop coordinates are approximate city or landmark reference points for map display. Confirm transport connections and exact stop locations before publishing.",
  chapters: [
    {
      id: "classic-private-japan-tokyo-to-hiroshima",
      country: "Japan",
      dayRange: "Days 1–10",
      image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
      imageAlt: "Japanese city and mountain scenery",
      intro: "Explore Japan on a private journey combining modern cities, mountain scenery, traditional villages, historic temples and important cultural landmarks.",
      days: [
        {
          day: 1,
          title: "Arrival in Tokyo and Airport Pick-up",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Arrive at Narita or Haneda Airport, where your guide will meet you outside customs and assist with your transfer into Tokyo.",
            "The remainder of the day is free to relax after your journey or explore the surrounding neighbourhood at your own pace."
          ],
          accommodation: "Tokyo hotel; property to be confirmed.",
          meals: "Meals as per confirmed booking.",
          travel: "Airport pick-up and transfer to Tokyo."
        },
        {
          day: 2,
          title: "Tokyo City Tour",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Begin at Meiji Jingu Shrine, one of Tokyo's most significant Shinto sites, surrounded by peaceful woodland and traditional architecture.",
            "Continue to the Imperial Palace area to explore Kokyo Gaien National Garden, the East Gardens and the photogenic Nijubashi Bridge.",
            "Discover Asakusa, passing through Kaminarimon Gate and Nakamise-dori Street before visiting the historic Senso-ji Temple.",
            "Finish with a Sumida River cruise, enjoying views of Tokyo's skyline, bridges and waterfront landmarks."
          ],
          accommodation: "Tokyo hotel; property to be confirmed.",
          meals: "Breakfast; confirm the remaining meal arrangements.",
          travel: "Guided city sightseeing and Sumida River cruise."
        },
        {
          day: 3,
          title: "Hakone, Mount Fuji and Lake Ashi",
          image: "https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg",
          paragraphs: [
            "Travel from Tokyo towards Hakone by train, beginning a scenic journey through the mountain region.",
            "Experience the Hakone Tozan Railway and cable car before continuing by ropeway to Owakudani Valley, known for its volcanic landscapes.",
            "Continue towards Togendai and enjoy panoramic views of the Hakone Mountains and Lake Ashi, with Mount Fuji visible in the distance when weather permits.",
            "Take a scenic cruise across Lake Ashi before returning to Tokyo by train."
          ],
          accommodation: "Tokyo hotel; property to be confirmed.",
          meals: "Breakfast; confirm the remaining meal arrangements.",
          travel: "Train journeys, Hakone local transport, ropeway, Lake Ashi cruise and return train."
        },
        {
          day: 4,
          title: "Tokyo to Takayama",
          image: "https://images.pexels.com/photos/3408354/pexels-photo-3408354.jpeg",
          paragraphs: [
            "Leave Tokyo by bullet train and continue towards Takayama, a beautiful mountain town known for its traditional atmosphere.",
            "Meet your local guide at Takayama Station and proceed to the hotel to leave your luggage.",
            "Explore Sanmachi Suji in Takayama Old Town, walking past historic merchant houses and Nakabashi Bridge.",
            "Visit Takayama Jinya and Takayama Showa Kan before continuing to Hida Kokubun-ji Temple, known for its historic architecture and cultural traditions."
          ],
          accommodation: "Takayama hotel; property to be confirmed.",
          meals: "Breakfast; confirm the remaining meal arrangements.",
          travel: "Bullet train journey from Tokyo and local sightseeing transport."
        },
        {
          day: 5,
          title: "Shirakawa-go and Kanazawa",
          image: "https://images.pexels.com/photos/402028/pexels-photo-402028.jpeg",
          paragraphs: [
            "Travel through the Japanese countryside to Shirakawa-go, a UNESCO-listed historic village famous for its traditional gassho-style houses.",
            "Visit Wada House to learn about the village's traditional lifestyle and explore the surrounding settlement.",
            "Continue to the Ogimachi Castle Observation Deck for panoramic views across the village and its mountain setting.",
            "Travel onwards to Kanazawa and visit Kenrokuen Garden, celebrated for its carefully designed landscapes and seasonal beauty.",
            "Explore Kanazawa Castle Park, Higashichaya Old Town and the Nagamachi Samurai District before returning to your hotel."
          ],
          accommodation: "Kanazawa hotel; property to be confirmed.",
          meals: "Breakfast; confirm the remaining meal arrangements.",
          travel: "Bus transfers between Takayama, Shirakawa-go and Kanazawa, with local sightseeing."
        },
        {
          day: 6,
          title: "Kanazawa to Kyoto",
          image: "https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg",
          paragraphs: [
            "Travel from Kanazawa to Kyoto by train, enjoying the journey into Japan's historic cultural capital.",
            "Explore the Gion district, Yasaka Shrine and the iconic Yasaka Pagoda area.",
            "Walk through the atmospheric streets of Ninenzaka and Sannenzaka, lined with traditional wooden buildings and local shops.",
            "Visit Kiyomizu-dera, one of Kyoto's best-known temples, before enjoying a traditional tea ceremony with a maiko performance in Gion.",
            "Spend the evening experiencing the atmosphere of Kyoto's traditional streets before returning to your hotel."
          ],
          accommodation: "Kyoto hotel; property to be confirmed.",
          meals: "Breakfast; confirm the remaining meal arrangements.",
          travel: "Train from Kanazawa to Kyoto and local sightseeing transport. Return taxi is at personal expense according to the source."
        },
        {
          day: 7,
          title: "Kyoto to Nara and Return",
          image: "https://images.pexels.com/photos/208701/pexels-photo-208701.jpeg",
          paragraphs: [
            "Take a train to Nara, Japan's former capital, and explore the spacious grounds of Nara Park.",
            "Visit Kofuku-ji Temple and Isuien Garden before continuing along the traditional approach to Kasuga Taisha Shrine.",
            "Discover Todai-ji Temple and its impressive Great Buddha Hall, one of the most important Buddhist landmarks in Japan.",
            "In the afternoon, explore Naramachi, a historic neighbourhood known for its traditional townhouses and quieter streets.",
            "Visit Naramachi Lattice House and return to Kyoto with your guide."
          ],
          accommodation: "Kyoto hotel; property to be confirmed.",
          meals: "Breakfast; confirm the remaining meal arrangements.",
          travel: "Return train journey between Kyoto and Nara and local sightseeing transport."
        },
        {
          day: 8,
          title: "Kyoto Sightseeing and Train to Hiroshima",
          image: "https://images.pexels.com/photos/402028/pexels-photo-402028.jpeg",
          paragraphs: [
            "Begin at Fushimi Inari-taisha Shrine, famous for its thousands of vermilion torii gates leading into the forested hills.",
            "Continue to Sanjusangendo Temple and admire its remarkable collection of Buddhist Kannon statues.",
            "Explore Nishiki Market, where you can discover traditional Japanese snacks, local ingredients and food specialities.",
            "Visit Nijo Castle, known for its historic architecture, gardens and connections to the Tokugawa shogunate.",
            "Finish the Kyoto sightseeing programme at Kinkaku-ji, the celebrated Golden Pavilion.",
            "Collect your luggage and board the reserved bullet train to Hiroshima."
          ],
          accommodation: "Hiroshima hotel; property to be confirmed.",
          meals: "Breakfast; confirm the remaining meal arrangements.",
          travel: "Kyoto sightseeing transport and reserved bullet train to Hiroshima."
        },
        {
          day: 9,
          title: "Hiroshima and Miyajima Exploration",
          image: "https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg",
          paragraphs: [
            "Begin with a visit to Miyajima Island, travelling across Hiroshima Bay to discover its scenic surroundings and the famous Itsukushima Shrine.",
            "Return to Hiroshima and visit the Atomic Bomb Dome, an important historical landmark preserved as a reminder of the events of 1945.",
            "Explore Hiroshima Peace Memorial Park and its monuments before visiting the Peace Memorial Museum to understand the city's history and its message of peace.",
            "In the late afternoon, travel by reserved train from Hiroshima to Osaka and make your way to the hotel."
          ],
          accommodation: "Osaka hotel; property to be confirmed.",
          meals: "Breakfast; confirm the remaining meal arrangements.",
          travel: "Miyajima excursion, local Hiroshima transport and reserved train to Osaka."
        },
        {
          day: 10,
          title: "Osaka Sightseeing and Departure",
          image: "https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg",
          paragraphs: [
            "Spend the morning exploring Osaka, beginning with Kuromon Market, often known as Osaka's Kitchen, where you can discover local food and market culture.",
            "Continue to Osaka Castle and its surrounding park to learn about the city's history.",
            "If time permits, visit the Shinsekai commercial district and see the landmark Tsutenkaku Tower.",
            "After sightseeing, make your own way to the airport for your onward flight. An evening departure is recommended."
          ],
          accommodation: "Departure day; no overnight stay included.",
          meals: "Breakfast; confirm the remaining meal arrangements.",
          travel: "Local sightseeing and self-arranged airport transfer."
        }
      ]
    }
  ],
  included: [
    "English-speaking guide and entrance fees to listed sights, as specified in the source.",
    "Public transport, including express bus and bullet train journeys, as per the itinerary.",
    "Eight breakfasts as listed in the source."
  ],
  includedNote: "The source lists eight breakfasts for this 10-day journey. Confirm the final meal plan, accommodation arrangements and all transport inclusions with the supplier before publishing.",
  excluded: [
    "Festival or holiday peak-season surcharges.",
    "Accommodation unless separately confirmed in the supplier quotation.",
    "International airfare and travel insurance.",
    "Visa charges and personal expenses.",
    "Meals beyond the stated breakfasts unless confirmed.",
    "Personal airport transfers or local transport not specified as included."
  ],
  travelInfo: [
    {
      country: "Japan",
      blocks: [
        {
          icon: "wallet",
          title: "Currency",
          body: "The local currency is Japanese Yen (JPY). Carry a suitable payment method and some local currency for personal expenses."
        },
        {
          icon: "shield",
          title: "Travel Essentials",
          body: "Carry your passport, booking confirmations and travel documents. Pack comfortable walking shoes and clothing suited to the region's weather and planned activities."
        },
        {
          icon: "stamp",
          title: "Visa",
          body: "Visa and entry requirements depend on your nationality and transit route. Check current official requirements before booking."
        },
        {
          icon: "calendar",
          title: "Best Time to Visit",
          body: "March to May and October to November are popular seasons for comfortable sightseeing. Seasonal weather and crowd levels can vary."
        },
        {
          icon: "heart",
          title: "Local Experiences",
          body: "Experience Japan's traditional temples, historic villages, local markets, tea culture and scenic mountain landscapes throughout the journey."
        }
      ]
    }
  ],
  travelInfoNote: "Seasonal guidance and general travel information are provided for planning purposes. Check current local conditions and official travel advice before departure.",
  relatedPackageIds: [
    "japan-private-tour-tokyo-kyoto-osaka",
    "vietnam-ha-long-bay-cruise-expedition",
    "hanoi-lan-ha-bay-3n4d"
  ]
},
{
  slug: "japan-private-tour-tokyo-kyoto-osaka",
  title: "10-Day Japan Private Tour: Unveiling Maximum Attractions",
  titleAccent: "Unveiling Maximum Attractions",
  headingBefore: "Discover",
  headingAccent: "Japan",
  eyebrow: "JAPAN · CULTURE · NATURE · DISCOVERY",
  durationDays: 10,
  nights: 9,
  countries: 1,
  price: 500000,
  priceNote: "Price on request",
  bestTime: "March to May and October to November are popular seasons for comfortable sightseeing.",
  heroImage: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
  heroAlt: "Japanese city and mountain scenery",
  overview: [
    "Explore Japan's most recognisable cities and landscapes on a 10-day private tour covering Tokyo, Mount Fuji, Hakone, Nagano and Nikko.",
    "Continue to Osaka for its castle, temples and lively shopping districts, then discover Kyoto's shrines, gardens and traditional streets.",
    "Visit Nara's temples and deer park and finish with Hiroshima's Peace Memorial Park and historic landmarks."
  ],
  highlights: [
    {
      icon: "cities",
      value: "Tokyo and Tsukiji",
      label: "Experience",
      note: "Discover Tokyo's famous markets, historic temples, modern landmarks and vibrant shopping districts."
    },
    {
      icon: "mountain",
      value: "Mount Fuji viewpoints",
      label: "Nature",
      note: "Enjoy beautiful views of Mount Fuji from Lake Kawaguchi, Oishi Park and Chureito Pagoda."
    },
    {
      icon: "mountain",
      value: "Nagano Snow Monkey Park",
      label: "Wildlife",
      note: "Explore Nagano's mountain scenery and the famous snow monkey habitat."
    },
    {
      icon: "heritage",
      value: "Nikko",
      label: "Heritage",
      note: "Discover historic shrines, temples and traditional Japanese architecture."
    },
    {
      icon: "heritage",
      value: "Osaka Castle",
      label: "Culture",
      note: "Explore Osaka's historic castle, temples, shopping streets and city attractions."
    },
    {
      icon: "cities",
      value: "Kyoto and Nara",
      label: "Discovery",
      note: "Visit traditional temples, peaceful gardens, shrines and Nara's famous deer park."
    }
  ],
  summary: [
    {
      days: "Day 1",
      country: "Japan",
      places: "Tokyo city sightseeing",
      stay: "Tokyo"
    },
    {
      days: "Day 2",
      country: "Japan",
      places: "Mount Fuji and Lake Kawaguchi",
      stay: "Confirm with supplier"
    },
    {
      days: "Day 3",
      country: "Japan",
      places: "Hakone and surrounding sightseeing",
      stay: "Confirm with supplier"
    },
    {
      days: "Day 4",
      country: "Japan",
      places: "Nagano and Snow Monkey Park",
      stay: "Nagano"
    },
    {
      days: "Day 5",
      country: "Japan",
      places: "Nikko sightseeing",
      stay: "Nikko"
    },
    {
      days: "Day 6",
      country: "Japan",
      places: "Travel to Osaka",
      stay: "Osaka"
    },
    {
      days: "Day 7",
      country: "Japan",
      places: "Osaka city sightseeing",
      stay: "Osaka"
    },
    {
      days: "Day 8",
      country: "Japan",
      places: "Kyoto temples, shrines and traditional districts",
      stay: "Kyoto"
    },
    {
      days: "Day 9",
      country: "Japan",
      places: "Nara Park and historic temples",
      stay: "Nara or as confirmed"
    },
    {
      days: "Day 10",
      country: "Japan",
      places: "Hiroshima Peace Memorial and Hiroshima Castle",
      stay: "Confirm departure arrangements"
    }
  ],
  routeStops: [
    {
      label: "Tokyo",
      country: "Japan",
      dayRange: "Day 1",
      coords: [35.6762, 139.6503]
    },
    {
      label: "Mount Fuji",
      country: "Japan",
      dayRange: "Day 2",
      coords: [35.3606, 138.7274]
    },
    {
      label: "Hakone",
      country: "Japan",
      dayRange: "Day 3",
      coords: [35.2324, 139.1069]
    },
    {
      label: "Nagano",
      country: "Japan",
      dayRange: "Day 4",
      coords: [36.6486, 138.1948]
    },
    {
      label: "Nikko",
      country: "Japan",
      dayRange: "Day 5",
      coords: [36.7199, 139.6982]
    },
    {
      label: "Osaka",
      country: "Japan",
      dayRange: "Days 6–7",
      coords: [34.6937, 135.5023]
    },
    {
      label: "Kyoto",
      country: "Japan",
      dayRange: "Day 8",
      coords: [35.0116, 135.7681]
    },
    {
      label: "Nara",
      country: "Japan",
      dayRange: "Day 9",
      coords: [34.6851, 135.8048]
    },
    {
      label: "Hiroshima",
      country: "Japan",
      dayRange: "Day 10",
      coords: [34.3853, 132.4553]
    }
  ],
  routeTitle: "A Journey Through Japan",
  routeDescription: "Discover Tokyo, Mount Fuji, Hakone, Nagano and Nikko before continuing to Osaka, Kyoto, Nara and Hiroshima.",
  routeNote: "Route-stop coordinates are approximate city or landmark reference points for map display. Confirm the exact travel sequence and transport connections with the supplier.",
  chapters: [
    {
      id: "japan-private-tour-tokyo-kyoto-osaka",
      country: "Japan",
      dayRange: "Days 1–10",
      image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
      imageAlt: "Japanese city and mountain scenery",
      intro: "Experience Japan through its modern cities, sacred shrines, mountain landscapes, traditional neighbourhoods and historic cultural landmarks.",
      days: [
        {
          day: 1,
          title: "Tokyo City Exploration",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Begin your Tokyo experience at Tsukiji Outer Market, a lively destination known for seafood vendors, traditional food shops and Japanese culinary specialities.",
            "Continue to Senso-ji Temple in Asakusa, one of Tokyo's most historic Buddhist temples. Explore its traditional entrance gate and the bustling Nakamise-dori shopping street.",
            "Visit Tokyo Skytree for impressive city views and discover Meiji Jingu Shrine, surrounded by peaceful woodland in the heart of the city.",
            "Walk along Takeshita Street in Harajuku, known for its colourful fashion boutiques and youth culture.",
            "Experience the famous Shibuya Crossing before exploring Akihabara, a popular district for electronics, anime, manga and Japanese pop culture."
          ],
          accommodation: "Tokyo accommodation; confirm hotel arrangements with supplier.",
          meals: "Meals as per confirmed booking.",
          travel: "Private sightseeing transport and local transfers as confirmed."
        },
        {
          day: 2,
          title: "Mount Fuji and Lake Kawaguchi",
          image: "https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg",
          paragraphs: [
            "Travel towards the Mount Fuji region and discover Lake Kawaguchi, one of the scenic Fuji Five Lakes, offering beautiful mountain views on clear days.",
            "Visit Oishi Park, a lakeside destination known for its seasonal flower displays and picturesque views of Mount Fuji.",
            "Continue to Chureito Pagoda at Arakurayama Sengen Park, a famous viewpoint combining traditional Japanese architecture with the mountain landscape.",
            "Explore Oshino Hakkai, a traditional village known for its clear spring-fed ponds and views of Mount Fuji.",
            "Visit Kitaguchi Hongu Fuji Sengen Shrine, an important historic shrine associated with Mount Fuji worship.",
            "Finish at Arakurayama Sengen Park and enjoy the surrounding scenery before continuing according to the confirmed travel arrangements."
          ],
          accommodation: "Accommodation to be confirmed with supplier.",
          meals: "Meals as per confirmed booking.",
          travel: "Private transport and local sightseeing transfers as confirmed."
        },
        {
          day: 3,
          title: "Hakone Exploration",
          image: "https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg",
          paragraphs: [
            "Explore Hakone and its surrounding natural attractions, enjoying the region's mountain scenery and traditional cultural atmosphere.",
            "The source itinerary also describes Jigokudani Snow Monkey Park and Zenko-ji Temple in Nagano. These are geographically separate from Hakone, so their placement and travel arrangements should be reconfirmed with the supplier before publishing the final schedule.",
            "Enjoy the scenic landscapes and local attractions included in the confirmed Hakone programme."
          ],
          accommodation: "Accommodation to be confirmed with supplier.",
          meals: "Meals as per confirmed booking.",
          travel: "Private transport and sightseeing transfers as confirmed."
        },
        {
          day: 4,
          title: "Nagano and Snow Monkey Park",
          image: "https://images.pexels.com/photos/3408354/pexels-photo-3408354.jpeg",
          paragraphs: [
            "Discover Nagano, a region known for its mountain scenery, historic temples and traditional Japanese atmosphere.",
            "Visit Jigokudani Snow Monkey Park, where Japanese macaques can be observed in their natural mountain environment. During colder months, visitors may see the monkeys enjoying the warm water pools.",
            "Continue to Zenko-ji Temple, one of Nagano's most important Buddhist sites, with a long history and impressive traditional architecture.",
            "Explore the surrounding temple area and enjoy the local atmosphere before returning to your accommodation."
          ],
          accommodation: "Nagano accommodation; confirm hotel arrangements with supplier.",
          meals: "Meals as per confirmed booking.",
          travel: "Private transport and local sightseeing transfers as confirmed."
        },
        {
          day: 5,
          title: "Nikko Cultural and Heritage Tour",
          image: "https://images.pexels.com/photos/402028/pexels-photo-402028.jpeg",
          paragraphs: [
            "Explore Nikko, a destination known for its historic shrines, Buddhist temples and beautiful natural surroundings.",
            "Discover the traditional architecture and cultural heritage of the area, with time to explore the famous shrine and temple complex.",
            "Enjoy the surrounding forest landscapes and historic atmosphere before continuing with the planned journey."
          ],
          accommodation: "Nikko accommodation; confirm hotel arrangements with supplier.",
          meals: "Meals as per confirmed booking.",
          travel: "Private transport and sightseeing transfers as confirmed."
        },
        {
          day: 6,
          title: "Travel to Osaka",
          image: "https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg",
          paragraphs: [
            "Continue your journey towards Osaka, one of Japan's most vibrant cities, known for its food culture, shopping districts and historic landmarks.",
            "After reaching the city, settle into your accommodation and enjoy some time at leisure.",
            "Depending on arrival time, take a relaxed walk around the neighbourhood or explore nearby city attractions."
          ],
          accommodation: "Osaka accommodation; confirm hotel arrangements with supplier.",
          meals: "Meals as per confirmed booking.",
          travel: "Intercity transport to Osaka; exact mode and departure details to be confirmed."
        },
        {
          day: 7,
          title: "Osaka City Sightseeing",
          image: "https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg",
          paragraphs: [
            "Begin at Shinsekai Inari Shrine, a small traditional shrine located in Osaka's lively Shinsekai district.",
            "Continue to Osaka Castle, an important historic landmark associated with the unification of Japan. Explore its grounds and learn about its history.",
            "Visit Shitennoji Temple, one of Japan's oldest Buddhist temple complexes, known for its traditional architecture and peaceful surroundings.",
            "Spend time along Shinsaibashi-suji Shopping Street, a lively covered shopping arcade filled with fashion stores, cafes and restaurants.",
            "For relaxation, visit Solaniwa Onsen Osaka Bay Tower, a hot spring complex inspired by traditional Japanese bathing culture.",
            "You may also explore the Cup Noodles Museum Osaka Ikeda, dedicated to the history and creativity of instant noodles."
          ],
          accommodation: "Osaka accommodation; confirm hotel arrangements with supplier.",
          meals: "Meals as per confirmed booking.",
          travel: "Private sightseeing transport and local transfers as confirmed."
        },
        {
          day: 8,
          title: "Kyoto Cultural Exploration",
          image: "https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg",
          paragraphs: [
            "Discover Kyoto, Japan's historic cultural capital, beginning with Fushimi Inari-taisha Shrine and its famous pathways of red torii gates.",
            "Continue to Arashiyama, a beautiful district known for its bamboo grove, traditional temples and scenic river surroundings.",
            "Visit Kinkaku-ji, the Golden Pavilion, admired for its gold-covered exterior reflected in the surrounding pond.",
            "Explore Kiyomizu-dera Temple, famous for its wooden stage and sweeping views across Kyoto.",
            "Walk through Gion, a historic district known for traditional wooden townhouses, tea houses and cultural heritage.",
            "Complete the day at Kyoto Imperial Palace, where you can discover the history and architecture of Japan's former imperial residence."
          ],
          accommodation: "Kyoto accommodation; confirm hotel arrangements with supplier.",
          meals: "Meals as per confirmed booking.",
          travel: "Private sightseeing transport and local transfers as confirmed."
        },
        {
          day: 9,
          title: "Nara and Its Historic Landmarks",
          image: "https://images.pexels.com/photos/208701/pexels-photo-208701.jpeg",
          paragraphs: [
            "Explore Nara Park, a beautiful green space famous for its freely roaming deer and important cultural landmarks.",
            "Visit Todai-ji Temple, home to the impressive Great Buddha statue and one of Japan's most significant Buddhist temple complexes.",
            "Discover Kasuga Taisha Museum and learn about the religious and cultural traditions associated with the historic shrine.",
            "Continue to Kofuku-ji Temple, recognised for its traditional architecture and historic pagoda.",
            "Walk through Naramachi, a traditional neighbourhood with historic merchant houses, small shops and cultural attractions.",
            "Finish at Isuien Garden, a peaceful Japanese garden known for its carefully arranged landscapes and tranquil ponds."
          ],
          accommodation: "Nara accommodation or onward overnight stay; confirm with supplier.",
          meals: "Meals as per confirmed booking.",
          travel: "Private transport and local sightseeing transfers as confirmed."
        },
        {
          day: 10,
          title: "Hiroshima Historical Exploration",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Discover Hiroshima Peace Memorial Park, a solemn public space dedicated to remembering the victims of the atomic bombing and promoting peace.",
            "Visit the Hiroshima National Peace Memorial Hall for the Atomic Bomb Victims and learn about the city's history and the importance of remembrance.",
            "Continue to Hiroshima Castle, also known as Carp Castle, which offers insight into the region's samurai heritage and feudal history.",
            "Complete your Hiroshima sightseeing programme and follow the confirmed onward departure arrangements."
          ],
          accommodation: "Departure or onward accommodation arrangements to be confirmed.",
          meals: "Meals as per confirmed booking.",
          travel: "Local sightseeing transport and onward transfer as confirmed."
        }
      ]
    }
  ],
  included: [
    "Private transportation, pick-up and drop-off as listed in the source.",
    "English-speaking driver and air-conditioned vehicle as listed."
  ],
  includedNote: "The source mentions private transportation, an English-speaking driver and an air-conditioned vehicle. Confirm the exact transport coverage, guide services, accommodation and admission arrangements before publishing.",
  excluded: [
    "Accommodation where not specifically included in the supplier arrangement.",
    "Admission tickets unless separately confirmed.",
    "Meals and personal expenses.",
    "International airfare and travel insurance.",
    "Visa charges and other personal travel costs."
  ],
  travelInfo: [
    {
      country: "Japan",
      blocks: [
        {
          icon: "wallet",
          title: "Currency",
          body: "The local currency is Japanese Yen (JPY). Carry a suitable payment method and some local currency for personal expenses."
        },
        {
          icon: "shield",
          title: "Travel Essentials",
          body: "Carry your passport, booking confirmations and travel documents. Pack comfortable walking shoes and clothing suited to the region's weather and planned activities."
        },
        {
          icon: "stamp",
          title: "Visa",
          body: "Visa and entry requirements depend on your nationality and transit route. Check current official requirements before booking."
        },
        {
          icon: "calendar",
          title: "Best Time to Visit",
          body: "March to May and October to November are popular seasons for comfortable sightseeing. Weather conditions vary across Japan's regions."
        },
        {
          icon: "heart",
          title: "Local Experiences",
          body: "Experience Japan's traditional temples, mountain landscapes, historic neighbourhoods, local markets and distinctive food culture."
        }
      ]
    }
  ],
  travelInfoNote: "Seasonal guidance and general travel information are provided for planning purposes. Check current local conditions and official travel advice before departure.",
  relatedPackageIds: [
    "classic-private-japan-tokyo-to-hiroshima",
    "vietnam-ha-long-bay-cruise-expedition",
    "hanoi-lan-ha-bay-3n4d"
  ]
},
{
  slug: "japan-private-tour-tokyo-kyoto-osaka",
  title: "10-Day Japan Private Tour: Unveiling Maximum Attractions",
  titleAccent: "Unveiling Maximum Attractions",
  headingBefore: "Discover",
  headingAccent: "Japan",
  eyebrow: "JAPAN · CULTURE · NATURE · DISCOVERY",
  durationDays: 10,
  nights: 9,
  countries: 1,
  price: 600000,
  priceNote: "Price on request",
  bestTime: "March to May and October to November are popular seasons for comfortable sightseeing.",
  heroImage: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
  heroAlt: "Japanese city and mountain scenery",
  overview: [
    "Explore Japan's most recognisable cities and landscapes on a 10-day private tour covering Tokyo, Mount Fuji, Hakone, Nagano and Nikko.",
    "Continue to Osaka for its castle, temples and lively shopping districts, then discover Kyoto's shrines, gardens and traditional streets.",
    "Visit Nara's temples and deer park and finish with Hiroshima's Peace Memorial Park and historic landmarks."
  ],
  highlights: [
    {
      icon: "cities",
      value: "Tokyo and Tsukiji",
      label: "Experience",
      note: "Discover Tokyo's famous markets, historic temples, modern landmarks and vibrant shopping districts."
    },
    {
      icon: "mountain",
      value: "Mount Fuji viewpoints",
      label: "Nature",
      note: "Enjoy beautiful views of Mount Fuji from Lake Kawaguchi, Oishi Park and Chureito Pagoda."
    },
    {
      icon: "mountain",
      value: "Nagano Snow Monkey Park",
      label: "Wildlife",
      note: "Explore Nagano's mountain scenery and the famous snow monkey habitat."
    },
    {
      icon: "heritage",
      value: "Nikko",
      label: "Heritage",
      note: "Discover historic shrines, temples and traditional Japanese architecture."
    },
    {
      icon: "heritage",
      value: "Osaka Castle",
      label: "Culture",
      note: "Explore Osaka's historic castle, temples, shopping streets and city attractions."
    },
    {
      icon: "cities",
      value: "Kyoto and Nara",
      label: "Discovery",
      note: "Visit traditional temples, peaceful gardens, shrines and Nara's famous deer park."
    }
  ],
  summary: [
    {
      days: "Day 1",
      country: "Japan",
      places: "Tokyo city sightseeing",
      stay: "Tokyo"
    },
    {
      days: "Day 2",
      country: "Japan",
      places: "Mount Fuji and Lake Kawaguchi",
      stay: "Confirm with supplier"
    },
    {
      days: "Day 3",
      country: "Japan",
      places: "Hakone and surrounding sightseeing",
      stay: "Confirm with supplier"
    },
    {
      days: "Day 4",
      country: "Japan",
      places: "Nagano and Snow Monkey Park",
      stay: "Nagano"
    },
    {
      days: "Day 5",
      country: "Japan",
      places: "Nikko sightseeing",
      stay: "Nikko"
    },
    {
      days: "Day 6",
      country: "Japan",
      places: "Travel to Osaka",
      stay: "Osaka"
    },
    {
      days: "Day 7",
      country: "Japan",
      places: "Osaka city sightseeing",
      stay: "Osaka"
    },
    {
      days: "Day 8",
      country: "Japan",
      places: "Kyoto temples, shrines and traditional districts",
      stay: "Kyoto"
    },
    {
      days: "Day 9",
      country: "Japan",
      places: "Nara Park and historic temples",
      stay: "Nara or as confirmed"
    },
    {
      days: "Day 10",
      country: "Japan",
      places: "Hiroshima Peace Memorial and Hiroshima Castle",
      stay: "Confirm departure arrangements"
    }
  ],
  routeStops: [
    {
      label: "Tokyo",
      country: "Japan",
      dayRange: "Day 1",
      coords: [35.6762, 139.6503]
    },
    {
      label: "Mount Fuji",
      country: "Japan",
      dayRange: "Day 2",
      coords: [35.3606, 138.7274]
    },
    {
      label: "Hakone",
      country: "Japan",
      dayRange: "Day 3",
      coords: [35.2324, 139.1069]
    },
    {
      label: "Nagano",
      country: "Japan",
      dayRange: "Day 4",
      coords: [36.6486, 138.1948]
    },
    {
      label: "Nikko",
      country: "Japan",
      dayRange: "Day 5",
      coords: [36.7199, 139.6982]
    },
    {
      label: "Osaka",
      country: "Japan",
      dayRange: "Days 6–7",
      coords: [34.6937, 135.5023]
    },
    {
      label: "Kyoto",
      country: "Japan",
      dayRange: "Day 8",
      coords: [35.0116, 135.7681]
    },
    {
      label: "Nara",
      country: "Japan",
      dayRange: "Day 9",
      coords: [34.6851, 135.8048]
    },
    {
      label: "Hiroshima",
      country: "Japan",
      dayRange: "Day 10",
      coords: [34.3853, 132.4553]
    }
  ],
  routeTitle: "A Journey Through Japan",
  routeDescription: "Discover Tokyo, Mount Fuji, Hakone, Nagano and Nikko before continuing to Osaka, Kyoto, Nara and Hiroshima.",
  routeNote: "Route-stop coordinates are approximate city or landmark reference points for map display. Confirm the exact travel sequence and transport connections with the supplier.",
  chapters: [
    {
      id: "japan-private-tour-tokyo-kyoto-osaka",
      country: "Japan",
      dayRange: "Days 1–10",
      image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
      imageAlt: "Japanese city and mountain scenery",
      intro: "Experience Japan through its modern cities, sacred shrines, mountain landscapes, traditional neighbourhoods and historic cultural landmarks.",
      days: [
        {
          day: 1,
          title: "Tokyo City Exploration",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Begin your Tokyo experience at Tsukiji Outer Market, a lively destination known for seafood vendors, traditional food shops and Japanese culinary specialities.",
            "Continue to Senso-ji Temple in Asakusa, one of Tokyo's most historic Buddhist temples. Explore its traditional entrance gate and the bustling Nakamise-dori shopping street.",
            "Visit Tokyo Skytree for impressive city views and discover Meiji Jingu Shrine, surrounded by peaceful woodland in the heart of the city.",
            "Walk along Takeshita Street in Harajuku, known for its colourful fashion boutiques and youth culture.",
            "Experience the famous Shibuya Crossing before exploring Akihabara, a popular district for electronics, anime, manga and Japanese pop culture."
          ],
          accommodation: "Tokyo accommodation; confirm hotel arrangements with supplier.",
          meals: "Meals as per confirmed booking.",
          travel: "Private sightseeing transport and local transfers as confirmed."
        },
        {
          day: 2,
          title: "Mount Fuji and Lake Kawaguchi",
          image: "https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg",
          paragraphs: [
            "Travel towards the Mount Fuji region and discover Lake Kawaguchi, one of the scenic Fuji Five Lakes, offering beautiful mountain views on clear days.",
            "Visit Oishi Park, a lakeside destination known for its seasonal flower displays and picturesque views of Mount Fuji.",
            "Continue to Chureito Pagoda at Arakurayama Sengen Park, a famous viewpoint combining traditional Japanese architecture with the mountain landscape.",
            "Explore Oshino Hakkai, a traditional village known for its clear spring-fed ponds and views of Mount Fuji.",
            "Visit Kitaguchi Hongu Fuji Sengen Shrine, an important historic shrine associated with Mount Fuji worship.",
            "Finish at Arakurayama Sengen Park and enjoy the surrounding scenery before continuing according to the confirmed travel arrangements."
          ],
          accommodation: "Accommodation to be confirmed with supplier.",
          meals: "Meals as per confirmed booking.",
          travel: "Private transport and local sightseeing transfers as confirmed."
        },
        {
          day: 3,
          title: "Hakone Exploration",
          image: "https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg",
          paragraphs: [
            "Explore Hakone and its surrounding natural attractions, enjoying the region's mountain scenery and traditional cultural atmosphere.",
            "The source itinerary also describes Jigokudani Snow Monkey Park and Zenko-ji Temple in Nagano. These are geographically separate from Hakone, so their placement and travel arrangements should be reconfirmed with the supplier before publishing the final schedule.",
            "Enjoy the scenic landscapes and local attractions included in the confirmed Hakone programme."
          ],
          accommodation: "Accommodation to be confirmed with supplier.",
          meals: "Meals as per confirmed booking.",
          travel: "Private transport and sightseeing transfers as confirmed."
        },
        {
          day: 4,
          title: "Nagano and Snow Monkey Park",
          image: "https://images.pexels.com/photos/3408354/pexels-photo-3408354.jpeg",
          paragraphs: [
            "Discover Nagano, a region known for its mountain scenery, historic temples and traditional Japanese atmosphere.",
            "Visit Jigokudani Snow Monkey Park, where Japanese macaques can be observed in their natural mountain environment. During colder months, visitors may see the monkeys enjoying the warm water pools.",
            "Continue to Zenko-ji Temple, one of Nagano's most important Buddhist sites, with a long history and impressive traditional architecture.",
            "Explore the surrounding temple area and enjoy the local atmosphere before returning to your accommodation."
          ],
          accommodation: "Nagano accommodation; confirm hotel arrangements with supplier.",
          meals: "Meals as per confirmed booking.",
          travel: "Private transport and local sightseeing transfers as confirmed."
        },
        {
          day: 5,
          title: "Nikko Cultural and Heritage Tour",
          image: "https://images.pexels.com/photos/402028/pexels-photo-402028.jpeg",
          paragraphs: [
            "Explore Nikko, a destination known for its historic shrines, Buddhist temples and beautiful natural surroundings.",
            "Discover the traditional architecture and cultural heritage of the area, with time to explore the famous shrine and temple complex.",
            "Enjoy the surrounding forest landscapes and historic atmosphere before continuing with the planned journey."
          ],
          accommodation: "Nikko accommodation; confirm hotel arrangements with supplier.",
          meals: "Meals as per confirmed booking.",
          travel: "Private transport and sightseeing transfers as confirmed."
        },
        {
          day: 6,
          title: "Travel to Osaka",
          image: "https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg",
          paragraphs: [
            "Continue your journey towards Osaka, one of Japan's most vibrant cities, known for its food culture, shopping districts and historic landmarks.",
            "After reaching the city, settle into your accommodation and enjoy some time at leisure.",
            "Depending on arrival time, take a relaxed walk around the neighbourhood or explore nearby city attractions."
          ],
          accommodation: "Osaka accommodation; confirm hotel arrangements with supplier.",
          meals: "Meals as per confirmed booking.",
          travel: "Intercity transport to Osaka; exact mode and departure details to be confirmed."
        },
        {
          day: 7,
          title: "Osaka City Sightseeing",
          image: "https://images.pexels.com/photos/2506923/pexels-photo-2506923.jpeg",
          paragraphs: [
            "Begin at Shinsekai Inari Shrine, a small traditional shrine located in Osaka's lively Shinsekai district.",
            "Continue to Osaka Castle, an important historic landmark associated with the unification of Japan. Explore its grounds and learn about its history.",
            "Visit Shitennoji Temple, one of Japan's oldest Buddhist temple complexes, known for its traditional architecture and peaceful surroundings.",
            "Spend time along Shinsaibashi-suji Shopping Street, a lively covered shopping arcade filled with fashion stores, cafes and restaurants.",
            "For relaxation, visit Solaniwa Onsen Osaka Bay Tower, a hot spring complex inspired by traditional Japanese bathing culture.",
            "You may also explore the Cup Noodles Museum Osaka Ikeda, dedicated to the history and creativity of instant noodles."
          ],
          accommodation: "Osaka accommodation; confirm hotel arrangements with supplier.",
          meals: "Meals as per confirmed booking.",
          travel: "Private sightseeing transport and local transfers as confirmed."
        },
        {
          day: 8,
          title: "Kyoto Cultural Exploration",
          image: "https://images.pexels.com/photos/1440476/pexels-photo-1440476.jpeg",
          paragraphs: [
            "Discover Kyoto, Japan's historic cultural capital, beginning with Fushimi Inari-taisha Shrine and its famous pathways of red torii gates.",
            "Continue to Arashiyama, a beautiful district known for its bamboo grove, traditional temples and scenic river surroundings.",
            "Visit Kinkaku-ji, the Golden Pavilion, admired for its gold-covered exterior reflected in the surrounding pond.",
            "Explore Kiyomizu-dera Temple, famous for its wooden stage and sweeping views across Kyoto.",
            "Walk through Gion, a historic district known for traditional wooden townhouses, tea houses and cultural heritage.",
            "Complete the day at Kyoto Imperial Palace, where you can discover the history and architecture of Japan's former imperial residence."
          ],
          accommodation: "Kyoto accommodation; confirm hotel arrangements with supplier.",
          meals: "Meals as per confirmed booking.",
          travel: "Private sightseeing transport and local transfers as confirmed."
        },
        {
          day: 9,
          title: "Nara and Its Historic Landmarks",
          image: "https://images.pexels.com/photos/208701/pexels-photo-208701.jpeg",
          paragraphs: [
            "Explore Nara Park, a beautiful green space famous for its freely roaming deer and important cultural landmarks.",
            "Visit Todai-ji Temple, home to the impressive Great Buddha statue and one of Japan's most significant Buddhist temple complexes.",
            "Discover Kasuga Taisha Museum and learn about the religious and cultural traditions associated with the historic shrine.",
            "Continue to Kofuku-ji Temple, recognised for its traditional architecture and historic pagoda.",
            "Walk through Naramachi, a traditional neighbourhood with historic merchant houses, small shops and cultural attractions.",
            "Finish at Isuien Garden, a peaceful Japanese garden known for its carefully arranged landscapes and tranquil ponds."
          ],
          accommodation: "Nara accommodation or onward overnight stay; confirm with supplier.",
          meals: "Meals as per confirmed booking.",
          travel: "Private transport and local sightseeing transfers as confirmed."
        },
        {
          day: 10,
          title: "Hiroshima Historical Exploration",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Discover Hiroshima Peace Memorial Park, a solemn public space dedicated to remembering the victims of the atomic bombing and promoting peace.",
            "Visit the Hiroshima National Peace Memorial Hall for the Atomic Bomb Victims and learn about the city's history and the importance of remembrance.",
            "Continue to Hiroshima Castle, also known as Carp Castle, which offers insight into the region's samurai heritage and feudal history.",
            "Complete your Hiroshima sightseeing programme and follow the confirmed onward departure arrangements."
          ],
          accommodation: "Departure or onward accommodation arrangements to be confirmed.",
          meals: "Meals as per confirmed booking.",
          travel: "Local sightseeing transport and onward transfer as confirmed."
        }
      ]
    }
  ],
  included: [
    "Private transportation, pick-up and drop-off as listed in the source.",
    "English-speaking driver and air-conditioned vehicle as listed."
  ],
  includedNote: "The source mentions private transportation, an English-speaking driver and an air-conditioned vehicle. Confirm the exact transport coverage, guide services, accommodation and admission arrangements before publishing.",
  excluded: [
    "Accommodation where not specifically included in the supplier arrangement.",
    "Admission tickets unless separately confirmed.",
    "Meals and personal expenses.",
    "International airfare and travel insurance.",
    "Visa charges and other personal travel costs."
  ],
  travelInfo: [
    {
      country: "Japan",
      blocks: [
        {
          icon: "wallet",
          title: "Currency",
          body: "The local currency is Japanese Yen (JPY). Carry a suitable payment method and some local currency for personal expenses."
        },
        {
          icon: "shield",
          title: "Travel Essentials",
          body: "Carry your passport, booking confirmations and travel documents. Pack comfortable walking shoes and clothing suited to the region's weather and planned activities."
        },
        {
          icon: "stamp",
          title: "Visa",
          body: "Visa and entry requirements depend on your nationality and transit route. Check current official requirements before booking."
        },
        {
          icon: "calendar",
          title: "Best Time to Visit",
          body: "March to May and October to November are popular seasons for comfortable sightseeing. Weather conditions vary across Japan's regions."
        },
        {
          icon: "heart",
          title: "Local Experiences",
          body: "Experience Japan's traditional temples, mountain landscapes, historic neighbourhoods, local markets and distinctive food culture."
        }
      ]
    }
  ],
  travelInfoNote: "Seasonal guidance and general travel information are provided for planning purposes. Check current local conditions and official travel advice before departure.",
  relatedPackageIds: [
    "classic-private-japan-tokyo-to-hiroshima",
    "vietnam-ha-long-bay-cruise-expedition",
    "hanoi-lan-ha-bay-3n4d"
  ]
},
{
  slug: "vietnam-ha-long-bay-cruise-expedition",
  title: "Vietnam: Ha Long Bay Cruise Expedition – 3N4D",
  titleAccent: "Ha Long Bay Cruise Expedition – 3N4D",
  headingBefore: "Discover",
  headingAccent: "Vietnam",
  eyebrow: "VIETNAM · CULTURE · NATURE · DISCOVERY",
  durationDays: 4,
  nights: 3,
  countries: 1,
  price: 0,
  priceNote: "Price on request",
  bestTime: "October to April is often a pleasant period for northern Vietnam, though bay weather and cruise operations vary.",
  heroImage: "https://images.pexels.com/photos/358229/pexels-photo-358229.jpeg",
  heroAlt: "Ha Long Bay limestone islands and water",
  overview: [
    "Sail through Ha Long Bay and Lan Ha Bay on a four-day expedition cruise designed around local life, nature and adventure.",
    "Enjoy kayaking, swimming, hidden coves, village visits, onboard dining, cooking demonstrations and Vovinam sessions.",
    "Explore Cat Ba Island, its local market and caves before returning to Tuan Chau Marina."
  ],
  highlights: [
    {
      icon: "heritage",
      value: "Ha Long Bay",
      label: "Experience",
      note: "Discover the dramatic limestone islands and emerald waters of this celebrated bay."
    },
    {
      icon: "mountain",
      value: "Lan Ha Bay",
      label: "Nature",
      note: "Explore quieter coves, beaches and beautiful karst landscapes."
    },
    {
      icon: "cities",
      value: "Viet Hai Village",
      label: "Local Life",
      note: "Discover a traditional village surrounded by the landscapes of Cat Ba."
    },
    {
      icon: "heritage",
      value: "Cat Ba Island",
      label: "Discovery",
      note: "Explore the island's caves, local market and coastal scenery."
    },
    {
      icon: "mountain",
      value: "Caves and beaches",
      label: "Adventure",
      note: "Experience the Dark and Bright Cave area and scenic bay beaches."
    },
    {
      icon: "days",
      value: "3 nights",
      label: "Cruise",
      note: "Enjoy an extended cruise with onboard dining and activities."
    }
  ],
  summary: [
    {
      days: "Day 1",
      country: "Vietnam",
      places: "Hanoi – Ha Long Bay – Lan Ha Bay in Cat Ba Archipelago",
      stay: "Heritage Cruises Binh Chuan"
    },
    {
      days: "Day 2",
      country: "Vietnam",
      places: "Lan Ha Bay Hideaway and Viet Hai Village",
      stay: "Heritage Cruises Binh Chuan"
    },
    {
      days: "Day 3",
      country: "Vietnam",
      places: "Cat Ba Island expedition and Lan Ha Bay",
      stay: "Heritage Cruises Binh Chuan"
    },
    {
      days: "Day 4",
      country: "Vietnam",
      places: "Ha Long Bay – Tuan Chau Marina – Hanoi",
      stay: "Departure"
    }
  ],
  routeStops: [
    {
      label: "Hanoi",
      country: "Vietnam",
      dayRange: "Days 1 and 4",
      coords: [21.0278, 105.8342]
    },
    {
      label: "Tuan Chau Marina",
      country: "Vietnam",
      dayRange: "Days 1 and 4",
      coords: [20.925, 106.99]
    },
    {
      label: "Ha Long Bay",
      country: "Vietnam",
      dayRange: "Days 1–4",
      coords: [20.9101, 107.1839]
    },
    {
      label: "Lan Ha Bay",
      country: "Vietnam",
      dayRange: "Days 1–4",
      coords: [20.7833, 107.05]
    },
    {
      label: "Cat Ba Island",
      country: "Vietnam",
      dayRange: "Days 2–3",
      coords: [20.7278, 107.0482]
    },
    {
      label: "Viet Hai Village",
      country: "Vietnam",
      dayRange: "Day 2",
      coords: [20.79, 107.05]
    }
  ],
  routeTitle: "A Journey Through Vietnam",
  routeDescription: "Travel from Hanoi to Tuan Chau Marina and explore the beautiful waters of Ha Long Bay and Lan Ha Bay, including Cat Ba Island and Viet Hai Village.",
  routeNote: "Route-stop coordinates are approximate reference points for map display.",
  chapters: [
    {
      id: "vietnam-ha-long-bay-cruise-expedition",
      country: "Vietnam",
      dayRange: "Days 1–4",
      image: "https://images.pexels.com/photos/358229/pexels-photo-358229.jpeg",
      imageAlt: "Ha Long Bay limestone islands and water",
      intro: "Sail through Ha Long Bay and Lan Ha Bay on a four-day expedition cruise combining beautiful scenery, local culture and onboard experiences.",
      days: [
        {
          day: 1,
          title: "Hanoi – Ha Long Bay – Lan Ha Bay",
          image: "https://images.pexels.com/photos/358229/pexels-photo-358229.jpeg",
          paragraphs: [
            "Begin the journey with an optional morning hotel pick-up in Hanoi and travel along the highway towards Tuan Chau International Marina.",
            "Arrive at the Heritage Cruises Binh Chuan Lounge for refreshments before boarding the cruise vessel.",
            "At approximately 12:30, board Heritage Cruises Binh Chuan, enjoy a welcome drink and receive a cruise briefing and safety instructions before checking into your suite.",
            "Enjoy lunch at L'Indochine Restaurant as the vessel sails through the magnificent limestone scenery of Lan Ha Bay and the Cat Ba Archipelago.",
            "In the afternoon, approach Ba Trai Dao beaches, subject to weather conditions, or Tra Bau during the May to September period. Enjoy kayaking or swimming in the clear waters.",
            "Return to the vessel for afternoon tea and a Vietnamese cooking demonstration led by the chef.",
            "Enjoy sunset views during happy hour before dinner at Le Tonkin Restaurant.",
            "Spend the evening relaxing on the sundeck, enjoying the onboard bar, watching a movie or trying squid fishing."
          ],
          accommodation: "Heritage Cruises Binh Chuan – overnight onboard in a cruise suite.",
          meals: "Lunch and dinner onboard.",
          travel: "Optional Hanoi pick-up, road transfer to Tuan Chau Marina and cruise sailing through Lan Ha Bay."
        },
        {
          day: 2,
          title: "Lan Ha Bay Hideaway and Viet Hai Village",
          image: "https://images.pexels.com/photos/358229/pexels-photo-358229.jpeg",
          paragraphs: [
            "Begin the morning with an optional Vovinam session on the sundeck, followed by coffee, tea and pastries.",
            "Enjoy breakfast at Le Tonkin Restaurant before transferring by speedboat or dayboat towards Viet Hai Village.",
            "Explore the village by bicycle or electric car, travelling through a rainforest tunnel and local countryside.",
            "Visit a traditional village house and discover the lifestyle of the local community within the national park surroundings.",
            "Enjoy lunch in Viet Hai Village or onboard the dayboat while taking in the scenery of Lan Ha Bay.",
            "Continue exploring the bay and, subject to weather and tide conditions, visit Ba Trai Dao beaches or another suitable area for swimming and kayaking.",
            "Return to Heritage Cruises Binh Chuan in the afternoon for leisure time, afternoon tea and sunset views.",
            "Join another Vietnamese cooking demonstration before enjoying dinner onboard.",
            "Spend the evening relaxing at the bar or trying squid fishing."
          ],
          accommodation: "Heritage Cruises Binh Chuan – overnight onboard in a cruise suite.",
          meals: "Breakfast, lunch and dinner.",
          travel: "Speedboat or dayboat transfers, bicycle or electric car village exploration and cruise transport."
        },
        {
          day: 3,
          title: "Expedition Day on Cat Ba Island",
          image: "https://images.pexels.com/photos/358229/pexels-photo-358229.jpeg",
          paragraphs: [
            "Start the morning with Vovinam on the sundeck, followed by coffee, tea and a light breakfast onboard.",
            "Travel by speedboat to Gia Luan Seaport and disembark to explore Cat Ba, the largest island in the Gulf of Tonkin.",
            "Meet the local driver and guide and travel through the island's lush rainforest and scenic karst landscapes.",
            "Visit either Trung Trang Cave or Quan Y Cave, close to Cat Ba National Park, depending on the confirmed programme.",
            "Continue to the island centre and explore the local market, where you can meet residents, sample local food and browse souvenirs.",
            "Enjoy lunch at a local restaurant before having optional time around Cat Co beaches.",
            "Return to Gia Luan Seaport and transfer back to Heritage Cruises Binh Chuan.",
            "Spend the late afternoon enjoying the swimming pool, afternoon tea, happy hour and another cooking demonstration.",
            "Finish the day with dinner at Le Tonkin Restaurant and a relaxing evening onboard."
          ],
          accommodation: "Heritage Cruises Binh Chuan – overnight onboard in a cruise suite.",
          meals: "Breakfast, lunch and dinner.",
          travel: "Speedboat transfers, island transport by vehicle and local sightseeing."
        },
        {
          day: 4,
          title: "Ha Long Bay – Tuan Chau – Hanoi",
          image: "https://images.pexels.com/photos/358229/pexels-photo-358229.jpeg",
          paragraphs: [
            "Begin the final morning with an optional Vovinam session on the sundeck, followed by a light breakfast onboard.",
            "Travel by traditional bamboo boat to explore the Dark and Bright Cave area, where you can admire the natural rock formations and surrounding scenery.",
            "Return to the cruise vessel and complete the checkout process.",
            "Enjoy brunch while the boat cruises back towards the mainland.",
            "Arrive at Tuan Chau Marina and disembark at approximately 11:00.",
            "Guests who have booked the limousine transfer can continue towards their hotel in Hanoi at approximately 14:00. Other onward transfers should be arranged separately."
          ],
          accommodation: "End of cruise; post-cruise accommodation is not included.",
          meals: "Breakfast and brunch.",
          travel: "Bamboo boat excursion, cruise return to Tuan Chau Marina and optional limousine transfer to Hanoi."
        }
      ]
    }
  ],
  included: [
    "Welcome drink onboard.",
    "Speedboat transfers as described in the cruise programme.",
    "Bicycle or electric car and van transportation on Cat Ba Island.",
    "Three set lunches, three dinners, three breakfasts and one deluxe brunch.",
    "Fresh seasonal fruit, snacks, nuts, bottled water, tea and coffee in rooms.",
    "English-speaking experience manager and cruise director onboard.",
    "All sightseeing tickets listed in the cruise programme.",
    "Cookery demonstrations and Vovinam sessions.",
    "Onboard facilities including swimming pool, gym, library, bars and lounges.",
    "Beach activities including swimming, kayaking, bamboo boating, caving and squid fishing, subject to conditions.",
    "Service charges and Wi-Fi."
  ],
  includedNote: "The inclusions follow the supplied cruise programme. Activities may change due to weather, tides or port authority regulations.",
  excluded: [
    "Transfer service to the harbour unless separately booked.",
    "Pre-cruise and post-cruise accommodation.",
    "Airfares.",
    "Personal expenses and tips.",
    "Massages and other spa services.",
    "Visa arrangements and charges.",
    "Phone calls and medical bills.",
    "Fuel surcharges, if applicable.",
    "Beverages and services not listed as included.",
    "Limousine transfer to Hanoi unless separately booked."
  ],
  travelInfo: [
    {
      country: "Vietnam",
      blocks: [
        {
          icon: "wallet",
          title: "Currency",
          body: "The local currency is Vietnamese Dong (VND). Carry a suitable payment method and some local currency for personal expenses."
        },
        {
          icon: "shield",
          title: "Travel Essentials",
          body: "Carry your passport, booking confirmations and travel documents. Pack comfortable clothing, sun protection and suitable footwear for island excursions."
        },
        {
          icon: "stamp",
          title: "Visa",
          body: "Visa and entry requirements depend on your nationality. Check current official requirements before travelling."
        },
        {
          icon: "calendar",
          title: "Best Time to Visit",
          body: "October to April is often a pleasant period for northern Vietnam, though weather and cruise operations can vary."
        },
        {
          icon: "heart",
          title: "Local Experiences",
          body: "Enjoy village visits, traditional Vietnamese cooking, kayaking, swimming, cave exploration and the natural scenery of the bay."
        }
      ]
    }
  ],
  travelInfoNote: "Cruise activities and routes are subject to weather, tides and local port authority regulations.",
  relatedPackageIds: [
    "hanoi-lan-ha-bay-3n4d",
    "classic-private-japan-tokyo-to-hiroshima",
    "japan-private-tour-tokyo-kyoto-osaka"
  ]
},
{
  slug: "hanoi-lan-ha-bay-3n4d",
  title: "Hanoi and Lan Ha Bay – 3N4D",
  titleAccent: "Hanoi and Lan Ha Bay",
  headingBefore: "Discover",
  headingAccent: "Vietnam",
  eyebrow: "VIETNAM · CULTURE · NATURE · DISCOVERY",
  durationDays: 4,
  nights: 3,
  countries: 1,
  price: 0,
  priceNote: "Price on request",
  bestTime: "October to April is often a pleasant period for northern Vietnam; cruise activities remain weather-dependent.",
  heroImage: "https://images.pexels.com/photos/358229/pexels-photo-358229.jpeg",
  heroAlt: "Ha Long Bay limestone islands and water",
  overview: [
    "Combine a Hanoi hotel stay with an unforgettable cruise through Ha Long Bay and Lan Ha Bay.",
    "Explore the limestone landscapes of the Cat Ba Archipelago, enjoy kayaking and swimming, and discover the local lifestyle in Viet Hai Village.",
    "Experience Vietnamese cuisine, onboard entertainment and scenic sailing before returning to Hanoi or Noi Bai Airport."
  ],
  highlights: [
    {
      icon: "cities",
      value: "Hanoi Old Quarter",
      label: "City experience",
      note: "Begin your journey with a hotel stay in the historic heart of Hanoi."
    },
    {
      icon: "heritage",
      value: "Lan Ha Bay cruise",
      label: "Cruise experience",
      note: "Sail through beautiful limestone formations and secluded waters."
    },
    {
      icon: "heritage",
      value: "Viet Hai Village",
      label: "Local culture",
      note: "Discover traditional village life within the Cat Ba landscape."
    },
    {
      icon: "mountain",
      value: "Cat Ba landscapes",
      label: "Nature",
      note: "Explore the spectacular scenery of the Cat Ba Archipelago."
    },
    {
      icon: "yurt",
      value: "Kayaking and bamboo boating",
      label: "Adventure",
      note: "Enjoy water-based activities around the bay and its caves."
    },
    {
      icon: "heritage",
      value: "Vietnamese cooking",
      label: "Local experience",
      note: "Join onboard cooking demonstrations and experience local flavours."
    }
  ],
  summary: [
    {
      days: "Day 1",
      country: "Vietnam",
      places: "NOI BAI AIRPORT – HANOI",
      stay: "Oriental Jade Hotel & Spa or the hotel specified in the booking."
    },
    {
      days: "Day 2",
      country: "Vietnam",
      places: "HANOI – TUAN CHAU – LAN HA BAY",
      stay: "Heritage Cruises Binh Chuan – onboard."
    },
    {
      days: "Day 3",
      country: "Vietnam",
      places: "VIET HAI VILLAGE – LAN HA BAY",
      stay: "Heritage Cruises Binh Chuan – onboard."
    },
    {
      days: "Day 4",
      country: "Vietnam",
      places: "LAN HA BAY – TUAN CHAU – HANOI",
      stay: "Tour concludes; onward accommodation is not included."
    }
  ],
  routeStops: [
    {
      label: "Hanoi",
      country: "Vietnam",
      dayRange: "Day 1",
      coords: [21.0278, 105.8342]
    },
    {
      label: "Tuan Chau Marina",
      country: "Vietnam",
      dayRange: "Days 2 and 4",
      coords: [20.925, 106.99]
    },
    {
      label: "Lan Ha Bay",
      country: "Vietnam",
      dayRange: "Days 2–4",
      coords: [20.7833, 107.05]
    },
    {
      label: "Viet Hai Village",
      country: "Vietnam",
      dayRange: "Day 3",
      coords: [20.79, 107.05]
    },
    {
      label: "Cat Ba Island",
      country: "Vietnam",
      dayRange: "Days 2–3",
      coords: [20.7278, 107.0482]
    }
  ],
  routeTitle: "A Journey Through Vietnam",
  routeDescription: "Travel from Hanoi to Tuan Chau Marina and sail through Lan Ha Bay, exploring Viet Hai Village and the beautiful landscapes of Cat Ba Island.",
  routeNote: "Coordinates are approximate reference points for map display. Cruise routes and activity locations may change according to weather, tides and port regulations.",
  chapters: [
    {
      id: "hanoi-lan-ha-bay-3n4d",
      country: "Vietnam",
      dayRange: "Days 1–4",
      image: "https://images.pexels.com/photos/358229/pexels-photo-358229.jpeg",
      imageAlt: "Limestone islands rising from the waters of Ha Long Bay",
      intro: "Experience the contrast between Hanoi's lively streets and the peaceful limestone landscapes of Lan Ha Bay on a short cultural and cruise journey.",
      days: [
        {
          day: 1,
          title: "ARRIVAL IN HANOI",
          image: "https://images.pexels.com/photos/358229/pexels-photo-358229.jpeg",
          paragraphs: [
            "Arrive at Noi Bai International Airport, where you will be welcomed and transferred to Oriental Jade Hotel & Spa by private car.",
            "Check in at approximately 14:00 and enjoy the remainder of the day at leisure.",
            "Discover the atmosphere of Hanoi's Old Quarter or relax at the hotel before beginning your cruise adventure."
          ],
          accommodation: "Oriental Jade Hotel & Spa, Hanoi, or the hotel specified in the booking.",
          meals: "Meals as specified in the final hotel booking.",
          travel: "Private car transfer from Noi Bai International Airport to the hotel."
        },
        {
          day: 2,
          title: "HANOI – HA LONG BAY – LAN HA BAY",
          image: "https://images.pexels.com/photos/358229/pexels-photo-358229.jpeg",
          paragraphs: [
            "08:00–08:30 – Check out from the hotel and depart for Tuan Chau International Marina by shared Limousine Dcar via the new highway.",
            "11:30 – Arrive at Heritage Cruises Binh Chuan Lounge at No. 28B, Tuan Chau International Marina. Enjoy refreshments before boarding.",
            "12:30 – Board Heritage Cruises Binh Chuan, enjoy a welcome drink and receive the cruise briefing and safety instructions before checking into your suite.",
            "12:40 – Begin sailing through the magnificent limestone landscapes of Lan Ha Bay and the Cat Ba Archipelago.",
            "13:10 – Enjoy lunch at L'Indochine Restaurant.",
            "15:30 – Visit Ba Trai Dao beaches, subject to weather conditions, or Tra Bau during the May–September period. Enjoy kayaking or swimming in the bay.",
            "17:00 – Return to the cruise and relax in your suite or onboard facilities.",
            "18:00 – Enjoy afternoon tea and participate in a Vietnamese cooking demonstration led by the chef.",
            "17:00–19:00 – Enjoy happy hour while watching the sunset over the Gulf of Tonkin.",
            "19:15 – Enjoy dinner at Le Tonkin Restaurant.",
            "21:30 – Spend the evening at the top-deck bar or try squid fishing, subject to conditions."
          ],
          accommodation: "Heritage Cruises Binh Chuan, Delta Suite cabin with private balcony.",
          meals: "Lunch and dinner onboard, as specified in the cruise programme.",
          travel: "Shared Limousine Dcar transfer from Hanoi to Tuan Chau Marina, followed by cruise and tender transfers."
        },
        {
          day: 3,
          title: "VIET HAI VILLAGE – LAN HA BAY",
          image: "https://images.pexels.com/photos/358229/pexels-photo-358229.jpeg",
          paragraphs: [
            "06:15 – Start the morning with a Vovinam session on the sundeck, followed by coffee, tea and pastries.",
            "06:30 – Enjoy breakfast at Le Tonkin Restaurant.",
            "08:30 – Transfer by speedboat or dayboat to Viet Hai Village.",
            "Explore the village by bicycle or electric car, passing through a rainforest tunnel and visiting a traditional local house to learn about village life.",
            "Enjoy lunch in Viet Hai Village or onboard the dayboat while taking in the surrounding scenery.",
            "13:00 – Continue exploring Lan Ha Bay and visit Ba Trai Dao beaches, subject to weather and tide conditions, for swimming and kayaking.",
            "15:30 – Return to Heritage Cruises Binh Chuan.",
            "17:30 – Relax onboard, enjoy afternoon tea and watch the sunset. Participate in another Vietnamese cooking demonstration.",
            "19:15 – Enjoy dinner in the main restaurant.",
            "21:30 – Spend the evening at the top-deck bar or try squid fishing."
          ],
          accommodation: "Heritage Cruises Binh Chuan, Delta Suite cabin with private balcony.",
          meals: "Breakfast, lunch and dinner as specified in the cruise programme.",
          travel: "Cruise transfers and speedboat or dayboat excursion to Viet Hai Village."
        },
        {
          day: 4,
          title: "LAN HA BAY – TUAN CHAU – HANOI",
          image: "https://images.pexels.com/photos/358229/pexels-photo-358229.jpeg",
          paragraphs: [
            "06:15 – Begin the morning with a Vovinam session on the sundeck.",
            "06:30 – Enjoy a light breakfast onboard.",
            "07:15 – Take a traditional bamboo boat to explore Dark and Bright Cave, known for its beautiful natural surroundings and limestone formations.",
            "09:00–09:30 – Return to the cruise and complete checkout.",
            "10:00 – Enjoy brunch while sailing back towards the mainland.",
            "10:30–11:00 – Arrive at Tuan Chau Marina and disembark for your onward journey.",
            "Your driver will be available for the return journey to Hanoi or transfer to Noi Bai Airport, according to your arrangements.",
            "Cruise schedules and activities may change without prior notice due to weather conditions or port authority regulations."
          ],
          accommodation: "Tour concludes. Further accommodation is not included.",
          meals: "Light breakfast and brunch onboard.",
          travel: "Cruise return to Tuan Chau Marina, followed by the arranged onward transfer to Hanoi or Noi Bai Airport."
        }
      ]
    }
  ],
  included: [
    "Private car transfer from Noi Bai Airport to the Hanoi hotel, as listed.",
    "Shared Limousine Dcar transfer between Hanoi and Ha Long.",
    "Hotel accommodation and daily breakfast as specified in the booking.",
    "Cruise accommodation in a Delta Suite cabin with private balcony.",
    "Welcome drink and onboard refreshments as listed.",
    "Cruise meals specified in the programme.",
    "Tender and speedboat transfers during cruise activities.",
    "English-speaking experience manager and cruise director onboard.",
    "Sightseeing tickets and listed cruise activities.",
    "Vovinam sessions and Vietnamese cooking demonstrations.",
    "Kayaking, bamboo boating, swimming and other listed activities, subject to conditions.",
    "Onboard Wi-Fi and stated facilities."
  ],
  includedNote: "Inclusions are based on the supplied itinerary. Confirm the final hotel nights, cruise meal allocation and airport return transfer arrangements with the supplier before publishing.",
  excluded: [
    "International and domestic airfares.",
    "Visa fees and travel insurance.",
    "Personal expenses and gratuities.",
    "Spa treatments and massages.",
    "Beverages and services not specifically listed as included.",
    "Additional accommodation before or after the stated programme.",
    "Optional services and transfers not included in the booking."
  ],
  travelInfo: [
    {
      country: "Vietnam",
      blocks: [
        {
          icon: "wallet",
          title: "Currency",
          body: "The local currency is Vietnamese Dong (VND). Carry some local currency for personal expenses and small purchases."
        },
        {
          icon: "shield",
          title: "Travel Essentials",
          body: "Carry your passport, travel documents and booking confirmations. Pack comfortable walking shoes, light clothing and suitable items for boat excursions."
        },
        {
          icon: "stamp",
          title: "Visa",
          body: "Visa and entry requirements depend on your nationality. Check the latest official Vietnamese entry requirements before travelling."
        },
        {
          icon: "calendar",
          title: "Best Time to Visit",
          body: "October to April is often a pleasant period for northern Vietnam. Cruise activities can be affected by weather, tides and port authority decisions."
        },
        {
          icon: "heart",
          title: "Local Experiences",
          body: "Experience Hanoi's local atmosphere, explore Viet Hai Village and enjoy Vietnamese cuisine, kayaking and scenic cruising through Lan Ha Bay."
        }
      ]
    }
  ],
  travelInfoNote: "Weather conditions and cruise schedules may affect the final programme. Confirm operational details before departure.",
  relatedPackageIds: [
    "vietnam-ha-long-bay-cruise-expedition",
    "ancient-egypt-nile-cruise",
    "egypt-nile-journey"
  ]
},



// old 

 {
    slug: 'the-best-of-the-five-stan-tour',
    title: 'The Best of the Five Stan Tour',
    titleAccent: 'Five Stan',
    headingBefore: 'Bishkek to',
    headingAccent: 'Ashgabat',
    eyebrow: 'Central Asia · Five Countries',
    durationDays: 22,
    nights: 21,
    countries: 5,
    price: 850000,
    priceNote:
      'Indicative price per person on twin sharing. Final pricing depends on travel dates, availability and the category of hotels you choose.',
    bestTime: 'Apr–Jun · Sep–Nov',
    heroImage: '/travel/five-stans-hero.jpg',
    heroAlt:
      'Turquoise-tiled madrasah portals glowing in the late afternoon sun in Central Asia',
    overview: [
      'Embark on an extraordinary journey through all five countries of Central Asia, beginning in Bishkek and ending in Ashgabat.',
      'In Kyrgyzstan, explore Ala-Archa Gorge, experience traditional nomadic culture, meet eagle hunters and discover the beautiful landscapes surrounding Issyk-Kul Lake. Continue into Kazakhstan to explore the spectacular Charyn Canyon and the vibrant city of Almaty.',
      'In Tajikistan, discover the historic city of Dushanbe, the beautiful Iskanderkul Lake and the ancient heritage of Penjikent and Khujand. Continue through Uzbekistan’s legendary Silk Road cities, including Tashkent, Samarkand, Bukhara and Khiva — magnificent architecture, historic monuments, traditional markets and a local plov cooking experience.',
      'Finally, journey into Turkmenistan to witness the spectacular Darvaza Gas Crater and discover the white-marble capital of Ashgabat. A remarkable journey combining history, culture, nature, architecture and authentic local experiences.',
    ],
    highlights: [
      {
        icon: 'days',
        value: '22 Days',
        label: 'Extended journey',
        note: 'One continuous route from Bishkek to Ashgabat.',
      },
      {
        icon: 'countries',
        value: '5 Countries',
        label: 'Central Asia',
        note: 'Kyrgyzstan, Kazakhstan, Tajikistan, Uzbekistan, Turkmenistan.',
      },
      {
        icon: 'cities',
        value: 'Multiple Cities',
        label: 'Silk Road destinations',
        note: 'Tashkent, Samarkand, Bukhara and Khiva among them.',
      },
      {
        icon: 'mountain',
        value: 'Mountain Adventures',
        label: 'Alpine landscapes',
        note: 'Ala-Archa, Jeti-Oguz and the Fann Mountains.',
      },
      {
        icon: 'heritage',
        value: 'Ancient Heritage',
        label: 'Historic architecture',
        note: 'Registan, Ichan-Kala and ancient Nisa.',
      },
      {
        icon: 'yurt',
        value: 'Yurt Experiences',
        label: 'Traditional stays',
        note: 'A lakeside camp at Tamga and a desert camp at Darvaza.',
      },
    ],
    summary: [
      {
        days: '1 – 6',
        country: 'Kyrgyzstan',
        places: 'Bishkek · Burana · Kochkor · Naryn · Tash-Rabat · Tamga · Karakol',
        stay: 'My Hotel · Grand Khan Tengri · Oymo Tash Yurt Camp · Green Yard',
      },
      {
        days: '7 – 9',
        country: 'Kazakhstan',
        places: 'Karakol · Kegen border · Charyn Canyon · Almaty',
        stay: 'Grand Sapphire, Almaty',
      },
      {
        days: '10 – 12',
        country: 'Tajikistan',
        places: 'Dushanbe · Hissar · Iskanderkul · Penjikent · Khujand',
        stay: 'Atlas Hotel · Panjakent Plaza',
      },
      {
        days: '13 – 19',
        country: 'Uzbekistan',
        places: 'Tashkent · Samarkand · Bukhara · Khiva · Shavat border',
        stay: 'Arba · Asal Boutique · Darvaza Hotel',
      },
      {
        days: '19 – 22',
        country: 'Turkmenistan',
        places: 'Darvaza · Ashgabat · Nisa',
        stay: 'Shared yurt camp · Ak-Altyn Hotel',
      },
    ],
    routeStops: [
      { label: 'Bishkek', country: 'Kyrgyzstan', dayRange: 'Day 1', coords: [42.8746, 74.5698] },
      { label: 'Burana Tower', country: 'Kyrgyzstan', dayRange: 'Day 2', coords: [42.747, 75.25] },
      { label: 'Kochkor', country: 'Kyrgyzstan', dayRange: 'Day 3', coords: [42.217, 75.75] },
      { label: 'Naryn', country: 'Kyrgyzstan', dayRange: 'Day 3 – 4', coords: [41.4287, 75.9911] },
      { label: 'Tash-Rabat', country: 'Kyrgyzstan', dayRange: 'Day 4', coords: [41.9, 75.24] },
      { label: 'Tamga, Issyk-Kul', country: 'Kyrgyzstan', dayRange: 'Day 5', coords: [42.1614, 77.535] },
      { label: 'Karakol', country: 'Kyrgyzstan', dayRange: 'Day 6', coords: [42.4907, 78.3936] },
      { label: 'Charyn Canyon', country: 'Kazakhstan', dayRange: 'Day 7', coords: [43.354, 79.07] },
      { label: 'Almaty', country: 'Kazakhstan', dayRange: 'Day 8 – 9', coords: [43.222, 76.8512] },
      { label: 'Dushanbe', country: 'Tajikistan', dayRange: 'Day 10', coords: [38.5598, 68.787] },
      { label: 'Hissar Fortress', country: 'Tajikistan', dayRange: 'Day 10', coords: [38.52, 68.53] },
      { label: 'Iskanderkul Lake', country: 'Tajikistan', dayRange: 'Day 11', coords: [39.07, 68.36] },
      { label: 'Penjikent', country: 'Tajikistan', dayRange: 'Day 11 – 12', coords: [39.495, 67.61] },
      { label: 'Khujand', country: 'Tajikistan', dayRange: 'Day 12', coords: [40.2833, 69.6333] },
      { label: 'Tashkent', country: 'Uzbekistan', dayRange: 'Day 13', coords: [41.2995, 69.2401] },
      { label: 'Samarkand', country: 'Uzbekistan', dayRange: 'Day 13 – 15', coords: [39.6542, 66.9597] },
      { label: 'Bukhara', country: 'Uzbekistan', dayRange: 'Day 15 – 17', coords: [39.7747, 64.4286] },
      { label: 'Khiva', country: 'Uzbekistan', dayRange: 'Day 17 – 19', coords: [41.3783, 60.3639] },
      { label: 'Darvaza Gas Crater', country: 'Turkmenistan', dayRange: 'Day 19 – 20', coords: [40.2526, 58.4394] },
      { label: 'Ashgabat', country: 'Turkmenistan', dayRange: 'Day 20 – 22', coords: [37.9601, 58.3261] },
    ],
    chapters: [
      {
        id: 'kyrgyzstan',
        country: 'Kyrgyzstan',
        dayRange: 'Days 1 – 6',
        image: '/travel/kyrgyzstan.jpg',
        imageAlt: 'Yurts beside a turquoise alpine lake below snow-capped Tien Shan peaks',
        intro:
          'Alpine gorges, Silk Road minarets and the shore of Issyk-Kul — the journey opens in the mountains of Kyrgyzstan.',
        days: [
          {
            day: 1,
            title: 'Bishkek, Arrival',
            paragraphs: [
              'Arrive in Bishkek early in the morning and transfer directly to your hotel to freshen up and rest after your flight.',
              'After breakfast, begin your Central Asian journey with a visit to Ala-Archa Gorge, located approximately 45 km south of Bishkek. Explore the beautiful mountain scenery, pine forests, rivers and snow-capped peaks while enjoying a gentle walk along the trails.',
              'In the afternoon, return to Bishkek for a city tour. Visit Ala-Too Square, watch the changing of the guard at the National Flagstaff and discover monuments dedicated to Lenin, Freedom and Manas the Great.',
              'The evening is free to relax.',
            ],
            accommodation: 'My Hotel 3* or similar, Bishkek',
            meals: 'Breakfast',
            travel: 'Bishkek – Bishkek',
          },
          {
            day: 2,
            title: 'Bishkek',
            paragraphs: [
              'After breakfast, travel into the countryside to visit Burana Tower, an impressive 11th-century minaret and an important landmark of the ancient Silk Road city of Balasagun.',
              'Explore the archaeological area surrounding the tower, including ancient stone balbals and historical ruins.',
              'Nearby, enjoy lunch at a local family home and experience traditional Kyrgyz hospitality.',
              'In the afternoon, witness Kok-Boru, the traditional Kyrgyz horseback game. Watch skilled riders compete in this remarkable display of strength, balance and horsemanship.',
              'Return to Bishkek for the evening.',
            ],
            accommodation: 'My Hotel 3* or similar, Bishkek',
            meals: 'Breakfast, Lunch',
            travel: 'Bishkek – Burana Tower – Bishkek',
          },
          {
            day: 3,
            title: 'Bishkek – Kochkor – Naryn',
            paragraphs: [
              'After breakfast, depart Bishkek and travel towards Naryn through beautiful mountain valleys and highland landscapes.',
              'Along the way, stop in Kochkor village, famous for its traditional felt-making crafts. Visit a local workshop and participate in a hands-on masterclass to learn how traditional shyrdak felt rugs are made.',
              'After lunch, continue the journey through the mountains to Naryn, a peaceful town located at an altitude of over 2,000 metres.',
              'Arrive at the hotel and enjoy a relaxing evening.',
            ],
            accommodation: 'Grand Khan Tengri Hotel 3* or similar, Naryn',
            meals: 'Breakfast, Lunch',
            travel: 'Bishkek – Kochkor – Naryn',
          },
          {
            day: 4,
            title: 'Naryn – Tash-Rabat Caravanserai – Naryn',
            paragraphs: [
              'After breakfast, set out for a day trip to Tash-Rabat Caravanserai, a remarkable stone structure that once provided shelter for Silk Road traders and travellers.',
              'Surrounded by high mountains and beautiful meadows, this historic 15th-century caravanserai offers a glimpse into the region’s ancient trading history.',
              'Explore its stone chambers and learn about the merchants who once travelled through these mountain routes.',
              'Enjoy a picnic-style lunch in the fresh mountain air before returning to Naryn.',
            ],
            accommodation: 'Grand Khan Tengri Hotel 3* or similar, Naryn',
            meals: 'Breakfast, Lunch',
            travel: 'Naryn – Tash-Rabat – Naryn',
          },
          {
            day: 5,
            title: 'Naryn – Bokonbaevo – Tamga',
            paragraphs: [
              'After breakfast, continue along the southern shore of Issyk-Kul Lake, one of the world’s largest alpine lakes.',
              'Visit Bokonbaevo village to meet local eagle hunters and experience a traditional falconry demonstration. Discover how these majestic birds are trained and learn about a centuries-old Kyrgyz tradition.',
              'Enjoy lunch along the way before visiting Fairytale Canyon, also known as Skazka Canyon. Explore its colourful clay formations shaped by wind and time into unusual towers, castles and other fascinating shapes.',
              'By evening, arrive in Tamga village near the lakeshore. Enjoy a traditional yurt camp stay and dinner.',
            ],
            accommodation: 'Oymo Tash Yurt Camp, Tamga',
            meals: 'Breakfast, Lunch, Dinner',
            travel: 'Naryn – Bokonbaevo – Tamga',
          },
          {
            day: 6,
            title: 'Tamga – Jeti-Oguz Gorge – Karakol',
            paragraphs: [
              'After breakfast, travel to Jeti-Oguz Gorge, famous for its impressive red sandstone cliffs known as the Seven Bulls.',
              'Enjoy an easy hike along the winding mountain river, surrounded by dramatic red rock formations and green Tien Shan spruce forests.',
              'Continue to Karakol, a charming town located at the eastern end of Issyk-Kul Lake.',
              'Upon arrival, visit the colourful Dungan Mosque, built entirely of wood without a single nail, and the Russian Orthodox Cathedral. Also visit the Przhevalsky Museum, dedicated to the Russian explorer who mapped much of Central Asia.',
              'Enjoy the evening at leisure.',
            ],
            accommodation: 'Green Yard Hotel 3* or similar, Karakol',
            meals: 'Breakfast, Lunch',
            travel: 'Tamga – Jeti-Oguz – Karakol',
          },
        ],
      },
      {
        id: 'kazakhstan',
        country: 'Kazakhstan',
        dayRange: 'Days 7 – 9',
        image: '/travel/kazakhstan.jpg',
        imageAlt: 'Red sandstone towers of Charyn Canyon under a deep blue sky',
        intro:
          'A land-border crossing into the steppe, the Valley of Castles at Charyn Canyon, and two days in Almaty beneath the mountains.',
        days: [
          {
            day: 7,
            title: 'Karakol – Kegen Border – Charyn Canyon – Almaty',
            paragraphs: [
              'After an early breakfast, depart Karakol and travel towards the Kazakh border at Kegen.',
              'After completing border formalities, continue through scenic valleys and mountain passes towards Almaty.',
              'Along the way, visit Charyn Canyon, one of Central Asia’s most impressive natural attractions. Explore the famous Valley of Castles, known for its dramatic rock formations and colourful canyon walls.',
              'Enjoy a leisurely walk through the canyon before continuing to Almaty.',
              'Arrive in the evening, check into the hotel and relax.',
            ],
            accommodation: 'Grand Sapphire 3* or similar, Almaty',
            meals: 'Breakfast, Lunch',
            travel: 'Karakol – Kegen Border – Charyn Canyon – Almaty',
          },
          {
            day: 8,
            title: 'Almaty',
            paragraphs: [
              'After breakfast, enjoy a full-day sightseeing tour of Almaty.',
              'Begin at the colourful Green Bazaar, followed by a walk through Panfilov Park. Visit the beautiful wooden Zenkov Cathedral and the Memorial of Glory and Eternal Flame.',
              'Continue to Kok-Tobe Hill for panoramic views of the city and enjoy the famous Almaty cableway.',
              'After lunch, travel into the mountains to visit Medeo, the world’s highest ice-skating rink, and Shymbulak Ski Resort. Take the cable car up to approximately 3,200 metres for spectacular alpine views.',
              'Return to the hotel in the evening.',
            ],
            accommodation: 'Grand Sapphire 3* or similar, Almaty',
            meals: 'Breakfast',
            travel: 'Almaty city and mountain sightseeing',
          },
          {
            day: 9,
            title: 'Almaty – Dushanbe',
            paragraphs: [
              'After breakfast, enjoy a relaxed morning in Almaty. Spend your remaining time exploring the city at your own pace, visiting the bazaar or taking a leisurely walk along Arbat pedestrian street.',
              'Hotel check-out is at 12:00, with luggage storage available at the hotel.',
              'At the agreed time, meet your guide and transfer to the airport for your evening flight to Dushanbe.',
              'Upon arrival, meet your local representative and transfer to the hotel. Enjoy the rest of the evening at leisure.',
            ],
            accommodation: 'Atlas Hotel B&B 3* or similar, Dushanbe',
            meals: 'Breakfast',
            travel: 'Almaty – Dushanbe (flight)',
          },
        ],
      },
      {
        id: 'tajikistan',
        country: 'Tajikistan',
        dayRange: 'Days 10 – 12',
        image: '/travel/tajikistan.jpg',
        imageAlt: 'Turquoise glacial lake beneath rocky peaks in the Fann Mountains',
        intro:
          'Soviet-era avenues, a ninth-century fortress, and the impossible blue of Iskanderkul on the road to the Fergana Valley.',
        days: [
          {
            day: 10,
            title: 'Dushanbe',
            paragraphs: [
              'After breakfast, begin exploring Dushanbe, a city that combines Soviet heritage with modern Central Asian charm.',
              'Visit the National Museum of Tajikistan, home to the famous Buddha in Nirvana. Continue to the Botanical Garden and the Oriental Bazaar, where you can discover local produce, spices and handmade goods.',
              'After lunch, drive approximately 30 km outside the city to visit Hissar Fortress, an important historical stronghold along the Silk Road.',
              'Explore the fortress complex and Madrasah Kukhna before returning to Dushanbe for the evening.',
            ],
            accommodation: 'Atlas Hotel B&B 3* or similar, Dushanbe',
            meals: 'Breakfast',
            travel: 'Dushanbe – Hissar – Dushanbe',
          },
          {
            day: 11,
            title: 'Dushanbe – Iskanderkul Lake – Penjikent',
            paragraphs: [
              'Depart Dushanbe after breakfast and travel through the beautiful mountain landscapes of northern Tajikistan.',
              'Along the way, stop at Iskanderkul Lake, named after Alexander the Great. Enjoy the striking turquoise water, dramatic mountain scenery and peaceful surroundings.',
              'Continue towards Penjikent, where you will explore the town’s historical and cultural heritage.',
              'Visit the ancient settlement of Sarazm, a UNESCO World Heritage Site, and the local museum to discover the region’s early history.',
              'Transfer to your hotel and relax after the day’s journey.',
            ],
            accommodation: 'Panjakent Plaza Hotel or similar, Panjakent',
            meals: 'Breakfast',
            travel: 'Dushanbe – Panjakent (235 km)',
          },
          {
            day: 12,
            title: 'Penjikent – Khujand – Oybek Border – Tashkent',
            paragraphs: [
              'After breakfast, travel north towards Khujand, one of Tajikistan’s oldest cities and an important Silk Road destination.',
              'Explore the Archaeological Museum, Shaikh Muslihiddin Mosque and Madrasah, and Payshanba Bazaar, where you can experience the everyday life of the Fergana Valley.',
              'After sightseeing, continue towards the Oybek land border and complete the border formalities.',
              'On the Uzbek side, meet your Uzbek guide and driver and continue to Tashkent.',
              'Arrive at the hotel and enjoy time to rest.',
            ],
            accommodation: 'Avant Hotel 3* or similar, Tashkent',
            meals: 'Breakfast',
            travel: 'Penjikent – Khujand – Oybek Border – Tashkent (approximately 460 km)',
          },
        ],
      },
      {
        id: 'uzbekistan',
        country: 'Uzbekistan',
        dayRange: 'Days 13 – 19',
        image: '/travel/uzbekistan.jpg',
        imageAlt: 'The Kalyan minaret and madrasah facade lit at dusk in Bukhara',
        intro:
          'The heart of the Silk Road: Tashkent’s bazaars, the Registan at Samarkand, Bukhara’s domed lanes and the walled city of Khiva.',
        days: [
          {
            day: 13,
            title: 'Tashkent – Samarkand',
            paragraphs: [
              'After breakfast, discover Tashkent, Uzbekistan’s capital.',
              'Begin at Khast-Imam Square, the city’s historic religious centre, featuring beautiful mosques, madrasahs and mausoleums.',
              'Continue to Chorsu Bazaar, one of the oldest markets in Central Asia, where you can explore stalls filled with spices, fresh produce, bread and local goods.',
              'After lunch, visit Independence Square and Amir Temur Square. Experience the Tashkent Metro, known for its distinctive station designs and architectural details.',
              'In the evening, transfer to the railway station and board the train to Samarkand. Upon arrival, transfer to the hotel.',
            ],
            accommodation: 'Arba 3* or similar, Samarkand',
            meals: 'Breakfast',
            travel: 'Tashkent – Samarkand (train, approximately 343 km)',
          },
          {
            day: 14,
            title: 'Samarkand',
            paragraphs: [
              'After breakfast, explore Samarkand, one of the most remarkable cities of the ancient Silk Road.',
              'Begin with Registan Square, surrounded by three magnificent madrasahs: Ulugbek, Sher-Dor and Tilla-Qori.',
              'Continue to Gur-e Amir Mausoleum, the resting place of Tamerlane and his dynasty.',
              'After lunch, visit Bibi-Khanym Mosque and the beautiful Shah-i-Zinda Necropolis, known for its colourful blue-tiled mausoleums.',
              'End the day at Ulugbek Observatory, where the famous astronomer studied and charted the stars centuries ago.',
              'Return to the hotel for the evening.',
            ],
            accommodation: 'Arba 3* or similar, Samarkand',
            meals: 'Breakfast',
            travel: 'Samarkand sightseeing',
          },
          {
            day: 15,
            title: 'Samarkand – Bukhara',
            paragraphs: [
              'After breakfast, depart for Bukhara, travelling across the Kyzylkum plains, once an important route for Silk Road caravans.',
              'Upon arrival, explore the historic old town, beginning with the impressive Po-i-Kalyan Complex and its magnificent minaret.',
              'Continue to Miri-Arab Madrasa, Magoki Attori Mosque and Ulugbek Madrasa, each representing an important part of the city’s architectural and religious heritage.',
              'End the day at Lyabi-Hauz Square, a peaceful historic gathering place surrounded by traditional architecture.',
              'Check into your hotel and relax.',
            ],
            accommodation: 'Asal Boutique 3* or similar, Bukhara',
            meals: 'Breakfast',
            travel: 'Samarkand – Bukhara (280 km)',
          },
          {
            day: 16,
            title: 'Bukhara',
            paragraphs: [
              'After breakfast, continue exploring the historic city of Bukhara.',
              'Visit the Ismail Samani Mausoleum and Chashma Ayub Mausoleum before exploring the local bazaar.',
              'Continue to Bolo-Khauz Mosque and the impressive Ark Citadel, including its historic Zindan prison.',
              'In the afternoon, visit Sitorai Mokhi-Khosa Palace, the former summer residence of the last emir, followed by the Mausoleum of Bakhouddin Naqshbandi.',
              'In the evening, enjoy a special culinary experience at a traditional Uzbek family home. Participate in a plov cooking masterclass, learn how to prepare this famous local dish and share a homemade dinner with your hosts.',
            ],
            accommodation: 'Asal Boutique 3* or similar, Bukhara',
            meals: 'Breakfast, Dinner',
            travel: 'Bukhara sightseeing',
          },
          {
            day: 17,
            title: 'Bukhara – Khiva',
            paragraphs: [
              'After breakfast, depart for Khiva on a long but scenic journey across the Kyzylkum Desert and along the Amudarya River.',
              'Travel through vast desert landscapes, golden sands and open countryside, experiencing the historic routes that once connected the Silk Road cities.',
              'Stop for lunch along the way before continuing to Khiva.',
              'Upon arrival, enjoy free time to explore the narrow streets, traditional workshops and local souvenir shops.',
            ],
            accommodation: 'Darvaza Hotel 3* or similar, Khiva',
            meals: 'Breakfast',
            travel: 'Bukhara – Khiva (460 km)',
          },
          {
            day: 18,
            title: 'Khiva',
            paragraphs: [
              'After breakfast, explore Ichan-Kala, the walled inner city of Khiva and a UNESCO World Heritage Site.',
              'Discover the historic Pakhlavan Mahmud Mausoleum, Kunya-Ark Fortress and the impressive Islam Hajji Minaret.',
              'After lunch, continue to Tash Khauli Palace, Juma Mosque, famous for its carved wooden columns, Muhammad Aminkhan Madrasah and the Avesta Museum.',
              'Return to the hotel in the evening.',
            ],
            accommodation: 'Darvaza Hotel 3* or similar, Khiva',
            meals: 'Breakfast',
            travel: 'Khiva sightseeing',
          },
          {
            day: 19,
            title: 'Khiva – Shavat Border – Darvaza',
            paragraphs: [
              'Depart Khiva in the morning and travel towards the Shavat land border.',
              'After completing border formalities, meet your local Turkmen guide and driver and continue across the vast desert landscapes of Turkmenistan.',
              'Arrive in the Darvaza area before sunset and settle into the desert camp.',
              'As evening approaches, enjoy a BBQ dinner near the famous Darvaza Gas Crater. After dark, walk closer to the crater and witness the spectacular flames illuminating the desert night.',
              'Experience this extraordinary natural attraction both in daylight and after sunset.',
              'Spend the night in shared yurts in the heart of the Karakum Desert.',
            ],
            accommodation:
              'Shared Yurt Camp, Darvaza Gas Crater (3–4 travellers per yurt; shared bathrooms outside the yurt)',
            meals: 'Breakfast, Dinner',
            travel: 'Khiva – Darvaza Gas Crater (360 km)',
          },
        ],
      },
      {
        id: 'turkmenistan',
        country: 'Turkmenistan',
        dayRange: 'Days 20 – 22',
        image: '/travel/turkmenistan.jpg',
        imageAlt: 'The Darvaza gas crater glowing in the Karakum Desert at night',
        intro:
          'White marble avenues, Akhal-Teke horses and the ancient Parthian capital of Nisa — before the road turns home.',
        days: [
          {
            day: 20,
            title: 'Darvaza – Ashgabat',
            paragraphs: [
              'After breakfast at the desert camp, depart Darvaza and continue towards Ashgabat through the wide landscapes of the Karakum Desert.',
              'Along the way, stop at the nearby mud and water craters, unusual natural features of the region.',
              'Upon arrival in Ashgabat, begin exploring the capital, famous for its grand avenues and white-marble architecture.',
              'Visit the Sunday Bazaar, where local residents shop for fresh produce, textiles and everyday goods.',
              'Continue to the Akhal-Teke horse stables to see the famous horses that are an important national symbol of Turkmenistan.',
              'End the sightseeing with a visit to Ertogrul Ghazi Mosque, inspired by classical Ottoman architecture.',
              'Transfer to the hotel and relax.',
            ],
            accommodation: 'Ak-Altyn Hotel 3* or similar, Ashgabat',
            meals: 'Breakfast',
            travel: 'Darvaza Gas Crater – Ashgabat (300 km)',
          },
          {
            day: 21,
            title: 'Ashgabat',
            paragraphs: [
              'After breakfast, continue exploring Ashgabat’s cultural, historical and architectural landmarks.',
              'Begin at the National Museum, where you can discover the country’s ancient civilizations and archaeological heritage.',
              'Visit Independence Park, the Rukhnama Monument and the impressive Neutrality Arch.',
              'Continue to the Wedding Palace, where the panoramic viewpoint offers beautiful views across the city’s distinctive white-marble skyline.',
              'Outside the city, explore Nisa, a UNESCO World Heritage Site and former capital of the Parthian Empire.',
              'Conclude the day with a visit to the Turkmenbashi Mosque-Mausoleum before returning to the hotel.',
            ],
            accommodation: 'Ak-Altyn Hotel 3* or similar, Ashgabat',
            meals: 'Breakfast',
            travel: 'Ashgabat – Nisa – Ashgabat',
          },
          {
            day: 22,
            title: 'Ashgabat, Departure',
            paragraphs: [
              'After breakfast at the hotel, enjoy your final morning in Ashgabat.',
              'At the scheduled time, transfer to Ashgabat International Airport for your departure flight, bringing your unforgettable journey through the five countries of Central Asia to an end.',
            ],
            accommodation: 'No overnight stay — departure day',
            meals: 'Breakfast',
            travel: 'Hotel – Ashgabat International Airport',
          },
        ],
      },
    ],
    included: [
      'Accommodation at the listed hotels or similar properties of the same category, in double/twin rooms with breakfast.',
      'Early check-in on Day 1 in Bishkek.',
      'Accommodation at the Tamga village yurt camp, with twin accommodation and private en-suite bathrooms.',
      'Accommodation at the Darvaza yurt camp, with 3–4 travellers per yurt and shared bathrooms outside.',
      'Daily breakfasts, 6 lunches and 3 dinners as per the itinerary.',
      'Plov cooking class and dinner in a traditional Bukhara family home.',
      'Entrance fees to the monuments and museums mentioned in the itinerary.',
      'Kok-Boru horseback game demonstration.',
      'Falconry demonstration in Kyrgyzstan.',
      'Felt-making and felt carpet masterclass.',
      'English-speaking local sightseeing guides.',
      'Comfortable air-conditioned transportation throughout the tour.',
      'Airport–hotel–airport transfers.',
      'Tashkent–Samarkand railway transfer, economy class.',
      'Almaty–Dushanbe flight ticket, economy class.',
      'Turkmenistan visa invitation letter.',
    ],
    includedNote:
      'High-speed train tickets are subject to availability and cannot be guaranteed in advance. Hotel check-in at other hotels is at 14:00 and check-out is at 12:00.',
    excluded: [
      'Meals not mentioned in the itinerary.',
      'Medical expenses and travel insurance.',
      'Porterage at hotels, railway stations and airports.',
      'Tips for guides and drivers.',
      'Visa fees (Turkmenistan visa approximately USD 100–120 per person).',
      'Personal expenses, including the Turkmenistan hotel tourist fee of approximately USD 2 per person per night.',
    ],
    travelInfo: [
      {
        country: 'Turkmenistan',
        blocks: [
          {
            icon: 'wallet',
            title: 'Money & Costs',
            body: 'The official currency is the Turkmen manat. Most shops and restaurants accept cash only, so carry sufficient cash, preferably new US dollar notes. Visa cards may work at some hotels and banks, but most ATMs accept only local Turkmen cards.',
          },
          {
            icon: 'shield',
            title: 'Safety',
            body: 'Carry identification at all times. Follow local laws and customs, avoid photographing restricted government or military locations, and be aware that some social media platforms and websites are blocked.',
          },
          {
            icon: 'stamp',
            title: 'Entry & Exit',
            body: 'All international visitors require a visa. A tourist visa requires an approved Letter of Invitation (LOI), arranged through a licensed local tour operator. This itinerary includes the Turkmenistan visa invitation letter; visa fees are additional.',
          },
          {
            icon: 'calendar',
            title: 'Best Time to Visit',
            body: 'March–June and September–November are the recommended periods. July and August can be extremely hot, while winter temperatures can fall below freezing.',
          },
          {
            icon: 'heart',
            title: 'Health',
            body: 'Medical services are limited. Comprehensive travel insurance, including medical evacuation, is recommended. Drink bottled, filtered or boiled water and take appropriate food precautions.',
          },
        ],
      },
      {
        country: 'Uzbekistan',
        blocks: [
          {
            icon: 'wallet',
            title: 'Money & Costs',
            body: 'The local currency is the Uzbek sum. Cash is commonly used, although ATMs and card payments are available in larger cities. US dollars, euros and other major currencies can be exchanged at banks and authorised exchange offices.',
          },
          {
            icon: 'shield',
            title: 'Safety',
            body: 'Uzbekistan is generally considered safe for travellers. Carry your passport, use licensed taxis, take care of valuables and follow photography restrictions around official and security locations.',
          },
          {
            icon: 'stamp',
            title: 'Entry & Exit',
            body: 'Visa requirements depend on nationality. Many travellers can visit visa-free, while others require a visa. Hotel registration is important — registration is required within three days of arrival.',
          },
          {
            icon: 'calendar',
            title: 'Best Time to Visit',
            body: 'March–May and September–November offer pleasant conditions for exploring the historic cities. Summer can be very hot, while winters can be cold.',
          },
          {
            icon: 'heart',
            title: 'Health',
            body: 'Medical facilities are limited compared with many international destinations. Travel insurance, bottled drinking water and appropriate food precautions are recommended.',
          },
        ],
      },
      {
        country: 'Kyrgyzstan',
        blocks: [
          {
            icon: 'wallet',
            title: 'Money & Costs',
            body: 'The official currency is the Kyrgyz som (KGS). Cash is widely used outside the larger cities. ATMs are available in Bishkek and some larger towns, while card acceptance is more limited in rural areas.',
          },
          {
            icon: 'shield',
            title: 'Safety',
            body: 'Kyrgyzstan is generally safe for travellers. Keep identification with you, take care in crowded bazaars, use established taxi services and follow local laws and customs.',
          },
          {
            icon: 'stamp',
            title: 'Entry & Exit',
            body: 'Visa-free entry is available to travellers from many countries. Other nationalities may require an electronic visa or an embassy-issued visa. Special permits may be required for certain border regions.',
          },
          {
            icon: 'calendar',
            title: 'Best Time to Visit',
            body: 'May–June and September are recommended for lower areas. July and August are particularly suitable for high mountain travel, trekking and yurt experiences.',
          },
          {
            icon: 'heart',
            title: 'Health',
            body: 'Medical facilities are limited, especially outside larger towns. Comprehensive travel insurance is important. Bottled water is the safest drinking option, and regular medication should be brought from home.',
          },
        ],
      },
      {
        country: 'Kazakhstan',
        blocks: [
          {
            icon: 'wallet',
            title: 'Money & Costs',
            body: 'The official currency is the Kazakh tenge (KZT). ATMs and exchange offices are widely available in major cities. International cards are accepted at many hotels, restaurants and larger shops.',
          },
          {
            icon: 'shield',
            title: 'Safety',
            body: 'Take normal precautions against pickpocketing and theft. Carry original identification, arrange transport through established services and follow local laws and photography restrictions.',
          },
          {
            icon: 'stamp',
            title: 'Entry & Exit',
            body: 'Visa requirements depend on nationality. Some travellers can enter visa-free, while others require a visa or electronic visa. Check the relevant requirements before travelling.',
          },
          {
            icon: 'calendar',
            title: 'Best Time to Visit',
            body: 'April–June and September–November are recommended for comfortable temperatures. Summers can be very hot, while winters can be extremely cold.',
          },
          {
            icon: 'heart',
            title: 'Health',
            body: 'Make sure your travel insurance covers medical treatment and emergency evacuation. Medical staff may have limited English-language ability, and prescription medicines may require local documentation.',
          },
        ],
      },
      {
        country: 'Tajikistan',
        blocks: [
          {
            icon: 'wallet',
            title: 'Money & Costs',
            body: 'The official currency is the Tajik somoni (TJS). Carry sufficient cash, as withdrawing money can be difficult in some locations. US dollars and euros may be accepted in certain places.',
          },
          {
            icon: 'shield',
            title: 'Safety',
            body: 'Take care of personal belongings, carry a copy of your passport and avoid demonstrations or large gatherings. Follow local laws and be aware that roads and emergency services can be limited outside major cities.',
          },
          {
            icon: 'stamp',
            title: 'Entry & Exit',
            body: 'Visa-free entry is available for many nationalities. Others may need a visa. A special GBAO permit is required for travel to the Gorno-Badakhshan Autonomous Region, which is not part of this itinerary.',
          },
          {
            icon: 'calendar',
            title: 'Best Time to Visit',
            body: 'April–June and September–October are recommended. September is particularly suitable for exploring the country’s mountain and lowland regions.',
          },
          {
            icon: 'heart',
            title: 'Health',
            body: 'Medical facilities are limited, particularly outside Dushanbe. Comprehensive travel insurance is essential. Check medication restrictions before travelling and take necessary precautions against ticks in rural areas.',
          },
        ],
      },
    ],
    travelInfoNote:
      'Visa rules, safety guidance, medical advice and entry conditions change regularly. We reconfirm all of it against official sources before you travel.',
    routeTitle: 'Explore the Five Countries of Central Asia',
    routeDescription:
      'Follow an incredible journey through five countries, connecting historic Silk Road cities, spectacular mountain landscapes and unforgettable cultural destinations.',
    routeNote:
      'The route includes an Almaty–Dushanbe flight, a Tashkent–Samarkand train journey and three land-border crossings at Kegen, Oybek and Shavat. Map data © OpenStreetMap contributors.',
    relatedPackageIds: ['five-stans', 'ultimate-five-stans', 'silk-road-adventure'],
  },
 {
  slug: 'classic-japan-tokyo-to-hiroshima',
  title: 'Classic Japan: Tokyo to Hiroshima',
  titleAccent: 'Tokyo to Hiroshima',
  headingBefore: 'Tokyo to',
  headingAccent: 'Hiroshima',
  eyebrow: 'East Asia · Culture & Heritage',
  durationDays: 9,
  nights: 8,
  countries: 1,
  // Provisional: market comparable for 9-night Japan group tours from India (₹1.2–2.5 lakh band, MakeMyTrip). Confirm with operator before publish.
  price: 215000,
  priceNote: 'Pricing is per person and varies by season, room category and availability at the time of booking.',
  bestTime: 'Mar–Apr · Oct–Nov',
  heroImage: 'https://images.pexels.com/photos/32398720/pexels-photo-32398720.jpeg',
  heroAlt: 'Five-storied pagoda and cherry blossoms at Arakurayama Sengen Park with Mount Fuji rising behind',
  overview: [
    'This nine-day journey crosses Japan from Tokyo in the east to Hiroshima in the west, travelling between the cities by high-speed bullet train and ending at Hiroshima-Nishi Airport.',
    'It opens with three nights in Tokyo: a full-day excursion around Mount Fuji through Kawaguchiko, Oishi Park, Arakurayama Sengen Park, Oshino Hakkai and the Mount Fuji Fifth Station, and a day inside Tokyo Disneyland.',
    'From the capital the route moves to Kyoto for the Golden Pavilion, Kiyomizu-Dera and the thousands of red torii gates of Fushimi Inari, pauses in Osaka, and continues to Hiroshima for the Peace Memorial Park, the castle and the floating torii of Miyajima Island.',
    'Tokyo, the Fuji lakeside, Kyoto, Osaka and Hiroshima are joined in a single seamless line through central Japan, with every overnight stay, transfer and train leg in one programme.',
  ],
  highlights: [
    {
      icon: 'days',
      value: '9 Days',
      label: 'Well-paced journey',
      note: 'One continuous route by rail, with no internal flights',
    },
    {
      icon: 'countries',
      value: '1 Country',
      label: 'Single-country journey',
      note: 'Every overnight stay in Japan',
    },
    {
      icon: 'cities',
      value: '4 Cities',
      label: 'City destinations',
      note: 'Tokyo · Kyoto · Osaka · Hiroshima',
    },
    {
      icon: 'mountain',
      value: 'Mount Fuji Excursion',
      label: 'Iconic landscapes',
      note: 'Kawaguchiko · Arakurayama Sengen Park · Oshino Hakkai · Mount Fuji Fifth Station',
    },
    {
      icon: 'heritage',
      value: 'Temples and Shrines',
      label: 'Historic heritage',
      note: 'Kinkaku-ji · Kiyomizu-Dera · Fushimi Inari Taisha · Itsukushima Shrine',
    },
    {
      icon: 'yurt',
      value: 'Traditional Experiences',
      label: 'Culture up close',
      note: 'Kimono rental · tea ceremony · kaiseki dining',
    },
  ],
  summary: [
    {
      days: '1 – 3',
      country: 'Japan',
      places: 'Tokyo · Mount Fuji · Tokyo Disneyland',
      stay: 'Shinagawa Prince Hotel 4* or similar, Tokyo',
    },
    {
      days: '4 – 5',
      country: 'Japan',
      places: 'Kyoto · Kinkaku-ji · Kiyomizu-Dera · Fushimi Inari Taisha',
      stay: 'Hotel Vischio Kyoto by Granvia 4* or similar, Kyoto',
    },
    {
      days: '6',
      country: 'Japan',
      places: 'Osaka',
      stay: 'Hotel Granvia Osaka 4* or similar, Osaka',
    },
    {
      days: '7 – 9',
      country: 'Japan',
      places: 'Hiroshima · Miyajima Island',
      stay: 'Hotel Granvia Hiroshima 4* or similar, Hiroshima',
    },
  ],
  // Coordinates: public geodata (the PDF provides none); verify before publish.
  routeStops: [
    { label: 'Tokyo', country: 'Japan', dayRange: 'Day 1 – 3', coords: [35.6762, 139.6503] },
    { label: 'Mount Fuji', country: 'Japan', dayRange: 'Day 2', coords: [35.3606, 138.7274] },
    { label: 'Kyoto', country: 'Japan', dayRange: 'Day 4 – 5', coords: [35.0116, 135.7681] },
    { label: 'Osaka', country: 'Japan', dayRange: 'Day 6', coords: [34.6937, 135.5023] },
    { label: 'Hiroshima', country: 'Japan', dayRange: 'Day 7 – 9', coords: [34.3853, 132.4553] },
    { label: 'Miyajima Island', country: 'Japan', dayRange: 'Day 8', coords: [34.2956, 132.3196] },
  ],
  routeTitle: 'Tokyo to Hiroshima by Bullet Train',
  routeDescription:
    'From the neon crossings of Tokyo and the lakes beneath Mount Fuji to the temple lanes of Kyoto and the peace memorials of Hiroshima, the route links Japan’s classic destinations by high-speed rail.',
  routeNote:
    'All inter-city legs by bullet train: Tokyo – Kyoto (approximately 2 hours), Kyoto – Osaka (approximately 30 minutes) and Osaka – Hiroshima (approximately 1.5 hours), plus the approximately 30-minute ferry crossing to Miyajima Island; no border crossings on this route. Map data © OpenStreetMap contributors.',
  chapters: [
    {
      id: 'japan',
      country: 'Japan',
      dayRange: 'Days 1 – 9',
      image: '/travel/japan.jpg',
      imageAlt: 'Vermilion torii gates and cherry blossoms along the walkway of Fushimi Inari Taisha in Kyoto',
      intro: 'Golden pavilions, bullet trains and the floating torii of Miyajima — the journey opens in Tokyo.',
      days: [
        {
          day: 1,
          title: 'Arrival in Tokyo',
          image:'https://images.pexels.com/photos/39978661/pexels-photo-39978661.jpeg',
          paragraphs: [
            'Arrive at the Tokyo Airport, also known as Haneda Airport, and complete the immigration process on arrival.',
            'Board your transfer to the hotel and complete the check-in formalities.',
            'The rest of the day is free to rest and recover after the long flight journey.',
            'The evening is at leisure at the hotel, ahead of the first full day of sightseeing tomorrow.',
          ],
          accommodation: 'Shinagawa Prince Hotel 4* or similar, Tokyo',
          meals: 'No meals — arrival day',
          travel: 'Haneda Airport – hotel (transfer)',
        },
        {
          day: 2,
          title: 'Full-Day Mount Fuji Sightseeing',
          image:'https://images.pexels.com/photos/33341980/pexels-photo-33341980.jpeg',
          paragraphs: [
            'After breakfast, board your transfers for the full-day excursion to the area around Mount Fuji, a UNESCO World Heritage Site.',
            'Enjoy the approximately two-hour journey through scenic landscapes to Kawaguchiko, where the first photo stop is Kawaguchiko Oishi Park, set on the shores of Kawaguchiko Lake with Mount Fuji in the backdrop.',
            'Continue to Arakurayama Sengen Park, reached by a 15–20 minute hike halfway up Mount Arakura; from the observation deck, take in the five-storied pagoda, the cherry blossoms in season, Fujiyoshida City and Mount Fuji.',
            'Next, walk through Oshino Hakkai, a small village famous for its eight ponds fed by snow melt from the slopes of Mount Fuji, tasting the spring water and browsing the restaurants, food vendors and souvenir shops.',
            'The day ends at the Mount Fuji Fifth Station, at an elevation of 2,300 metres, for a close view of the mountain, before boarding the transfers back to Tokyo.',
          ],
          accommodation: 'Shinagawa Prince Hotel 4* or similar, Tokyo',
          meals: 'Breakfast',
          travel: 'Tokyo – Kawaguchiko – Arakurayama Sengen Park – Oshino Hakkai – Mount Fuji Fifth Station – Tokyo (full-day road sightseeing, approximately 2 hours each way)',
        },
        {
          day: 3,
          title: 'Tokyo Disneyland',
          image:'https://images.pexels.com/photos/4140995/pexels-photo-4140995.jpeg',
          paragraphs: [
            'After breakfast, board your transfers to Tokyo Disneyland, which is arranged into seven themed areas based on Disney films.',
            'Spend the day on the park’s adventurous rides, from roller coasters to haunted house tours.',
            'Catch the interactive shows and theatre acts through the day, and meet favourite Disney characters for photographs.',
            'Shop for official merchandise at the in-house stores before boarding the return transfers to the hotel.',
          ],
          accommodation: 'Shinagawa Prince Hotel 4* or similar, Tokyo',
          meals: 'Breakfast',
          travel: 'Tokyo – Tokyo Disneyland – Tokyo (return road transfers)',
        },
        {
          day: 4,
          title: 'Bullet Train to Kyoto',
          image:'https://images.pexels.com/photos/38088242/pexels-photo-38088242.jpeg',
          paragraphs: [
            'After breakfast, board your transfer to the Tokyo train station for the high-speed rail journey.',
            'Enjoy the approximately two-hour bullet train ride from Tokyo to Kyoto.',
            'On arrival in Kyoto, board your transfers to the hotel and complete the check-in formalities.',
            'The rest of the day is at leisure, with a first look at the city ahead of tomorrow’s sightseeing.',
          ],
          accommodation: 'Hotel Vischio Kyoto by Granvia 4* or similar, Kyoto',
          meals: 'Breakfast',
          travel: 'Tokyo – Kyoto (bullet train, approximately 2 hours)',
        },
        {
          day: 5,
          title: 'Kyoto Temples and Shrines',
          image:'https://images.pexels.com/photos/569893/pexels-photo-569893.jpeg',
          paragraphs: [
            'After breakfast, set out to explore the popular landmarks of Kyoto, starting with Kinkaku-ji, the Golden Pavilion, a Zen temple whose top two floors are covered entirely in gold leaf.',
            'Stroll through the temple gardens and along the large pond before continuing to Kiyomizu-Dera, one of the most celebrated temples in Japan and a UNESCO Heritage Site.',
            'Explore the wider complex of Jishu Shrine, Otowa Waterfall, Okunoin Hall and Koyasu Pagoda, with panoramic views over cherry and maple trees backed by the city of Kyoto.',
            'Spend time on the charming Ninenzaka and Sannenzaka streets, where you can rent a kimono, try local delicacies or shop for souvenirs.',
            'The day concludes at Fushimi Inari Shrine in southern Kyoto, famous for its thousands of red torii gates, before returning to the hotel.',
          ],
          accommodation: 'Hotel Vischio Kyoto by Granvia 4* or similar, Kyoto',
          meals: 'Breakfast',
          travel: 'Kyoto sightseeing',
        },
        {
          day: 6,
          title: 'Bullet Train to Osaka',
          image:'https://images.pexels.com/photos/36820227/pexels-photo-36820227.jpeg',
          paragraphs: [
            'After breakfast, board your transfer to the Kyoto train station for the next high-speed ride.',
            'The bullet train covers the journey from Kyoto to Osaka in approximately 30 minutes.',
            'On arrival in Osaka, board your transfers to the hotel and complete the check-in formalities.',
            'The rest of the day is at leisure; the neon-lit lanes of Dotonbori and the shopping streets of Shinsaibashi are well placed for an evening out.',
          ],
          accommodation: 'Hotel Granvia Osaka 4* or similar, Osaka',
          meals: 'Breakfast',
          travel: 'Kyoto – Osaka (bullet train, approximately 30 minutes)',
        },
        {
          day: 7,
          title: 'Bullet Train to Hiroshima',
          image:'https://images.pexels.com/photos/29241269/pexels-photo-29241269.jpeg',
          paragraphs: [
            'After breakfast, board your transfer to the Osaka train station.',
            'Ride the bullet train for approximately 1.5 hours from Osaka to Hiroshima.',
            'On arrival in Hiroshima, board your transfers to the hotel and complete the check-in formalities.',
            'The rest of the day is at leisure, ahead of tomorrow’s guided tour of Hiroshima and Miyajima Island.',
          ],
          accommodation: 'Hotel Granvia Hiroshima 4* or similar, Hiroshima',
          meals: 'Breakfast',
          travel: 'Osaka – Hiroshima (bullet train, approximately 1.5 hours)',
        },
        {
          day: 8,
          title: 'Hiroshima and Miyajima Island',
          image:'https://images.pexels.com/photos/4862619/pexels-photo-4862619.jpeg',
          paragraphs: [
            'After breakfast, head out on the guided tour of Hiroshima and Miyajima Island, beginning at the Hiroshima Peace Memorial Park.',
            'The park holds the Atomic Bomb Dome, the Peace Memorial Museum and the Children’s Peace Monument, a moving tribute to the city’s past and a beacon of hope for the future.',
            'Continue to Hiroshima Castle, one of the most beautiful monuments in the city’s skyline, for an insight into the region’s samurai history, and then stroll through the traditional landscapes of Shukkeien Garden.',
            'From the jetty, take the approximately 30-minute ferry to Miyajima Island to visit Itsukushima Shrine, famous for its torii gate, which appears to float during high tide.',
            'Visit the Daishoin Temple with its stone sculptures and scenic grounds, and, if time permits, hike or ride the ropeway up Mount Misen for views over the Seto Inland Sea, before returning to the hotel.',
          ],
          accommodation: 'Hotel Granvia Hiroshima 4* or similar, Hiroshima',
          meals: 'Breakfast',
          travel: 'Hiroshima sightseeing; Hiroshima – Miyajima Island (ferry, approximately 30 minutes each way)',
        },
        {
          day: 9,
          title: 'Departure from Hiroshima',
          image:'https://images.pexels.com/photos/31417062/pexels-photo-31417062.jpeg',
          paragraphs: [
            'After breakfast, check out of the hotel and get ready for the onward transfer.',
            'Board your transfer to Hiroshima-Nishi Airport, arriving in good time for your onward flight.',
            'The journey through Japan concludes once you are dropped off at the airport for your onward journey.',
            'Depart with the cultural experiences, historical encounters, bullet train journeys and scenic landscapes of the past nine days, and happy memories to match.',
          ],
          accommodation: 'No overnight stay — departure day',
          meals: 'Breakfast',
          travel: 'Hotel – Hiroshima-Nishi Airport (transfer)',
        },
      ],
    },
  ],
  included: [
    'Accommodation for 8 nights as per the itinerary, with breakfast on all mornings from Day 2 onwards.',
    'Airport, hotel and station transfers mentioned in the day-by-day itinerary.',
    'Services of an English-speaking guide for sightseeing as per the itinerary.',
    'Bullet train journeys from Tokyo to Kyoto, Kyoto to Osaka and Osaka to Hiroshima.',
    'Full-day Mount Fuji sightseeing trip with stops at Kawaguchiko Oishi Park, Arakurayama Sengen Park, Oshino Hakkai and the Mount Fuji Fifth Station.',
    'Kyoto sightseeing day covering Kinkaku-ji, Kiyomizu-Dera, Ninenzaka and Sannenzaka, and Fushimi Inari Shrine.',
    'Entrance ticket to Tokyo Disneyland as per the itinerary.',
    'Guided tour of Hiroshima and Miyajima Island, including the ferry crossing.',
  ],
  includedNote:
    'Inclusions are drawn from the day-by-day programme and standard tour practice; the entrance ticket, guiding and rail class are provisional and should be confirmed against the operator’s booking terms.',
  excluded: [
    'Meals not mentioned in the itinerary.',
    'Travel insurance.',
    'Porterage at airports, hotels and stations.',
    'Tips for guides and drivers.',
    'Japan visa fees.',
    'Personal expenses such as shopping, souvenirs, optional activities and anything not specifically mentioned as included.',
  ],
  travelInfo: [
    {
      country: 'Japan',
      blocks: [
        {
          icon: 'wallet',
          title: 'Money & Costs',
          body: 'Japan is a partly cash-based society, though credit cards and IC cards such as Suica are accepted in most cities and convenience-store ATMs handle overseas cards. A consumption tax applies to most purchases, and tipping is not customary. A mid-range discretionary budget of approximately ¥8,000–15,000 per person per day (about ₹4,600–8,700) covers lunches, dinners, local transport and entry fees, since accommodation and breakfast are included in the tour.',
        },
        {
          icon: 'shield',
          title: 'Safety',
          body: 'Japan is widely regarded as one of the safest countries for travellers, with low levels of street crime and orderly public spaces. Normal precautions apply in busy districts and around nightlife, and belongings can generally be left securely at the hotel. Emergency services can be reached on 110 for police and 119 for ambulance and fire.',
        },
        {
          icon: 'stamp',
          title: 'Entry & Exit',
          body: 'Indian passport holders require a visa arranged before travel, applied through VFS Global or the JAPAN eVISA system (available in India since April 2024). The visa fee for Indian nationals is ₹500 for single or multiple entry, plus the VFS service charge, and applications are accepted from three months before travel. Keep your passport valid for the full trip and carry hotel and itinerary confirmations for immigration.',
        },
        {
          icon: 'calendar',
          title: 'Best Time to Visit',
          body: 'Cherry blossom season typically runs from late March into April and autumn colour peaks in October and November, matching the cherry and maple scenery featured on this route. Summers are warm and humid, while winters are cold and clear.',
        },
        {
          icon: 'heart',
          title: 'Health',
          body: 'No specific vaccinations are required for entry to Japan and tap water is safe to drink across the country. Pharmacies are widespread and emergency medical care is reliable but expensive without cover. Comprehensive travel insurance is strongly recommended.',
        },
      ],
    },
  ],
  travelInfoNote:
    'The information above is provided for general guidance only and should be reconfirmed with official sources and the operator at the time of booking.',
  // Proposed slugs: only the first is confirmed to exist in TRAVEL_ITINERARIES; verify the other two before publish.
  relatedPackageIds: ['five-stans', 'ultimate-five-stans', 'silk-road-adventure'],
},
{
  slug: 'mauritius-dream-discover-explore',

  title: 'Mauritius: Dream, Discover, Explore',
  titleAccent: 'Dream, Discover, Explore',

  headingBefore: 'From Grand Baie to',
  headingAccent: 'Flic-en-Flac',

  eyebrow: 'Indian Ocean · Beaches and Islands',

  durationDays: 7,
  nights: 6,
  countries: 1,

  price: 115000, // draft market estimate from 7-day Indian-package ranges (INR 57,000 to 1,80,000 per person); confirm the final selling price with the operator

  priceNote: 'A booking amount of 85% of the tour cost is due at reservation, with the remaining 15% payable 30 days before departure; cancellations made 30 to 16 days before departure carry a 75% penalty and those within 15 days a 100% penalty.',

  bestTime: 'May–Dec',

  heroImage: 'https://images.pexels.com/photos/36731927/pexels-photo-36731927.jpeg',
  heroAlt: 'Aerial view of Mauritius with Le Morne Brabant rising from a turquoise lagoon fringed by white-sand beaches',

  overview: [
    'Experience the captivating charm of Mauritius on this six-night journey, from a warm welcome and private transfer on arrival on 27 June 2025 to the private drop-off for the flight home on 3 July. The first three nights are spent at Ocean V Hotel in Grand Baie and the last three at Anelia Resort & Spa in Flic-en-Flac, both in standard rooms.',
    'From the turquoise waters of Ile aux Cerfs to the bustling streets of Port Louis, every day presents a new adventure: the Champ de Mars Racecourse and the Caudan Waterfront on the North Island tour, then a full-day speed boat cruise from Blue Bay that snorkels the marine park, threads the islets of the south-east and lands on Ile aux Cerfs for a BBQ lunch.',
    'The west and south bring the safari at Casela World of Adventures between Tamarin and the Trois Mamelles, the thrill of swimming with dolphins in Riviere Noire, and a south island day linking the model ship factory at Curepipe, the Trou aux Cerfs crater, the Shiva temple at Grand Bassin and the 23-coloured earth of La Vallée des Couleurs.',
    'With airfare, accommodation, tours and transfers included, this package promises a seamless and remarkable journey to Mauritius, leaving you with cherished moments to treasure.',
  ],

  highlights: [
    { icon: 'days', value: '7 Days', label: 'Island journey', note: 'Six nights split between Grand Baie and Flic-en-Flac' },
    { icon: 'countries', value: '1 Country', label: 'Indian Ocean', note: 'Lagoons, coral reefs and pristine beaches on one island' },
    { icon: 'cities', value: 'Ile aux Cerfs', label: 'Island excursion', note: 'Full-day cruise from Blue Bay with snorkelling and islet stops' },
    { icon: 'mountain', value: 'Volcanic Craters', label: 'Trou aux Cerfs · Bassin Blanc', note: 'Lookouts into an extinct and a dormant volcano' },
    { icon: 'heritage', value: 'Grand Bassin', label: 'Sacred Hindu lake', note: 'Largest Hindu temple on the island, with the 108-foot statue of Lord Shiva and Lord Durga' },
    { icon: 'yurt', value: 'Dolphin Swims', label: 'Riviere Noire', note: 'Open-sea encounter with snorkel gear provided on the west coast' },
  ],

 summary: [
  {
    days: '1',
    country: 'Mauritius',
    places: 'Airport · Grand Baie',
    stay: 'Ocean V Hotel, Grand Baie',
  },
  {
    days: '2',
    country: 'Mauritius',
    places: 'Grand Baie · Port Louis (Champ de Mars · Caudan Waterfront)',
    stay: 'Ocean V Hotel, Grand Baie',
  },
  {
    days: '3',
    country: 'Mauritius',
    places: 'Blue Bay Marine Park · Ile aux Aigrettes · Ile du Phare · Grand River South East · Ile aux Cerfs',
    stay: 'Ocean V Hotel, Grand Baie',
  },
  {
    days: '4',
    country: 'Mauritius',
    places: 'Casela World of Adventures · Yemen Reserve · Flic-en-Flac',
    stay: 'Anelia Resort & Spa, Flic-en-Flac',
  },
  {
    days: '5',
    country: 'Mauritius',
    places: 'Grande Riviere Noire · Flic-en-Flac',
    stay: 'Anelia Resort & Spa, Flic-en-Flac',
  },
  {
    days: '6',
    country: 'Mauritius',
    places: 'Curepipe · Trou aux Cerfs · Grand Bassin · La Vallée des Couleurs · Maconde · Le Morne Brabant',
    stay: 'Anelia Resort & Spa, Flic-en-Flac',
  },
  {
    days: '7',
    country: 'Mauritius',
    places: 'Flic-en-Flac · Airport',
    stay: 'No overnight stay (Departure)',
  },
],

  routeStops: [
    { label: 'Grand Baie', country: 'Mauritius', dayRange: 'Day 1 – 3', coords: [-20.0131, 57.5844] },
    { label: 'Port Louis', country: 'Mauritius', dayRange: 'Day 2', coords: [-20.1644, 57.5042] },
    { label: 'Blue Bay', country: 'Mauritius', dayRange: 'Day 3', coords: [-20.4419, 57.7017] },
    { label: 'Ile du Phare', country: 'Mauritius', dayRange: 'Day 3', coords: [-20.3928, 57.7711] },
    { label: 'Grand River South East Waterfalls', country: 'Mauritius', dayRange: 'Day 3', coords: [-20.2907, 57.7852] },
    { label: 'Ile aux Cerfs', country: 'Mauritius', dayRange: 'Day 3', coords: [-20.2722, 57.7975] },
    { label: 'Casela World of Adventures', country: 'Mauritius', dayRange: 'Day 4', coords: [-20.2911, 57.4040] },
    { label: 'Flic-en-Flac', country: 'Mauritius', dayRange: 'Day 4 – 6', coords: [-20.2798, 57.3665] },
    { label: 'Grande Riviere Noire', country: 'Mauritius', dayRange: 'Day 5', coords: [-20.3603, 57.3661] },
    { label: 'Curepipe', country: 'Mauritius', dayRange: 'Day 6', coords: [-20.3147, 57.5203] },
    { label: 'Grand Bassin', country: 'Mauritius', dayRange: 'Day 6', coords: [-20.4175, 57.4885] },
    { label: 'La Vallée des Couleurs', country: 'Mauritius', dayRange: 'Day 6', coords: [-20.4575, 57.4850] },
    { label: 'Le Morne Brabant', country: 'Mauritius', dayRange: 'Day 6', coords: [-20.4519, 57.3283] },
  ],

  routeTitle: 'Mauritius: Grand Baie to Le Morne',

  routeDescription: 'The route links the northern base at Grand Baie with the south-eastern cruise to Ile aux Cerfs, the safari and dolphin waters of the west, and the highland temples and coloured earth of the south.',

  routeNote: 'All transfers run on a private basis, with the south-eastern cruise to Ile aux Cerfs and the dolphin trip run by speed boat; the route stays entirely within Mauritius, so no border crossings apply. Stop coordinates come from public map data, as the brochure states no distances.',

  chapters: [
    {
      id: 'mauritius',
      country: 'Mauritius',
      dayRange: 'Days 1 – 7',
      image: '/travel/mauritius.jpg',
      imageAlt: 'Palm-fringed beach and turquoise lagoon at Ile aux Cerfs with speed boats at anchor',
      intro: 'Turquoise lagoons, volcanic craters and sacred temples on one island — the week opens on the north coast at Grand Baie and closes on the west at Flic-en-Flac.',
      days: [
        {
          day: 1,
          title: 'Arrival in Grand Baie',
          image:'https://images.pexels.com/photos/11043356/pexels-photo-11043356.jpeg',
          paragraphs: [
            'Arrive in Mauritius and complete immigration and the on-arrival visa procedure at the airport.',
            'Meet your driver for the private transfer to Ocean V Hotel in Grand Baie, the base for the first three nights.',
            'After lunch at a local restaurant or the hotel and some rest, the rest of the day is at leisure to settle in and take in the first views of the sea.',
            'Dinner and overnight stay at the hotel.',
          ],
          accommodation: 'Ocean V Hotel 4* or similar, Grand Baie',
          meals: 'Lunch, Dinner',
          travel: 'Airport – Ocean V Hotel, Grand Baie (private transfer)',
        },
        {
          day: 2,
          title: 'North Island and Port Louis',
          image:'https://images.pexels.com/photos/36731895/pexels-photo-36731895.jpeg',
          paragraphs: [
            'After breakfast, set out on a full-day tour of the north of the island, heading for the capital, Port Louis.',
            'Visit Champ de Mars Racecourse in Port Louis.',
            'Continue to the exotic Caudan Waterfront and stop and shop to your heart’s content.',
            'Spend the rest of the day in the bustling streets of Port Louis before the drive back to Grand Baie.',
            'Come back to the hotel for dinner and overnight stay.',
          ],
          accommodation: 'Ocean V Hotel 4* or similar, Grand Baie',
          meals: 'Breakfast, Lunch, Dinner',
          travel: 'Grand Baie – Port Louis – Grand Baie (North Island tour)',
        },
        {
          day: 3,
          title: 'Ile aux Cerfs Cruise',
          image:'https://images.pexels.com/photos/7425280/pexels-photo-7425280.jpeg',
          paragraphs: [
            'After breakfast, set off for Blue Bay on the south-east coast, where the full-day speed boat cruise to Ile aux Cerfs begins with complimentary pick-up from the hotel and a certified guide.',
            'The first stop is Blue Bay Marine Park for snorkelling over the reefs: at an average depth of 5.5 metres with crystal-clear visibility, the park holds more than 50 species of coral and fish such as damselfish, surgeonfish, butterfly fish, pipefish and trumpet fish.',
            'The cruise passes the wreck of the Dalblair, stranded on the reef at Pointe d’Esny since 1902, and calls at Ile aux Aigrettes, where a natural swimming pool teems with starfish, before reaching Ile du Phare, the rocky lighthouse island whose 1864 tower still watches over Grand Port Bay, and Île de la Passe, whose French and British defences date back two and a half centuries.',
            'A snorkelling stop follows at Îlot Flamants, a white-sand island in the middle of the lagoon, then the boat sails the canal of the Grand River South East Waterfalls, where land and sea merge, monkeys play in the riverside trees and fruit bats roost overhead.',
            'The main highlight is Ile aux Cerfs itself: pure white beaches framed by vivid turquoise water, with swimming, snorkelling and water sports at additional cost. At around noon a BBQ lunch of chicken and fish with sides, salads and garlic bread is served, with complimentary drinks, an open bar, traditional sega dance and live music, and the crew’s banane flambée to finish; a vegetarian BBQ can be arranged on request.',
            'Towards the end of the afternoon the cruise returns to Blue Bay at about 16:30 for the drive back to the hotel, in time for dinner and overnight stay.',
          ],
          accommodation: 'Ocean V Hotel 4* or similar, Grand Baie',
          meals: 'Breakfast, Lunch, Dinner',
          travel: 'Grand Baie – Blue Bay – Ile aux Cerfs – Grand Baie (speed boat cruise, two way)',
        },
        {
          day: 4,
          title: 'Casela World of Adventures',
          image:'https://images.pexels.com/photos/18069586/pexels-photo-18069586.jpeg',
          paragraphs: [
            'After breakfast, check out of Ocean V Hotel and set off for the west of the island, where the day belongs to Casela World of Adventures.',
            'The Casela Nature Park is a beautiful garden and bird sanctuary of some 25 acres in the west of the island; walk one hour through the aviary, with 1,500 species of birds to be seen.',
            'Embark the safari vehicles for a safari in the Yemen reserve, found between the mountain of Tamarin and the Trois Mamelles, where Java deer roam the grassy savannah and wild boars, hares, monkeys, mongoose and the famous Mauritian fruit bat are also seen.',
            'The view-safari adds zebras, ostriches, white rhinoceros, impalas, antelopes, kudus and wildebeest, along with giraffes, pygmy hippos, camels and llamas, the big cats kingdom, monkey kingdom, tortoise pen, a 4D cinema and toboggan rides.',
            'Check in at Anelia Resort & Spa in Flic-en-Flac for dinner and overnight stay.',
          ],
          accommodation: 'Anelia Resort & Spa 4* or similar, Flic-en-Flac',
          meals: 'Breakfast, Lunch, Dinner',
          travel: 'Grand Baie – Casela World of Adventures – Flic-en-Flac (hotel change en route)',
        },
        {
          day: 5,
          title: 'Dolphins of Riviere Noire',
          image:'https://images.pexels.com/photos/30405220/pexels-photo-30405220.jpeg',
          paragraphs: [
            'After breakfast, set out to explore the underwater world on the west coast of Mauritius on this boat tour in Grande Riviere Noire.',
            'After pickup from the hotel, ride the speed boat out to open sea and swim with dolphins in their natural habitat, using the snorkel gear provided.',
            'There is the possibility of spotting whales as well, and fresh fruit is served on board.',
            'The tour ends with a drop-off back at your hotel; dinner and overnight stay at the hotel.',
          ],
          accommodation: 'Anelia Resort & Spa 4* or similar, Flic-en-Flac',
          meals: 'Breakfast, Lunch, Dinner',
          travel: 'Flic-en-Flac – Grande Riviere Noire – Flic-en-Flac (speed boat)',
        },
        {
          day: 6,
          title: 'South Island Tour',
          image:'https://images.pexels.com/photos/34190261/pexels-photo-34190261.jpeg',
          paragraphs: [
            'After breakfast, enjoy a combo tour that strings the highland and coastal sights of the south into one hassle-free day.',
            'In Curepipe, visit a model ship factory and a diamond factory shop, then continue to Trou aux Cerfs, the crater of an extinct volcano, pausing at Mare aux Vacoas, the largest reservoir on the island, and the viewpoint over the seven waterfalls of Tamarind Falls.',
            'Proceed to Grand Bassin, the sacred lake of Mauritian Hindus and the largest Hindu temple on the island, where devotees offer fruits and incense and the 108-foot statue of Lord Shiva and Lord Durga stands above the water; the climb to the Hanuman statue on the hill rewards with views over the lake.',
            'Continue past Bassin Blanc, the crater of a dormant volcano, and drive through Plaine Champagne and the Black River Gorges to La Vallée des Couleurs Nature Park, home of the world-famous 23-coloured earth and its waterfalls. Lunch is authentic Mauritian-fusion cuisine with Chef Ganessen and his team; the park’s zip lining, quad biking and karting can be booked as add-ons.',
            'On the coast, drive the Baie du Cap road, ranked the tenth most beautiful road in the world, and climb the narrow stairs to the Maconde viewpoint before ending the day on the white-sand beach at Le Morne Brabant, the mountain whose slopes once sheltered runaway slaves.',
            'Come back to the hotel for dinner and retire for the night.',
          ],
          accommodation: 'Anelia Resort & Spa 4* or similar, Flic-en-Flac',
          meals: 'Breakfast, Lunch, Dinner',
          travel: 'Flic-en-Flac – Curepipe – Grand Bassin – La Vallée des Couleurs – Le Morne – Flic-en-Flac (South Island tour)',
        },
        {
          day: 7,
          title: 'Departure from Mauritius',
          image:'https://images.pexels.com/photos/281450/pexels-photo-281450.jpeg',
          paragraphs: [
            'After breakfast, check out of Anelia Resort & Spa, where the last three nights were spent.',
            'A private transfer takes you to the airport, in line with the package’s private airport pick-up and drop-off.',
            'Complete the airline check-in and departure formalities for the flight back to India.',
            'Depart with the week’s highlights behind you: the lagoon of Ile aux Cerfs, the safari at Casela, the dolphins of Riviere Noire and the temples of Grand Bassin.',
          ],
          accommodation: 'No overnight stay — departure day',
          meals: 'Breakfast',
          travel: 'Flic-en-Flac – Airport (private transfer)',
        },
      ],
    },
  ],

  included: [
    'Accommodation for six nights in standard rooms: three nights at Ocean V Hotel, Grand Baie, and three nights at Anelia Resort & Spa, Flic-en-Flac.',
    'Full-day North Island tour, taking in Champ de Mars Racecourse and the Caudan Waterfront.',
    'Ile aux Cerfs island tour, two way by speed boat.',
    'Full-day South Island tour with Curepipe, Trou aux Cerfs, Grand Bassin and the 23-coloured earth of La Vallée des Couleurs.',
    'All lunches and all dinners.',
    'Airport pick-up and drop-off on a private basis.',
    'All transfers.',
    'Return airfare between India and Mauritius.',
  ],

  includedNote: 'Lunch and dinner are served at the hotel or at a local restaurant according to the day plan. Airfare is claimed as included in the package overview but does not appear in the inclusions list, and Casela World of Adventures appears in the day plan without an admission line; confirm both with the operator.',

  excluded: [
    'Anything not mentioned under package inclusions.',
    'All personal expenses, optional tours and extra meals not mentioned in the inclusions.',
    'Tips, porterage, laundry and phone calls.',
    'Travel insurance.',
    'Visa on arrival (granted gratis).',
    'Surcharge applicable during certain peak dates.',
  ],

  travelInfo: [
    {
      country: 'Mauritius',
      blocks: [
        {
          icon: 'wallet',
          title: 'Money & Costs',
          body: 'The local currency is the Mauritian rupee (MUR). Cards are widely accepted in hotels, restaurants and shops, and ATMs are easy to find in towns such as Grand Baie, Port Louis and Flic-en-Flac; carry small notes for markets, taxis and tips. Service charges of 10 to 15 per cent are common in high-end restaurants, and tipping beyond that is discretionary.',
        },
        {
          icon: 'shield',
          title: 'Safety',
          body: 'Mauritius is widely regarded as a safe and politically stable destination; take the usual care of belongings in markets and city streets. Swim inside the reef, follow lifeguard flags and the crew’s instructions on boat excursions, and book the dolphin and catamaran trips with licensed operators.',
        },
        {
          icon: 'stamp',
          title: 'Entry & Exit',
          body: 'Visa is availed on arrival and is granted gratis. On arrival, complete immigration and visa formalities before meeting the private transfer to your hotel; on departure, the private transfer reaches the airport after breakfast on Day 7.',
        },
        {
          icon: 'calendar',
          title: 'Best Time to Visit',
          body: 'Mauritius is driest and most comfortable from May to December, the island’s austral winter and spring; the tour’s late-June to early-July dates fall inside this window. November to April is hotter and more humid, with the cyclone risk highest between December and March.',
        },
        {
          icon: 'heart',
          title: 'Health',
          body: 'No vaccinations are compulsory for most travellers; a yellow fever certificate is required only when arriving from an endemic country, and routine immunisations should be up to date. Dengue and chikungunya occur, so use mosquito repellent, particularly during the day, drink bottled or boiled water, and avoid bathing in rivers and freshwater lakes.',
        },
      ],
    },
  ],

  travelInfoNote: 'Travel information is provided for general guidance only and can change without notice; confirm entry requirements and health advice with official sources before booking.',

 relatedPackageIds: ['five-stans', 'ultimate-five-stans', 'silk-road-adventure'],
},
{
  slug: "azerbaijan-land-of-fire",
  title: "Azerbaijan: The Land of Fire",
  titleAccent: "The Land of Fire",
  headingBefore: "Baku to",
  headingAccent: "Sheki",
  eyebrow: "Caucasus · Culture & Heritage",
  durationDays: 6,
  nights: 5,
  countries: 1,
  price: 89900, // market-based estimate from comparable 6-day Azerbaijan departures (report §2); confirm with pricing
  priceNote: "Optional experiences named in the day notes are charged separately in US dollars.",
  bestTime: "Apr–Jun · Sep–Oct",
  heroImage: "https://images.pexels.com/photos/41386838/pexels-photo-41386838.jpeg",
  heroAlt: "The Flame Towers glowing over Baku at dusk",
  overview: [
    "Begin and end in Baku, the capital that gives Azerbaijan its name as the Land of Fire, on a six-day, five-night loop that also takes in Gabala and Sheki before a late-night IndiGo flight back to New Delhi.",
    "The first three days stay in Baku, for the Zoroastrian fire temple of Ateshgah and the burning slope of Yanar Dag, and for the petroglyph fields of Gobustan and the mud volcanoes that give the country first place in the world for their number.",
    "Day four turns towards the Caucasus foothills for Gabala, with the Tufandag ropeway, the Seven Beauties waterfall and Lake Nohur, before Sheki closes the route with its 1762 Khan's Palace, the first-century Albanian church at Kish and the great caravanserais.",
    "Private transfers, small-group excursions, entrance fees, overseas insurance and the visit visa are included throughout; only the optional extras listed in the day notes are paid separately.",
  ],
  highlights: [
    { icon: "days", value: "6 Days", label: "Compact journey", note: "One continuous route from Baku to Sheki and back" },
    { icon: "countries", value: "1 Country", label: "Azerbaijan", note: "The Land of Fire on the Caspian shore" },
    { icon: "cities", value: "3 Cities", label: "Baku · Gabala · Sheki", note: "Capital, mountain town and Silk Road stage" },
    { icon: "mountain", value: "Tufandag Ropeway", label: "Caucasus mountain views", note: "Mountain air and wide views over Gabala" },
    { icon: "heritage", value: "6,000 Petroglyphs", label: "Gobustan rock art", note: "Carvings dating back 5,000–20,000 years" },
    { icon: "yurt", value: "Sheki Caravanserais", label: "Silk Road traditions", note: "18th–19th century caravanserais and the 1762 Khan's Palace" },
  ],
  summary: [
  {
    days: '1',
    country: 'Azerbaijan',
    places: 'Airport · Baku',
    stay: 'Hotel Wyndham, Baku',
  },
  {
    days: '2',
    country: 'Azerbaijan',
    places: 'Ateshgah · Yanar Dag · Baku',
    stay: 'Hotel Wyndham, Baku',
  },
  {
    days: '3',
    country: 'Azerbaijan',
    places: 'Bibi Heybat Mosque · Gobustan State Preserve · Mud Volcanoes · Baku',
    stay: 'Hotel Wyndham, Baku',
  },
  {
    days: '4',
    country: 'Azerbaijan',
    places: 'Juma Mosque · Tufandag · Seven Beauties Waterfall · Lake Nohur · Kabalaka · Gabala',
    stay: 'Gabala Garden Hotel, Gabala',
  },
  {
    days: '5',
    country: 'Azerbaijan',
    places: 'Church of Kish · Sheki Khan\'s Palace · Karvansaray Complex · Sheki',
    stay: 'Sheki Palace Hotel, Sheki',
  },
  {
    days: '6',
    country: 'Azerbaijan',
    places: 'Ichari Shahar · Baku Boulevard · Flame Towers · Maiden Tower · Airport',
    stay: 'No overnight stay (Departure)',
  },
],
  routeStops: [
  { label: "Baku (Arrival)", country: "Azerbaijan", dayRange: "Day 1", coords: [40.4675, 50.0467] }, // Heydar Aliyev Airport
  { label: "Ateshgah", country: "Azerbaijan", dayRange: "Day 2", coords: [40.4093, 50.0052] },
  { label: "Yanar Dag", country: "Azerbaijan", dayRange: "Day 2", coords: [40.5018, 49.8913] },
  { label: "Gobustan", country: "Azerbaijan", dayRange: "Day 3", coords: [40.1100, 49.3811] },
  { label: "Gabala", country: "Azerbaijan", dayRange: "Day 4", coords: [40.9814, 47.8458] },
  { label: "Sheki", country: "Azerbaijan", dayRange: "Day 5", coords: [41.1919, 47.1706] },
  { label: "Baku (Old City)", country: "Azerbaijan", dayRange: "Day 6", coords: [40.3661, 49.8372] }, // Ichari Shahar
],
  routeTitle: "Baku – Gabala – Sheki – Baku",
  routeDescription: "A loop from the Caspian capital into the Caucasus foothills and the Khan's town of Sheki, returning to Baku for a late-night flight to New Delhi.",
  routeNote: "All legs run by private vehicle and there are no border crossings on this route. Map data © OpenStreetMap contributors.",
  chapters: [
    {
      id: "azerbaijan",
      country: "Azerbaijan",
      dayRange: "Days 1 – 6",
      image: "/travel/azerbaijan.jpg",
      imageAlt: "Painted palace walls and five-hundred-year-old plane trees at Sheki Khan's Palace",
      intro: "Eternal flames, petroglyph galleries and Silk Road caravanserais — the journey sweeps from Baku's Caspian boulevards into the Caucasus foothills of Gabala and the Khan's town of Sheki.",
      days: [
        {
          day: 1,
          title: "Arrive in Baku",
          image:'https://images.pexels.com/photos/19998483/pexels-photo-19998483.jpeg',
          paragraphs: [
            "Arrive in Baku, welcomed as the Land of Fire, where a driver meets the flight for the private transfer to your hotel.",
            "Check in at the hotel (standard check-in time is approximately 1400 hrs) and spend the rest of the day at leisure.",
            "In the evening, choose between an optional dinner at an Indian restaurant with transfers (USD 15 per person) or a private panoramic night city tour taking in Highland Park, the Boulevard area, the Carpet Museum, the Hyder Aliyev Centre and Crystal Hall (USD 30 per person).",
            "Overnight at Hotel Wyndham or similar in Baku.",
          ],
          accommodation: "Hotel Wyndham 4* or similar, Baku",
          meals: "None",
          travel: "Private airport pick-up and hotel transfer in Baku",
        },
        {
          day: 2,
          title: "Ateshgah and Yanar Dag",
           image:'https://images.pexels.com/photos/39824928/pexels-photo-39824928.jpeg',
          paragraphs: [
            "After breakfast, proceed on a private tour to the ancient Zoroastrian temple of Ateshgah in the suburb of Surakhany, approximately 30 km from central Baku.",
            "The guide explains the history of the temple and the unique natural phenomenon of the burning natural gas outlets that make the site an authentic Azerbaijani exotic landmark; entrance is included.",
            "Continue to Yanar Dag, the Burning Mountain, a hillside not far from Ateshgah where natural gas has burned on the slope from ancient times and the country's most famous eternal flame draws visitors; entrance is included.",
            "Optional extras here are a motor ride at Yanar Dag (USD 35 per person), entry to the Hyder Aliyev Centre (USD 15 per person), a 57,500-square-metre complex designed by Zaha Hadid, and the vintage car museum at Hyder Aliyev (USD 15 per person).",
            "Return to the hotel for a second night in Baku.",
          ],
          accommodation: "Hotel Wyndham 4* or similar, Baku",
          meals: "Breakfast",
          travel: "Baku – Ateshgah – Yanar Dag – Baku by private vehicle (Ateshgah approximately 30 km from the city centre)",
        },
        {
          day: 3,
          title: "Gobustan and Mud Volcanoes",
           image:'https://images.pexels.com/photos/16005982/pexels-photo-16005982.jpeg',
          paragraphs: [
            "After breakfast, join the Gobustan and mud volcano excursion, one of the most popular half-day tours from Baku.",
            "On the way, pass the Bibi Heybat Mosque, a view of Sixov Beach, old oil pumps, dazzling seascapes and intriguing semi-deserts.",
            "At the Gobustan State Preserve, home to more than 6,000 cave paintings, the museum (entrance included) displays ancient human bones and work tools from the Mesolithic period before you continue to the open-air rock gallery.",
            "The petroglyphs, carved between 5,000 and 20,000 years ago, show early man, animals, hunters, ritual dances, bulls, camel caravans and depictions of the sun and heavens, and form one of the largest known concentrations of rock art in the world.",
            "Continue to the mud volcanoes (entrance included); Azerbaijan keeps first place in the world for their number, with around 300 at the shore, in the sea and on islands, seen here from very close distance.",
            "Return to the hotel for the night in Baku.",
          ],
          accommodation: "Hotel Wyndham 4* or similar, Baku",
          meals: "Breakfast",
          travel: "Baku – Gobustan – mud volcanoes – Baku by private vehicle",
        },
        {
          day: 4,
          title: "Baku to Gabala",
           image:'https://images.pexels.com/photos/31179999/pexels-photo-31179999.jpeg',
          paragraphs: [
            "Depart early after breakfast, leaving Baku for Gabala with a stop at the historical Juma Mosque on the way.",
            "The Gabala tour starts with a panoramic view of the city before the Tufandag summer-winter tourist complex ropeway lifts you into the fresh breeze of the Caucasus Mountains and its views over the city.",
            "The surrounding area adds the Seven Beauties waterfall and Lake Nohur to the day.",
            "Close to the city, visit the ruins of ancient Kabalaka (Chuhur Gabala), about 15 km from the centre; mentioned in historical sources of the 1st century, the town served for 600 years as the capital of Caucasian Albania (entrance included).",
            "Transfer to the hotel in Gabala for the night.",
          ],
          accommodation: "Gabala Garden Hotel 4* or similar, Gabala",
          meals: "Breakfast",
          travel: "Baku – Gabala by private vehicle, with en-route stops",
        },
        {
          day: 5,
          title: "Gabala to Sheki",
           image:'https://images.pexels.com/photos/36883281/pexels-photo-36883281.jpeg',
          paragraphs: [
            "After an early breakfast, check out and depart Gabala for Sheki.",
            "Visit Sheki Khan's Palace, built in 1762 as the summer residence of the Khan of Sheki: no nails or glues were used in its construction, every wall inside carries paintings with their own philosophical meaning, and two 500-year-old plane trees stand in the garden (entrance included).",
            "On the way, stop at the Church of Kish, the first Albanian church in the Caucasus, dating to the 1st century AD and now a well-presented trilingual museum on mysterious Caucasian Albania.",
            "End at the Karvansaray historical complex, the Yukhari (Upper) and Ashaghi (Lower) caravanserais of the 18th–19th centuries; the Lower caravanserai covers 8,000 square metres, roughly 55 by 85 metres, around a pool at the centre of its yard.",
            "Transfer to the hotel in Sheki for the night.",
          ],
          accommodation: "Sheki Palace Hotel 3* or similar, Sheki",
          meals: "Breakfast",
          travel: "Gabala – Sheki by private vehicle, with en-route stops",
        },
        {
          day: 6,
          title: "Baku City Tour and Departure",
           image:'https://images.pexels.com/photos/21772208/pexels-photo-21772208.jpeg',
          paragraphs: [
            "After breakfast, check out and transfer back to Baku (Hotel Wyndham or similar).",
            "Proceed on a private half-day city tour through Ichari Shahar, the old part of Baku, and the modern seaside boulevards, uphill parks and buildings, tracing the city from its establishment in the 5th century through the Soviet era to independence.",
            "Ride the Baku Funicular (entrance included) for a glimpse of the city from the hills, and see Martyrs Lane, the Flame Towers and Daghustu Park.",
            "Continue with the Baku Ferris Wheel on Baku Boulevard (entrance included), a 60-metre wheel with 30 cabins, then Little Venice, the Carpet Museum, Fountain Square, the Museum of Miniature Books, the Palace of the Shirvanshahs and the Maiden Tower, the symbol of Baku.",
            "An hour-long lunch break is taken before Baku Boulevard, with time to rest and enjoy national dishes.",
            "Late at night, fly out from Baku to New Delhi with IndiGo; there is no overnight stay tonight.",
          ],
          accommodation: "No overnight stay — departure day",
          meals: "Breakfast",
          travel: "Sheki – Baku by private vehicle; Baku – New Delhi (flight, IndiGo, late-night departure)",
        },
      ],
    },
  ],
  included: [
    "Daily breakfast on all days except Day 1.",
    "Accommodation in all the stays mentioned in the itinerary.",
    "Private airport transfers in new-model vehicles.",
    "Entrance fees to museums and all sightseeing mentioned in the itinerary.",
    "Daily excursions as per the itinerary, on a small-group basis.",
    "Overseas travel insurance, applicable up to 60 years of age only.",
    "Azerbaijan visit visa.",
  ],
  includedNote: "Optional experiences named in the day notes are priced in US dollars and are not part of the package cost.",
  excluded: [
    "Lunches and dinners unless expressly mentioned in the itinerary.",
    "Optional experiences and their entrances, as priced in the day notes.",
    "Overseas travel insurance for travellers above 60 years of age.",
    "Porterage at hotels and airports.",
    "Tips for guides, drivers and hotel staff.",
    "Personal expenses such as souvenirs, laundry and telephone calls.",
    "Anything not specifically listed in the inclusions.",
  ],
  travelInfo: [
    {
      country: "Azerbaijan",
      blocks: [
        { icon: "wallet", title: "Money & Costs", body: "Azerbaijan's currency is the manat (AZN), pegged at about 1.70 to the US dollar; cards are widely accepted and ATMs are easy to find in Baku, with some cash useful for the stops in Gabala and Sheki. Optional experiences are quoted in US dollars: dinner at an Indian restaurant with transfers USD 15, a private panoramic night city tour USD 30, a motor ride at Yanar Dag USD 35, and entry to the Hyder Aliyev Centre or the vintage car museum there USD 15 each." },
        { icon: "shield", title: "Safety", body: "Azerbaijan is generally a safe destination for visitors, with violent crime rare and a visible police presence in Baku; take the usual care of belongings in crowded places, use licensed taxis or ride-hailing apps, and keep the emergency police number 102 to hand." },
        { icon: "stamp", title: "Entry & Exit", body: "The Azerbaijan visit visa is included in the package, with entry visa assistance provided before travel; the standard e-visa is issued within three working days, with an urgent three-hour option available. The journey ends with a late-night IndiGo flight from Baku to New Delhi." },
        { icon: "calendar", title: "Best Time to Visit", body: "The most comfortable windows are April to June and September to October, when the weather suits sightseeing in Baku and the Caucasus foothills; the source itinerary notes that Gobustan half-day tours run all year long." },
        { icon: "heart", title: "Health", body: "No vaccination certificates are required to enter Azerbaijan; hepatitis A is the vaccination most commonly recommended for travellers, and current health guidance should be checked a few weeks before departure. Overseas travel insurance is included and applies to the up-to-60 age group only." },
      ],
    },
  ],
  travelInfoNote: "Entry rules, visa requirements and health advisories change from time to time and should be reconfirmed before departure.",
  // Slot 1 is verified against the lock's reference implementation. Slugs 2 and 3 are
  // 【VERIFY: suggested slugs, replace with actual TRAVEL_ITINERARIES entries before publish】.
  relatedPackageIds: ['five-stans', 'ultimate-five-stans', 'silk-road-adventure'],
},
{
 slug:'dubai-abu-dhabi',
  title: 'Dubai & Abu Dhabi: A Journey Through the UAE',
  titleAccent: 'Dubai & Abu Dhabi',
  headingBefore: 'Dubai &',
  headingAccent: 'Abu Dhabi',
  eyebrow: 'Middle East · Culture & Modern Wonders',
  durationDays: 5,
  nights: 4,
  countries: 1,
  price:200000,
  priceNote: 'Pricing is not provided in the supplied itinerary. Please confirm the per-person package price, season, room category and availability with the tour operator before publishing.',
  bestTime: 'Nov–Mar · Oct–Apr',
  heroImage: 'https://images.pexels.com/photos/3787839/pexels-photo-3787839.jpeg',
  heroAlt: 'Dubai desert landscape with traditional Arabian camels and the modern city skyline',

  overview: [
    'This five-day journey explores the contrasting experiences of the United Arab Emirates, combining the cultural landmarks of Abu Dhabi with the architectural wonders, shopping destinations and desert adventures of Dubai. The programme includes four nights of accommodation at Palm Beach Hotel Bur Dubai or a similar property.',
    'The journey begins in Abu Dhabi with a city tour covering the magnificent Sheikh Zayed Grand Mosque, Louvre Museum photo stop, Abu Dhabi Corniche, Emirates Palace, Etihad Towers and Founders Memorial, followed by a visit to the beautiful BAPS Hindu Mandir.',
    'The route then moves through Dubai’s iconic attractions, including Burj Al Arab, Jumeirah Beach, Palm Jumeirah, Atlantis The Palm, Museum of the Future, Dubai Frame and the observation deck of Burj Khalifa. The experience continues with an adventurous desert safari featuring dune bashing, camel rides, cultural performances and a BBQ dinner.',
    'Miracle Garden, Dubai Mall, the spectacular Fountain Show, Global Village and a traditional Dhow Cruise along Dubai Marina complete the programme, bringing together modern architecture, Arabian hospitality, cultural experiences and memorable city views before departure for India.'
  ],

  highlights: [
    {
      icon: 'days',
      value: '5 Days',
      label: 'Well-paced journey',
      note: 'Four nights of accommodation with sightseeing and transfers',
    },
    {
      icon: 'countries',
      value: '1 Country',
      label: 'Single-country journey',
      note: 'Explore Dubai and Abu Dhabi in the United Arab Emirates',
    },
    {
      icon: 'cities',
      value: '2 Cities',
      label: 'City destinations',
      note: 'Dubai · Abu Dhabi',
    },
    {
      icon: 'heritage',
      value: 'Iconic Landmarks',
      label: 'Modern wonders',
      note: 'Burj Khalifa · Dubai Frame · Burj Al Arab · Museum of the Future',
    },
    {
      icon: 'mountain',
      value: 'Desert Safari',
      label: 'Arabian adventures',
      note: 'Dune bashing · Camel rides · Sandboarding · BBQ dinner',
    },
    {
      icon: 'yurt',
      value: 'Cultural Experiences',
      label: 'Culture up close',
      note: 'Sheikh Zayed Grand Mosque · BAPS Temple · Global Village · Dhow Cruise',
    },
  ],

  summary: [
    {
      days: '1',
      country: 'United Arab Emirates',
      places: 'Abu Dhabi · Sheikh Zayed Grand Mosque · Louvre Museum · BAPS Hindu Mandir',
      stay: 'Palm Beach Hotel Bur Dubai or similar, Dubai',
    },
    {
      days: '2',
      country: 'United Arab Emirates',
      places: 'Dubai City Tour · Burj Al Arab · Jumeirah Beach · Palm Jumeirah · Dubai Frame · Burj Khalifa',
      stay: 'Palm Beach Hotel Bur Dubai or similar, Dubai',
    },
    {
      days: '3',
      country: 'United Arab Emirates',
      places: 'Dubai · Red Dunes · Desert Safari · BBQ Dinner',
      stay: 'Palm Beach Hotel Bur Dubai or similar, Dubai',
    },
    {
      days: '4',
      country: 'United Arab Emirates',
      places: 'Miracle Garden · Dubai Mall · Global Village · Dubai Marina Dhow Cruise',
      stay: 'Palm Beach Hotel Bur Dubai or similar, Dubai',
    },
    {
      days: '5',
      country: 'United Arab Emirates',
      places: 'Dubai · Shopping · Departure for India',
      stay: 'No overnight stay — departure day',
    },
  ],

  // Coordinates: public geographical reference points; verify before publishing.
  routeStops: [
    { label: 'Abu Dhabi', country: 'United Arab Emirates', dayRange: 'Day 1', coords: [24.4539, 54.3773] },
    { label: 'Sheikh Zayed Grand Mosque', country: 'United Arab Emirates', dayRange: 'Day 1', coords: [24.4128, 54.4749] },
    { label: 'BAPS Hindu Mandir', country: 'United Arab Emirates', dayRange: 'Day 1', coords: [24.3743, 54.5365] },
    { label: 'Dubai', country: 'United Arab Emirates', dayRange: 'Day 1 – 5', coords: [25.2048, 55.2708] },
    { label: 'Burj Khalifa', country: 'United Arab Emirates', dayRange: 'Day 2', coords: [25.1972, 55.2744] },
    { label: 'Dubai Red Dunes', country: 'United Arab Emirates', dayRange: 'Day 3', coords: [24.8620, 55.6010] },
    { label: 'Dubai Miracle Garden', country: 'United Arab Emirates', dayRange: 'Day 4', coords: [25.0600, 55.2440] },
    { label: 'Dubai Marina', country: 'United Arab Emirates', dayRange: 'Day 4', coords: [25.0805, 55.1403] },
  ],

  routeTitle: 'Dubai & Abu Dhabi: Exploring the UAE',
  routeDescription:
    'From the grand architecture of Abu Dhabi’s Sheikh Zayed Grand Mosque and BAPS Hindu Mandir to Dubai’s spectacular skyline, golden desert dunes and waterfront attractions, this journey brings together the cultural heritage and modern lifestyle of the United Arab Emirates.',
  routeNote:
    'The journey begins with Abu Dhabi sightseeing and continues to Dubai, where the remaining sightseeing, shopping and desert experiences are arranged. Road transfer durations depend on traffic conditions, sightseeing schedules and pickup locations. The Dhow Cruise takes place along Dubai Marina. Map data © OpenStreetMap contributors.',

  chapters: [
    {
      id: 'uae',
      country: 'United Arab Emirates',
      dayRange: 'Days 1 – 5',
      image: '/travel/dubai.jpg',
      imageAlt: 'Dubai skyline featuring Burj Khalifa and the surrounding modern architecture',
      intro: 'Magnificent mosques, futuristic skylines, golden desert dunes and Arabian hospitality — discover the contrasting experiences of Dubai and Abu Dhabi.',
      days: [
        {
          day: 1,
          title: 'Arrival in Abu Dhabi and City Tour',
          image: 'https://images.pexels.com/photos/7252277/pexels-photo-7252277.jpeg',
          paragraphs: [
            'Arrive at Abu Dhabi International Airport, where you will be welcomed and picked up by the local transfer team. After a quick freshen-up, get ready to begin your exploration of the capital of the United Arab Emirates.',
            'Set out on the Abu Dhabi city tour, starting with the magnificent Sheikh Zayed Grand Mosque, the largest mosque in the country and an architectural symbol of religious harmony, tolerance and diversity. Admire its grand white marble architecture, the largest hand-knotted carpet and beautiful Swarovski crystal chandeliers.',
            'Continue towards Saadiyat Island for a photo stop at the Louvre Abu Dhabi, one of the region’s most remarkable cultural landmarks. Enjoy the striking exterior architecture before driving along the scenic Abu Dhabi Corniche, with views of the city’s impressive waterfront and skyscrapers.',
            'Take memorable photographs of Emirates Palace and Etihad Towers before visiting the Founders Memorial, a cultural attraction dedicated to the life, legacy and values of the UAE’s founding father. Explore its artistic installations, stories and multimedia experiences before continuing to the beautiful BAPS Hindu Mandir.',
            'Spend approximately an hour at the BAPS Hindu Mandir, admiring its intricate stone carvings, traditional architecture and peaceful spiritual atmosphere. After completing the sightseeing programme, enjoy the drive back to Dubai and check in at your hotel.',
          ],
          accommodation: 'Palm Beach Hotel Bur Dubai or similar, Dubai',
          meals: 'As per arrival arrangements — not specified in the PDF',
          travel: 'Abu Dhabi Airport – Abu Dhabi sightseeing – BAPS Hindu Mandir – Dubai (road transfers)',
        },
        {
          day: 2,
          title: 'Dubai City Tour and Burj Khalifa',
          image: 'https://images.pexels.com/photos/1470502/pexels-photo-1470502.jpeg',
          paragraphs: [
            'After breakfast at the hotel, set out to discover the spectacular city of Dubai on a guided city tour. Begin with a photo stop at Burj Al Arab, the iconic sail-shaped luxury hotel situated on an artificial island, followed by a visit to the beautiful white sands of Jumeirah Beach.',
            'Continue along the famous Sheikh Zayed Road, the city’s major highway lined with impressive skyscrapers and modern developments. Pass by the Dubai Frame, an architectural landmark located in Zabeel Park, and enjoy a ride on the Palm Monorail, offering a distinctive view of the Palm Jumeirah.',
            'Take a photo stop at Atlantis The Palm, the iconic luxury resort situated on the artificial island, before continuing towards the Museum of the Future. Admire its distinctive architecture and capture photographs of one of Dubai’s most recognisable modern landmarks.',
            'Enjoy lunch at a local restaurant before resuming the sightseeing programme at the Dubai Frame. Explore its 150-metre-high observation deck, offering panoramic views of both historic and modern Dubai. Walk across the transparent glass floor, discover interactive displays and learn about the city’s transformation through multimedia presentations.',
            'Later, visit Burj Khalifa and head to its 124th-floor observation deck during non-prime hours. Enjoy breathtaking views of Dubai’s skyline from one of the world’s tallest buildings. After sightseeing, enjoy dinner at a local restaurant before returning to the hotel.',
          ],
          accommodation: 'Palm Beach Hotel Bur Dubai or similar, Dubai',
          meals: 'Breakfast, lunch and dinner',
          travel: 'Dubai city sightseeing – Palm Monorail – Dubai Frame – Burj Khalifa (road transfers and sightseeing)',
        },
        {
          day: 3,
          title: 'Dubai Desert Safari and BBQ Dinner',
          image: 'https://images.pexels.com/photos/1001435/pexels-photo-1001435.jpeg',
          paragraphs: [
            'After breakfast at the hotel, enjoy a relaxed morning at leisure. Spend the first half of the day exploring the nearby shopping areas, browsing local stores or simply enjoying some personal time in Dubai.',
            'Later, enjoy a delicious lunch at an Indian restaurant before preparing for the evening’s exciting desert adventure. Get ready to experience the beautiful landscape of Dubai’s famous Red Dunes.',
            'In the evening, embark on an unforgettable Dubai Desert Safari, where adventure and traditional Arabian hospitality come together. Experience an exhilarating 4x4 dune-bashing adventure led by skilled drivers as you travel across the golden desert sands and towering dunes.',
            'Continue your desert experience with a selection of exciting activities, including camel rides, quad biking, sand buggy rides and sandboarding. These optional and adventure-filled experiences offer an opportunity to discover the desert from different perspectives and capture memorable photographs.',
            'As the sun sets, settle into a traditional desert camp and enjoy an evening of cultural entertainment. Watch mesmerising belly dance performances, spectacular fire shows and traditional Tanura performances under the open desert sky. The experience concludes with a delicious BBQ dinner before returning to your hotel.',
          ],
          accommodation: 'Palm Beach Hotel Bur Dubai or similar, Dubai',
          meals: 'Breakfast, lunch and BBQ dinner',
          travel: 'Dubai – Dubai Red Dunes – Desert Safari Camp – Dubai (4x4 desert transfers)',
        },
        {
          day: 4,
          title: 'Dubai Shopping, Miracle Garden and Dhow Cruise',
          image: 'https://images.pexels.com/photos/1697076/pexels-photo-1697076.jpeg',
          paragraphs: [
            'After breakfast, enjoy the first half of the day at leisure, giving you time for shopping and personal exploration. Later, enjoy lunch at a local Indian restaurant before heading out to explore more of Dubai’s popular attractions.',
            'Begin with a visit to Dubai Miracle Garden, a spectacular natural flower garden featuring millions of colourful flowers arranged into impressive arches, themed displays and creative floral installations. Continue towards Dubai Mall, one of the world’s largest shopping and entertainment destinations, offering an extensive collection of international brands, restaurants and attractions.',
            'Take a photo stop at the Dubai Aquarium before visiting Burj Khalifa. Head to its 124th-floor observation deck and enjoy breathtaking views of the city from above. Later, witness the magnificent Dubai Fountain Show at the Dubai Mall, where music, lights and dancing water create a spectacular evening experience.',
            'Continue to Global Village, one of Dubai’s most popular seasonal attractions, bringing together cultures from around the world. Explore its international pavilions, traditional handicrafts, shopping areas, food stalls and cultural performances, offering a wonderful opportunity to discover different countries and traditions in one destination.',
            'Later, head to Dubai Marina for a traditional Dhow Cruise dinner. Board a beautifully decorated wooden dhow and enjoy stunning views of the illuminated waterfront, luxury residences and modern skyscrapers, including the Marina Torch and Cayan Tower. Savour an international and traditional Arabian buffet while enjoying onboard music and entertainment, creating a memorable evening along the marina.',
          ],
          accommodation: 'Palm Beach Hotel Bur Dubai or similar, Dubai',
          meals: 'Breakfast, lunch and Dhow Cruise dinner',
          travel: 'Dubai – Miracle Garden – Dubai Mall – Global Village – Dubai Marina (road transfers and Dhow Cruise)',
        },
        {
          day: 5,
          title: 'Departure from Dubai to India',
          image: 'https://images.pexels.com/photos/2026324/pexels-photo-2026324.jpeg',
          paragraphs: [
            'After breakfast at the hotel, enjoy some final time for shopping and personal exploration in Dubai. Make the most of your remaining hours browsing the city’s shopping destinations and picking up souvenirs to remember your journey.',
            'Later, enjoy lunch at an Indian restaurant before returning to the hotel to collect your belongings and complete the checkout formalities.',
            'Proceed towards the Dubai International Airport with your scheduled airport transfer, arriving in good time for your onward flight to India.',
            'Your five-day journey through the United Arab Emirates comes to an end, leaving you with wonderful memories of Abu Dhabi’s architectural landmarks, Dubai’s spectacular skyline, exciting desert adventures and unforgettable Arabian experiences.',
          ],
          accommodation: 'No overnight stay — departure day',
          meals: 'Breakfast and lunch',
          travel: 'Dubai hotel – Dubai International Airport (airport transfer)',
        },
      ],
    },
  ],

  included: [
    'Accommodation for 4 nights at Palm Beach Hotel Bur Dubai or a similar hotel, with daily breakfast.',
    '29-day tourist visa for the United Arab Emirates.',
    'Dinner during the traditional Dhow Cruise experience.',
    'Airport – hotel – airport transfers on a seat-in-coach (SIC) basis.',
    'All transfers and sightseeing mentioned in the itinerary, including applicable entrance tickets as specified in the package.',
    'Half-day Dubai City Tour on a seat-in-coach (SIC) basis.',
    'Dubai Desert Safari with BBQ dinner, belly dance and traditional Tanura show.',
  ],

  includedNote:
    'Inclusions are based on the supplied Dubai–Abu Dhabi itinerary. The package mentions a 29-day tourist visa, four nights of accommodation, SIC transfers, sightseeing and applicable entrance tickets. Confirm the exact attractions, entrance tickets, meal arrangements and activity availability with the operator before booking.',

  excluded: [
    'Tips and gratuities for tour guides and drivers.',
    'Anything not specifically mentioned under the cost inclusions.',
    'Pre-tour and post-tour services and associated costs.',
    'Personal expenses such as minibar and refrigerator usage, laundry services, telephone calls, camera fees, tips and other individual expenses.',
    'Hotel promotional rates are not valid during blackout periods, surcharge dates or hotel stop-sale periods.',
    'Tourism tax, if applicable.',
  ],

  travelInfo: [
    {
      country: 'United Arab Emirates',
      blocks: [
        {
          icon: 'wallet',
          title: 'Money & Costs',
          body: 'The official currency of the United Arab Emirates is the UAE Dirham (AED). Credit and debit cards are widely accepted across Dubai and Abu Dhabi, while cash is useful for traditional markets, smaller shops and certain local purchases. ATMs are readily available in shopping malls, hotels and commercial areas. Keep some additional money aside for personal shopping, optional activities, refreshments and expenses not covered by the tour package.',
        },
        {
          icon: 'shield',
          title: 'Safety',
          body: 'The United Arab Emirates is a popular destination for international travellers, with well-developed tourist facilities, modern infrastructure and organised public spaces. Visitors should follow local laws and cultural guidelines, dress respectfully when visiting religious places and avoid photographing individuals without permission. Keep personal belongings secure in crowded areas and follow the instructions of authorised guides and activity operators, particularly during desert safari experiences.',
        },
        {
          icon: 'stamp',
          title: 'Entry & Exit',
          body: 'Indian passport holders generally require an appropriate UAE tourist visa before travelling, subject to current immigration requirements and eligibility. The supplied package includes a 29-day tourist visa. Ensure your passport meets the validity requirements applicable on your travel date and carry confirmed flight tickets, hotel details, visa documentation and travel itinerary. Final entry permission remains subject to UAE immigration authorities.',
        },
        {
          icon: 'calendar',
          title: 'Best Time to Visit',
          body: 'The most comfortable period to explore Dubai and Abu Dhabi is generally from November to March, when temperatures are relatively pleasant for outdoor sightseeing, beach visits and desert activities. October and April can also be suitable for travel, although daytime temperatures may be higher. Summer months are particularly hot, so visitors should plan outdoor activities carefully and stay hydrated.',
        },
        {
          icon: 'heart',
          title: 'Health',
          body: 'Travellers should carry essential personal medication, stay hydrated and use sunscreen, sunglasses and suitable clothing during outdoor sightseeing. The desert climate can be particularly hot, especially during the summer months. Medical facilities are well developed in major cities, although treatment can be expensive without suitable travel insurance. Comprehensive travel insurance is recommended for medical emergencies and unexpected travel disruptions.',
        },
      ],
    },
  ],

  travelInfoNote:
    'The travel information above is provided for general guidance. Visa eligibility, passport validity, entry regulations, weather conditions and local requirements should be reconfirmed through official UAE sources and the tour operator before departure.',

    relatedPackageIds: ['five-stans', 'ultimate-five-stans', 'silk-road-adventure'],

},
{
  slug: 'bali',
  title: 'Bali: Dream, Discover & Explore',
  titleAccent: 'Bali',
  headingBefore: 'Explore',
  headingAccent: 'Bali',
  eyebrow: 'Indonesia · Island Escape & Adventure',
  durationDays: 8,
  nights: 7,
  countries: 1,
  price: 300000,
  priceNote: 'Package price not mentioned in the supplied PDF. Contact us for current pricing and availability.',
  bestTime: 'Apr–Oct · May–Sep',
  heroImage: 'https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg',
  heroAlt: 'Beautiful tropical Bali coastline with turquoise water and lush green surroundings',

  overview: [
    'Dream, discover and explore Bali on an eight-day journey through one of Indonesia’s most beautiful islands. Known for its pristine beaches, lush green hills, volcanic landscapes, rice terraces, dense forests and spiritual heritage, Bali offers a wonderful combination of natural beauty, cultural experiences and adventure.',
    'Begin your journey with a warm welcome at Denpasar Airport, followed by a relaxing stay in Kuta and an evening visit to the iconic Tanah Lot Temple. Experience the excitement of Tanjung Benoa water sports, explore GWK Cultural Park and witness the spectacular Kecak fire dance during an Uluwatu Temple sunset tour.',
    'Discover the natural beauty of North Bali through waterfalls, traditional markets, beautiful temples and scenic mountain landscapes. Continue towards Kintamani and Lake Batur, followed by the famous Monkey Forest. Explore the breathtaking sunrise viewpoint at Lahangan Sweet, the iconic Lempuyang Gate of Heaven and the peaceful water gardens of Tirta Gangga.',
    'The journey continues through Ubud with a visit to the enchanting Tukad Cepung Waterfall, the sacred Tirta Empul Temple, Sari Timbul and the thrilling Bali Swing. With seven nights across Kuta, Candidasa and Ubud, this experience brings together Bali’s cultural heritage, natural wonders, exciting activities and memorable island hospitality.'
  ],

  highlights: [
    {
      icon: 'days',
      value: '8 Days',
      label: 'Island exploration',
      note: 'Seven nights of accommodation across three Bali destinations',
    },
    {
      icon: 'countries',
      value: '1 Country',
      label: 'Island destination',
      note: 'Explore Bali in Indonesia',
    },
    {
      icon: 'cities',
      value: '3 Areas',
      label: 'Distinct experiences',
      note: 'Kuta · Candidasa · Ubud',
    },
    {
      icon: 'heritage',
      value: 'Cultural Heritage',
      label: 'Sacred landmarks',
      note: 'Tanah Lot · Uluwatu · Lempuyang · Tirta Empul',
    },
    {
      icon: 'mountain',
      value: 'Natural Wonders',
      label: 'Scenic landscapes',
      note: 'Waterfalls · Lake Batur · Rice terraces · Mountain views',
    },
    {
      icon: 'yurt',
      value: 'Island Adventures',
      label: 'Exciting activities',
      note: 'Water sports · Bali Swing · Kecak Fire Dance · Rafting',
    },
  ],

  summary: [
    {
      days: '1',
      country: 'Indonesia',
      places: 'Denpasar Airport · Bali · Tanah Lot Temple',
      stay: 'Bali Dynasty Resort Kuta or similar',
    },
    {
      days: '2',
      country: 'Indonesia',
      places: 'Tanjung Benoa · Water Sports · GWK Cultural Park · Tanah Barak · Uluwatu Temple · Kecak Fire Dance',
      stay: 'Bali Dynasty Resort Kuta or similar',
    },
    {
      days: '3',
      country: 'Indonesia',
      places: 'North Bali · Lekeleke Waterfall · Bedugul Market · Ulun Danu Beratan Temple · Handara Gate · Gitgit Waterfall · Banjar Village Hot Spring',
      stay: 'Bali Dynasty Resort Kuta or similar',
    },
    {
      days: '4',
      country: 'Indonesia',
      places: 'Kintamani Volcano · Lake Batur · Local Markets · Coffee Shops · Monkey Forest',
      stay: 'Nirwana Beach & Resort Candidasa or similar',
    },
    {
      days: '5',
      country: 'Indonesia',
      places: 'Candidasa · Lahangan Sweet · Amed Beach · Lempuyang Temple · Tirta Gangga',
      stay: 'Nirwana Beach & Resort Candidasa or similar',
    },
    {
      days: '6',
      country: 'Indonesia',
      places: 'Candidasa · Ubud · Tukad Cepung Waterfall',
      stay: 'The Payogan Villa Resort and Spa or similar',
    },
    {
      days: '7',
      country: 'Indonesia',
      places: 'Ubud · Tirta Empul Temple · Sari Timbul · Bali Swing',
      stay: 'The Payogan Villa Resort and Spa or similar',
    },
    {
      days: '8',
      country: 'Indonesia',
      places: 'Bali · Denpasar International Airport · Departure',
      stay: 'No overnight stay — departure day',
    },
  ],

  routeStops: [
    { label: 'Denpasar', country: 'Indonesia', dayRange: 'Day 1 – 8', coords: [-8.6705, 115.2126] },
    { label: 'Kuta', country: 'Indonesia', dayRange: 'Days 1 – 3', coords: [-8.7238, 115.1753] },
    { label: 'Tanjung Benoa', country: 'Indonesia', dayRange: 'Day 2', coords: [-8.7678, 115.2220] },
    { label: 'Uluwatu Temple', country: 'Indonesia', dayRange: 'Day 2', coords: [-8.8291, 115.0849] },
    { label: 'Bedugul', country: 'Indonesia', dayRange: 'Day 3', coords: [-8.2750, 115.1660] },
    { label: 'Kintamani', country: 'Indonesia', dayRange: 'Day 4', coords: [-8.2480, 115.3540] },
    { label: 'Candidasa', country: 'Indonesia', dayRange: 'Days 4 – 5', coords: [-8.5080, 115.5670] },
    { label: 'Lempuyang Temple', country: 'Indonesia', dayRange: 'Day 5', coords: [-8.3910, 115.6300] },
    { label: 'Tirta Gangga', country: 'Indonesia', dayRange: 'Day 5', coords: [-8.4120, 115.5870] },
    { label: 'Tukad Cepung Waterfall', country: 'Indonesia', dayRange: 'Day 6', coords: [-8.4420, 115.3910] },
    { label: 'Ubud', country: 'Indonesia', dayRange: 'Days 6 – 8', coords: [-8.5069, 115.2625] },
    { label: 'Tirta Empul Temple', country: 'Indonesia', dayRange: 'Day 7', coords: [-8.4150, 115.3150] },
  ],

  routeTitle: 'Bali: Dream, Discover & Explore',
  routeDescription:
    'Explore Bali from the beaches and cultural landmarks of Kuta to the mountain scenery of North Bali, the beautiful landscapes of Candidasa and the spiritual and adventure experiences of Ubud.',
  routeNote:
    'The itinerary follows the supplied eight-day programme, moving from Kuta to Candidasa and then Ubud. Locations on the map are approximate geographical reference points. Actual driving routes and durations depend on traffic and sightseeing arrangements. Map data © OpenStreetMap contributors.',

  chapters: [
    {
      id: 'indonesia',
      country: 'Indonesia',
      dayRange: 'Days 1 – 8',
      image: '/travel/bali.jpg',
      imageAlt: 'Tropical Bali landscape with lush greenery, traditional architecture and scenic surroundings',
      intro: 'Discover Bali’s beautiful beaches, sacred temples, spectacular waterfalls, green mountain landscapes and exciting island adventures across an unforgettable eight-day journey.',
      days: [
        {
          day: 1,
          title: 'Arrival in Bali and Tanah Lot Temple Tour',
          image: 'https://images.pexels.com/photos/2474690/pexels-photo-2474690.jpeg',
          paragraphs: [
            'Welcome to Bali! Upon arrival at Denpasar Airport, you will be greeted by our representative, who will assist you with your transfer to the hotel. Complete the check-in formalities and take some time to relax after your journey.',
            'The remaining time is at leisure to explore the island at your own pace. Bali, an island in Indonesia, is renowned for its unspoiled natural beauty and wonderfully varied landscapes, from rugged coastlines and pristine beaches to lush green hills, volcanoes, rice terraces and dense tropical forests.',
            'After some time to rest, begin your evening sightseeing with a visit to the famous Tanah Lot Temple. Beautifully situated along Bali’s coastline, this iconic sea temple offers a memorable introduction to the island’s spiritual heritage and scenic surroundings.',
            'After the temple visit, return to your hotel and enjoy a relaxing evening in Bali.',
          ],
          accommodation: 'Bali Dynasty Resort Kuta or similar',
          meals: 'No meals included on Day 1',
          travel: 'Denpasar Airport – Hotel in Bali – Tanah Lot Temple (private airport transfer and sightseeing)',
        },
        {
          day: 2,
          title: 'Water Sports, Tanah Barak and Uluwatu Kecak Dance',
          image: 'https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg',
          paragraphs: [
            'After breakfast at the hotel, proceed for an exciting day filled with a variety of water sports activities. Head towards Tanjung Benoa Beach, one of Bali’s popular destinations for thrilling marine adventures.',
            'Enjoy the included water sports experiences, featuring one Jet Ski ride and one Banana Boat ride. The programme also mentions one complimentary parasailing experience, along with a dive, Flying Fish ride, a visit to Turtle Island by glass-bottom boat and a Sea Walk experience.',
            'Later in the day, stop at GWK Cultural Park, also known as Garuda Wisnu Kencana Cultural Park. Explore this impressive cultural destination and discover more about Bali’s traditional heritage, artistic expressions and cultural identity.',
            'Continue towards Tanah Barak before proceeding to Uluwatu Temple for a beautiful sunset sightseeing experience. Located dramatically along the coastline, Uluwatu Temple is known for its spectacular ocean views and spiritual significance.',
            'As the evening unfolds, enjoy the famous Kecak Fire Dance, a traditional Balinese performance featuring rhythmic chanting, dramatic storytelling and mesmerising fire elements. After the performance, return to your hotel.',
          ],
          accommodation: 'Bali Dynasty Resort Kuta or similar',
          meals: 'Breakfast',
          travel: 'Bali – Tanjung Benoa Beach – GWK Cultural Park – Tanah Barak – Uluwatu Temple (sightseeing and transfers)',
        },
        {
          day: 3,
          title: 'North Bali Tour',
          image: 'https://images.pexels.com/photos/3225531/pexels-photo-3225531.jpeg',
          paragraphs: [
            'After breakfast, set out to explore the beautiful landscapes and cultural attractions of North Bali. This scenic journey introduces you to the island’s spectacular waterfalls, peaceful temples, traditional markets and lush green surroundings.',
            'Begin with a visit to Lekeleke Waterfall, a beautiful natural attraction surrounded by tropical greenery. Enjoy the peaceful atmosphere and capture memorable photographs of the cascading water and forest landscape.',
            'Continue towards Bedugul Market, where you can explore local products and experience the everyday charm of Bali’s traditional market culture. Later, visit the magnificent Ulun Danu Beratan Temple, a beautiful lakeside temple situated beside Lake Beratan and surrounded by scenic mountain landscapes.',
            'Proceed to the famous Handara Gate, a popular photographic landmark known for its traditional Balinese architecture and picturesque green mountain backdrop. Continue towards Ulun Danu Buyan Temple and enjoy the scenic surroundings of the region.',
            'The sightseeing programme also includes Gitgit Waterfall, another beautiful natural attraction in North Bali, followed by a visit to Banjar Village Hot Spring. Enjoy the natural surroundings and peaceful atmosphere before returning to your hotel.',
          ],
          accommodation: 'Bali Dynasty Resort Kuta or similar',
          meals: 'Breakfast',
          travel: 'Hotel – Lekeleke Waterfall – Bedugul Market – Ulun Danu Beratan Temple – Handara Gate – Ulun Danu Buyan Temple – Gitgit Waterfall – Banjar Village Hot Spring',
        },
        {
          day: 4,
          title: 'Kintamani Tour and Monkey Forest',
          image: 'https://images.pexels.com/photos/2166553/pexels-photo-2166553.jpeg',
          paragraphs: [
            'Start your day early with breakfast at the hotel before departing for an exciting excursion to Kintamani. This beautiful highland region is known for its impressive volcanic landscapes, scenic mountain views and peaceful natural surroundings.',
            'Explore the Kintamani Volcano and enjoy the spectacular views of Mount Batur, one of Bali’s most famous volcanic landmarks. Continue towards Lake Batur, a beautiful volcanic lake surrounded by mountains and green landscapes, offering wonderful opportunities for photographs.',
            'Along the way, explore local markets and coffee shops, where you can discover regional products and enjoy the relaxed atmosphere of the surrounding highland communities.',
            'After lunch, continue towards the famous Monkey Forest. Spend the rest of the day exploring this lush forest environment, known for its tropical greenery, ancient temple surroundings and playful long-tailed macaques.',
            'After completing the day’s sightseeing, proceed towards Candidasa and check in at your hotel for a comfortable overnight stay.',
          ],
          accommodation: 'Nirwana Beach & Resort Candidasa or similar',
          meals: 'Breakfast; lunch is mentioned in the itinerary',
          travel: 'Bali – Kintamani Volcano – Lake Batur – Local Markets and Coffee Shops – Monkey Forest – Candidasa',
        },
        {
          day: 5,
          title: 'Lahangan Sweet, Amed Beach, Lempuyang Temple and Tirta Gangga',
          image: 'https://images.pexels.com/photos/2166608/pexels-photo-2166608.jpeg',
          paragraphs: [
            'After breakfast, begin the day with an early morning visit to Lahangan Sweet, one of Bali’s scenic viewpoints, renowned for its spectacular sunrise views and breathtaking panoramas of Mount Agung.',
            'Enjoy the beautiful surroundings as you make your way to the viewpoint, passing picturesque rice paddies, lush palm trees and magnificent mountain landscapes. The location offers an excellent opportunity to capture memorable photographs while enjoying the peaceful atmosphere of Bali’s countryside.',
            'Continue towards the popular Lempuyang Gate of Heaven, one of Bali’s most iconic temple attractions. Explore the beautiful temple architecture and admire its breathtaking views. Ascend the grand staircase and experience the spiritual atmosphere of this sacred destination while enjoying the scenic surroundings.',
            'The journey also features Amed Beach, a beautiful coastal destination on Bali’s eastern side, known for its peaceful seaside atmosphere and scenic landscape.',
            'Later, visit Tirta Gangga Water Palace, a beautiful former royal water garden featuring decorative ponds, statues, plants and elegant fountains. Admire the serene atmosphere created by the sacred spring water flowing through the pools and explore the beautiful landscaped surroundings. You can also feed the fish while enjoying the picturesque setting and capturing memorable photographs.',
            'After the day’s sightseeing, return to your hotel in Candidasa for an overnight stay.',
          ],
          accommodation: 'Nirwana Beach & Resort Candidasa or similar',
          meals: 'Breakfast',
          travel: 'Candidasa – Lahangan Sweet – Amed Beach – Lempuyang Temple – Tirta Gangga',
        },
        {
          day: 6,
          title: 'Candidasa, Ubud and Tukad Cepung Waterfall',
          image: 'https://images.pexels.com/photos/1320684/pexels-photo-1320684.jpeg',
          paragraphs: [
            'Enjoy breakfast at the hotel before continuing your journey towards Ubud, one of Bali’s most beautiful destinations, known for its lush tropical landscapes, cultural heritage and peaceful natural surroundings.',
            'Today’s sightseeing highlight is Tukad Cepung Waterfall, a unique natural attraction tucked beneath the jungle caves of Tembuku. Surrounded by dramatic rock formations and tropical greenery, this waterfall offers a distinctive experience unlike many other waterfalls on the island.',
            'Reach the waterfall by following a short trek down a series of steep steps. The approximately 15-minute walk takes you through beautiful natural surroundings before revealing the waterfall hidden beneath the cave-like rock formations.',
            'At the base, enjoy the fine mist created by the cascading water as rays of sunlight shine through the opening above. The interplay of light, water and rock creates a spectacular atmosphere and a wonderful opportunity for photography.',
            'The waterfall area can become busy, so an early morning visit is recommended for fewer crowds, while midday sunlight can create particularly beautiful light effects. Wear suitable footwear, as the rocks can be slippery, and take care during periods of heavy rainfall.',
            'After the visit, continue towards Ubud and check in at your hotel.',
          ],
          accommodation: 'The Payogan Villa Resort and Spa or similar',
          meals: 'Breakfast',
          travel: 'Candidasa – Ubud – Tukad Cepung Waterfall – Ubud hotel',
        },
        {
          day: 7,
          title: 'Tirta Empul, Sari Timbul and Bali Swing',
          image: 'https://images.pexels.com/photos/2166559/pexels-photo-2166559.jpeg',
          paragraphs: [
            'After breakfast at the hotel, begin your sightseeing with a visit to Tirta Empul Temple, a sacred Hindu Balinese water temple deeply connected with the island’s spiritual traditions and community life.',
            'The temple is renowned for its ancient purification rituals, where worshippers take part in traditional cleansing ceremonies using the sacred spring water. Visitors are also welcomed to experience the spiritual atmosphere of the complex and observe its beautiful traditional architecture.',
            'Nestled in the lush Balinese countryside among rice terraces and coffee plantations, the temple is dedicated to Lord Vishnu. During full moon nights, it becomes particularly significant for devotees. You may also have the opportunity to witness a traditional ceremonial dance performance. For a quieter experience, an early morning visit is recommended. Sarongs can be rented for a small donation when required for the temple visit.',
            'Continue towards Sari Timbul, where you can explore its enchanting glass factory and discover the mystical forest and woodcraft wonders of Kala Rau. Experience the artistic craftsmanship and creative attractions of this distinctive destination.',
            'Later, visit the famous Bali Swing in Ubud, a popular attraction offering exhilarating swings over lush jungle valleys. Enjoy stunning views of the surrounding tropical landscape while experiencing the excitement of swinging above the greenery. It is a memorable experience for adventure lovers and photography enthusiasts alike.',
            'After completing the sightseeing programme, return to your hotel and enjoy your final evening in Bali.',
          ],
          accommodation: 'The Payogan Villa Resort and Spa or similar',
          meals: 'Breakfast',
          travel: 'Ubud – Tirta Empul Temple – Sari Timbul – Bali Swing – Ubud hotel',
        },
        {
          day: 8,
          title: 'Departure from Bali',
          image: 'https://images.pexels.com/photos/1007657/pexels-photo-1007657.jpeg',
          paragraphs: [
            'Enjoy breakfast at the hotel before completing your checkout formalities. Take some final moments to appreciate the beautiful surroundings of Bali as your memorable island holiday comes to an end.',
            'After breakfast, depart for the international airport for your onward journey. Your eight-day Bali experience concludes with wonderful memories of beautiful temples, tropical waterfalls, exciting water sports, scenic mountain landscapes and unforgettable cultural experiences.',
          ],
          accommodation: 'No overnight stay — departure day',
          meals: 'Breakfast',
          travel: 'Hotel – Denpasar International Airport (private airport transfer)',
        },
      ],
    },
  ],

  included: [
    'Daily breakfast from Day 2 onwards. Breakfast is not included on Day 1.',
    'Deluxe accommodation for 7 nights across Bali.',
    '3 nights at Bali Dynasty Resort Kuta or similar.',
    '2 nights at Nirwana Beach & Resort Candidasa or similar.',
    '2 nights at The Payogan Villa Resort and Spa or similar.',
    'Private airport transfers with new-model vehicles.',
    'Entrance fees to museums and all mentioned sightseeing attractions.',
    'Bali Swing.',
    'White Water Rafting at Ayung River.',
    'Water sports including Banana Boat, Parasailing and Jet Ski.',
    'Heaven Gate Lempuyang Temple.',
    'Tanah Lot Temple.',
    'Uluwatu Temple Sunset Tour.',
    'Tirta Gangga Bali.',
    'Tukad Cepung Waterfall.',
    'Tirta Empul.',
    'Goa Lawah Temple.',
    'Sari Timbul.',
    'Natural Salt Maker.',
    'Lahangan Sweet.',
    'Other sightseeing attractions as mentioned in the package.',
    'Daily excursions as per the itinerary on a small-group basis.',
    'Overseas travel insurance for travellers up to 60 years of age only.',
    'Visit visa.',
  ],

  includedNote:
    'The inclusions are based on the supplied Bali PDF. The sightseeing inclusion list additionally mentions White Water Rafting at Ayung River, Goa Lawah Temple and Natural Salt Maker, although these are not assigned to a specific day in the daily itinerary. Confirm the exact activity schedule and availability with the tour operator.',

  excluded: [
    '5% GST and 5% TCS, applicable additionally on the total tour cost.',
    'Bali Tourism Tax of USD 10 per person, payable directly by the passenger before 48 hours of the departure day.',
    'Supplementary charges for airport transfers between 22:00 and 07:30 hours.',
  ],

  travelInfo: [
    {
      country: 'Indonesia',
      blocks: [
        {
          icon: 'wallet',
          title: 'Money & Costs',
          body: 'The official currency of Indonesia is the Indonesian Rupiah (IDR). Cash is useful for local markets, small shops and traditional establishments, while credit and debit cards are accepted at many hotels, restaurants and larger businesses. ATMs are available in major tourist areas such as Kuta and Ubud. Keep some local currency available for personal shopping, refreshments, optional experiences and expenses not included in your package.',
        },
        {
          icon: 'shield',
          title: 'Safety',
          body: 'Bali is a popular international tourist destination with established visitor facilities and organised sightseeing experiences. Keep your personal belongings secure in crowded tourist areas and follow local guidelines when visiting temples and religious sites. During water sports and adventure activities, follow the instructions of authorised operators and use the safety equipment provided. Take care around waterfalls, slippery rocks and uneven natural trails.',
        },
        {
          icon: 'stamp',
          title: 'Entry & Exit',
          body: 'Travellers should check the latest Indonesian visa and immigration requirements applicable to their nationality before departure. The supplied package mentions a visit visa. Ensure your passport meets the required validity conditions and carry your confirmed flight tickets, hotel details and travel documents. Bali also has a tourism levy of IDR 150,000 per international visitor under the applicable rules; this is separate from the USD 10 Bali Tourism Tax mentioned in the supplied PDF, so the exact charges should be reconfirmed before travel.',
        },
        {
          icon: 'calendar',
          title: 'Best Time to Visit',
          body: 'Bali can be visited throughout the year, although the dry season from approximately April to October is generally preferred for outdoor sightseeing, beach activities, temple visits and adventure experiences. May to September is particularly popular for enjoying the island’s natural attractions. The rainy season generally falls between November and March, when rainfall and humidity can affect outdoor excursions and waterfall conditions.',
        },
        {
          icon: 'heart',
          title: 'Health',
          body: 'Carry essential personal medication, stay hydrated and use sunscreen during outdoor sightseeing. Wear comfortable walking shoes for waterfall visits, temple steps and natural trails. The tropical climate can be hot and humid, so take breaks during longer excursions. Travel insurance is recommended for unexpected medical expenses and travel disruptions. The supplied package includes overseas travel insurance for travellers up to 60 years of age only.',
        },
      ],
    },
  ],

  travelInfoNote:
    'Travel information is provided as general guidance and is not a substitute for current official regulations. Visa conditions, entry requirements, tourism taxes, weather conditions and activity availability should be confirmed with official Indonesian authorities and the tour operator before departure.',

   relatedPackageIds: ['five-stans', 'ultimate-five-stans', 'silk-road-adventure'],
},
{
  slug: 'turkey',
  title: 'Turkey: Where History Meets Paradise',
  titleAccent: 'Turkey',
  headingBefore: 'Discover',
  headingAccent: 'Turkey',
  eyebrow: 'Europe & Asia · History, Culture & Scenic Wonders',
  durationDays: 9,
  nights: 8,
  countries: 1,
  price: 300000,
  priceNote: 'Package price not mentioned in the supplied PDF. Contact us for current pricing and availability.',
  bestTime: 'Apr–Jun · Sep–Oct',
  heroImage: 'https://images.pexels.com/photos/1549326/pexels-photo-1549326.jpeg',
  heroAlt: 'Istanbul skyline featuring the historic mosques and Bosphorus waterfront',

  overview: [
    'Discover the enchanting beauty of Turkey on a nine-day journey through a country that beautifully connects Europe and Asia. Known for its fascinating history, diverse culture, remarkable architecture and breathtaking natural landscapes, Turkey offers an extraordinary combination of ancient heritage and modern experiences.',
    'Begin your journey in Istanbul, the cultural heart of Turkey, where Byzantine and Ottoman influences come together through magnificent landmarks such as Hagia Sophia, the Blue Mosque, Topkapi Palace and the historic Grand Bazaar. Explore the old city with a live guide and discover centuries of history, architecture and traditional markets.',
    'Continue towards the magical landscapes of Cappadocia, famous for its fairy chimneys, ancient cave churches, beautiful valleys and traditional pottery craftsmanship. Experience the highlights of the Cappadocia Red Tour, including Devrent Valley, Avanos and the remarkable Goreme Open Air Museum.',
    'The journey continues to Antalya, where beautiful Mediterranean coastlines meet historical streets and impressive waterfalls. Explore the city through its Old Town, Hadrian’s Gate, Konyaalti Beach, Duden Waterfalls and scenic cable car and boat experiences. Discover the natural wonders of Pamukkale, with its famous white travertine terraces, ancient Hierapolis and Roman ruins, before returning to Istanbul for your final night and departure.'
  ],

  highlights: [
    {
      icon: 'days',
      value: '9 Days',
      label: 'Cultural journey',
      note: 'Eight nights across five hotel stays',
    },
    {
      icon: 'countries',
      value: '1 Country',
      label: 'Two continents',
      note: 'Discover Turkey, connecting Europe and Asia',
    },
    {
      icon: 'cities',
      value: '5 Stays',
      label: 'Multiple destinations',
      note: 'Istanbul · Cappadocia · Antalya · Pamukkale · Istanbul',
    },
    {
      icon: 'heritage',
      value: 'Historic Wonders',
      label: 'Ancient heritage',
      note: 'Hagia Sophia · Blue Mosque · Topkapi Palace · Goreme',
    },
    {
      icon: 'mountain',
      value: 'Natural Beauty',
      label: 'Scenic landscapes',
      note: 'Fairy Chimneys · Duden Waterfalls · Pamukkale Terraces',
    },
    {
      icon: 'yurt',
      value: 'Local Experiences',
      label: 'Explore and discover',
      note: 'Live-guided tours · Boat Trip · Cable Car · Traditional Bazaars',
    },
  ],

  summary: [
    {
      days: '1',
      country: 'Turkey',
      places: 'India · Istanbul Airport · Istanbul',
      stay: 'Avantgarde Taksim Hotel or similar, Istanbul',
    },
    {
      days: '2',
      country: 'Turkey',
      places: 'Hagia Sophia · Blue Mosque · Hippodrome · Grand Covered Bazaar · Topkapi Palace · Sultan Tombs',
      stay: 'Avantgarde Taksim Hotel or similar, Istanbul',
    },
    {
      days: '3',
      country: 'Turkey',
      places: 'Istanbul · Kayseri or Nevsehir Airport · Cappadocia',
      stay: 'Göreme Kaya Otel or similar, Cappadocia',
    },
    {
      days: '4',
      country: 'Turkey',
      places: 'Devrent Valley · Avanos · Goreme Open Air Museum',
      stay: 'Göreme Kaya Otel or similar, Cappadocia',
    },
    {
      days: '5',
      country: 'Turkey',
      places: 'Cappadocia · Antalya',
      stay: 'Best Western Plus Khan or similar, Antalya',
    },
    {
      days: '6',
      country: 'Turkey',
      places: 'Duden Waterfalls · Konyaalti Beach · Kaleici Old Town · Hadrian Gate · Hidirlik Hills · Clock Tower · Fluted Minaret · Palm Street',
      stay: 'Best Western Plus Khan or similar, Antalya',
    },
    {
      days: '7',
      country: 'Turkey',
      places: 'Karahayit Red Spring Water · Pamukkale Cotton Terraces · Hierapolis · Roman Baths · Domitian Gate · Antique Pool',
      stay: 'Lycus River Thermal Hotel or similar, Pamukkale',
    },
    {
      days: '8',
      country: 'Turkey',
      places: 'Pamukkale · Izmir Airport · Istanbul',
      stay: 'Avantgarde Taksim Hotel or similar, Istanbul',
    },
    {
      days: '9',
      country: 'Turkey',
      places: 'Istanbul · Istanbul Airport or Sabiha Gokcen Airport · Departure to India',
      stay: 'No overnight stay — departure day',
    },
  ],

  routeStops: [
    { label: 'Istanbul', country: 'Turkey', dayRange: 'Days 1–3, 8–9', coords: [41.0082, 28.9784] },
    { label: 'Cappadocia', country: 'Turkey', dayRange: 'Days 3–5', coords: [38.6431, 34.8280] },
    { label: 'Devrent Valley', country: 'Turkey', dayRange: 'Day 4', coords: [38.6740, 34.8540] },
    { label: 'Avanos', country: 'Turkey', dayRange: 'Day 4', coords: [38.7150, 34.8460] },
    { label: 'Antalya', country: 'Turkey', dayRange: 'Days 5–7', coords: [36.8969, 30.7133] },
    { label: 'Duden Waterfalls', country: 'Turkey', dayRange: 'Day 6', coords: [36.9370, 30.7900] },
    { label: 'Pamukkale', country: 'Turkey', dayRange: 'Days 7–8', coords: [37.9204, 29.1187] },
    { label: 'Izmir', country: 'Turkey', dayRange: 'Day 8', coords: [38.4237, 27.1428] },
  ],

  routeTitle: 'Turkey: Where History Meets Paradise',
  routeDescription:
    'Journey through Turkey’s remarkable destinations, from the historic streets of Istanbul and the fairy-chimney landscapes of Cappadocia to the Mediterranean beauty of Antalya and the white terraces of Pamukkale.',
  routeNote:
    'The journey follows the supplied hotel sequence and sightseeing programme. Domestic flights connect Istanbul, Cappadocia and Antalya, with the return to Istanbul via Izmir from Pamukkale. Airport and road transfer durations depend on the flight schedule and traffic. Map locations are approximate. Map data © OpenStreetMap contributors.',

  chapters: [
    {
      id: 'turkey',
      country: 'Turkey',
      dayRange: 'Days 1–9',
      image: '/travel/turkey.jpg',
      imageAlt: 'Istanbul historic skyline and Bosphorus waterfront in Turkey',
      intro: 'From the magnificent architecture of Istanbul to Cappadocia’s fairy chimneys, Antalya’s Mediterranean coastline and Pamukkale’s extraordinary natural terraces, discover the many wonders of Turkey.',
      days: [
        {
          day: 1,
          title: 'Arrival in Istanbul',
          image: 'https://images.pexels.com/photos/1549326/pexels-photo-1549326.jpeg',
          paragraphs: [
            'Welcome to Turkey! Arrive at Istanbul Airport (IST) or Sabiha Gokcen Airport (SAW), where you will be welcomed and assisted with your transfer to the hotel.',
            'After completing the hotel check-in formalities, take some time to relax and freshen up following your journey. The standard hotel check-in time is 14:00.',
            'The remainder of the day is free at leisure. You can explore the surrounding neighbourhood, enjoy local Turkish cuisine or simply unwind at the hotel.',
            'Overnight stay in Istanbul.',
          ],
          accommodation: 'Avantgarde Taksim Hotel or similar, Istanbul',
          meals: 'No meals included',
          travel: 'Istanbul Airport (IST) or Sabiha Gokcen Airport (SAW) – Hotel (airport transfer)',
        },
        {
          day: 2,
          title: 'Istanbul Old City Tour',
          image: 'https://images.pexels.com/photos/36955704/pexels-photo-36955704.jpeg',
          paragraphs: [
            'After breakfast at the hotel, set out to explore Sultan Ahmet Center, the historic heart of Istanbul, where the Byzantine and Ottoman Empires once flourished. Discover some of the city’s most remarkable architectural and cultural landmarks with a live guide.',
            'Begin with Hagia Sophia, one of the greatest architectural marvels in the world. Originally constructed as a basilica in the sixth century by Emperor Justinian, this historic monument reflects centuries of religious, cultural and architectural transformation.',
            'Continue to the magnificent Blue Mosque, located opposite Hagia Sophia. Famous for its beautiful blue Iznik tiles and six minarets, this impressive mosque was built in the name of Sultan Ahmet and remains one of Istanbul’s most recognisable landmarks.',
            'Explore the Hippodrome, which once served as the centre of sporting events and political activities in the old city. Admire its historic monuments, including the Serpentine Column, Obelisk of Theodosius and German Fountain of Wilhelm II.',
            'Later, visit the Grand Covered Bazaar, one of the world’s most famous traditional shopping destinations, featuring thousands of shops selling antiques, jewellery, gold, carpets, leather goods and souvenirs.',
            'Continue to Topkapi Palace, the former residence of the Ottoman Sultans. Discover its imperial treasury, sacred Islamic relics, kitchens, Chinese porcelain, weapons and calligraphy collections. The Harem section is not included in the programme, and live guide commentary is restricted in certain special sections.',
            'Conclude the sightseeing with a visit to the Sultan Tombs, where five Ottoman Sultans are buried within the graveyard of Hagia Sophia. Admire the beautiful sixteenth-century ceramic panels and historical displays before returning to your hotel.',
          ],
          accommodation: 'Avantgarde Taksim Hotel or similar, Istanbul',
          meals: 'Breakfast',
          travel: 'Istanbul Old City – Sultan Ahmet Center – Grand Bazaar – Topkapi Palace (guided sightseeing with pickup)',
        },
        {
          day: 3,
          title: 'Istanbul to Cappadocia',
          image: 'https://images.pexels.com/photos/2325446/pexels-photo-2325446.jpeg',
          paragraphs: [
            'Enjoy breakfast at the hotel before completing the checkout formalities. Proceed to Istanbul Airport (IST) or Sabiha Gokcen Airport (SAW) for your domestic flight towards Cappadocia.',
            'Upon arrival at Kayseri Airport (ASR) or Nevsehir Airport (NAV), you will be welcomed and transferred to your hotel in Cappadocia.',
            'After checking in, enjoy the remainder of the day at leisure. Take time to relax, explore the surrounding area or enjoy the unique atmosphere of this beautiful region, known for its unusual rock formations and fascinating landscapes.',
            'Overnight stay in Cappadocia.',
          ],
          accommodation: 'Göreme Kaya Otel or similar, Cappadocia',
          meals: 'Breakfast',
          travel: 'Istanbul Airport – Kayseri Airport or Nevsehir Airport – Cappadocia Hotel (domestic flight and transfers)',
        },
        {
          day: 4,
          title: 'Cappadocia Red Tour',
          image: 'https://images.pexels.com/photos/2325447/pexels-photo-2325447.jpeg',
          paragraphs: [
            'After breakfast, meet your tour representative in the hotel lobby and begin your exploration of Cappadocia with the famous Red Tour.',
            'Start with Devrent Valley, a fascinating landscape known for its unusual rock formations and fairy chimneys. Enjoy a walk through the valley and admire the remarkable natural shapes created over thousands of years.',
            'Continue to Avanos, a traditional town renowned for its pottery craftsmanship, a skill that dates back to the Hittite period. Discover how local artisans work with red clay obtained from the residue of the Kizilirmak River, Turkey’s longest river.',
            'Later, visit the Goreme Open Air Museum, an extraordinary historical site featuring churches, chapels and monasteries carved into fairy chimneys. Dating primarily from the tenth to thirteenth centuries, these structures contain remarkable frescoes and provide a glimpse into the region’s religious history.',
            'The Dark Church is excluded from the programme, and an additional admission fee is required to visit it. Enjoy some time taking photographs in the neighbouring valleys before returning to your hotel.',
            'Overnight stay in Cappadocia.',
          ],
          accommodation: 'Göreme Kaya Otel or similar, Cappadocia',
          meals: 'Breakfast',
          travel: 'Cappadocia – Devrent Valley – Avanos – Goreme Open Air Museum – Hotel',
        },
        {
          day: 5,
          title: 'Cappadocia to Antalya',
          image: 'https://images.pexels.com/photos/1642125/pexels-photo-1642125.jpeg',
          paragraphs: [
            'After breakfast at the hotel, complete the checkout process and proceed to the airport for your domestic flight to Antalya.',
            'Upon arrival, meet your transfer representative and continue towards your hotel. Complete the check-in formalities and settle into your accommodation.',
            'The remainder of the day is free at leisure. You may choose to explore the surrounding area, enjoy the Mediterranean atmosphere or relax at the hotel after your journey.',
            'Overnight stay in Antalya.',
          ],
          accommodation: 'Best Western Plus Khan or similar, Antalya',
          meals: 'Breakfast',
          travel: 'Cappadocia Airport – Antalya Airport – Hotel (domestic flight and airport transfers)',
        },
        {
          day: 6,
          title: 'Antalya City Tour with Waterfalls, Cable Car and Boat Trip',
          image: 'https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg',
          paragraphs: [
            'After breakfast, enjoy a full-day sightseeing experience in Antalya, one of Turkey’s most beautiful Mediterranean destinations, known for its coastal scenery, historical landmarks and vibrant old town.',
            'Discover Duden Waterfalls, a spectacular natural attraction where flowing water creates beautiful cascades surrounded by greenery. Enjoy the scenic surroundings and capture memorable photographs.',
            'Continue towards Konyaalti Beach, one of Antalya’s well-known coastal destinations. Admire the beautiful Mediterranean views and enjoy the relaxing atmosphere along the waterfront.',
            'Explore Kaleici, Antalya’s historic Old Town, with its narrow streets, traditional architecture and charming surroundings. Visit Hadrian’s Gate, a remarkable Roman-era monument built in honour of Emperor Hadrian.',
            'Continue towards Hidirlik Hills and admire the panoramic surroundings before discovering the city’s historic Clock Tower and Fluted Minaret. Enjoy the atmosphere of Palm Street and explore the charming streets of the old city.',
            'The sightseeing programme also includes a cable car experience and a boat trip, offering wonderful views of Antalya’s coastline and surrounding landscapes.',
            'After completing the full-day tour, return to your hotel for an overnight stay.',
          ],
          accommodation: 'Best Western Plus Khan or similar, Antalya',
          meals: 'Breakfast',
          travel: 'Antalya – Duden Waterfalls – Konyaalti Beach – Kaleici – Hadrian Gate – Hidirlik Hills – Clock Tower – Fluted Minaret – Palm Street',
        },
        {
          day: 7,
          title: 'Antalya to Pamukkale',
          image: 'https://images.pexels.com/photos/1007657/pexels-photo-1007657.jpeg',
          paragraphs: [
            'After breakfast, depart from Antalya for a full-day sightseeing experience in Pamukkale, one of Turkey’s most extraordinary natural and historical destinations.',
            'Begin with a visit to Karahayit Red Spring Water, known for its distinctive mineral-rich thermal waters and reddish mineral formations.',
            'Continue towards the famous Pamukkale Cotton Terraces, a remarkable natural landscape formed by mineral-rich thermal waters flowing over white limestone terraces. Admire the beautiful white formations and the striking contrast created by the surrounding landscape.',
            'Explore the ancient city of Hierapolis, a UNESCO World Heritage Site associated with the history of the thermal springs. Discover the impressive Roman Baths, Domitian Gate, Latrina, Oil Factory, Agora, Byzantium Gate, Triton Fountain and Temple of Apollo.',
            'The sightseeing programme also includes the Antique Pool, known for its historic surroundings and thermal waters. Enjoy exploring this remarkable combination of natural wonders and ancient architecture before completing the day’s tour.',
            'Transfer to your hotel in Pamukkale for an overnight stay.',
          ],
          accommodation: 'Lycus River Thermal Hotel or similar, Pamukkale',
          meals: 'Breakfast',
          travel: 'Antalya – Karahayit Red Spring Water – Pamukkale Cotton Terraces – Hierapolis – Hotel',
        },
        {
          day: 8,
          title: 'Pamukkale to Istanbul',
          image: 'https://images.pexels.com/photos/1549326/pexels-photo-1549326.jpeg',
          paragraphs: [
            'After breakfast at the hotel, complete the checkout formalities and proceed towards Izmir Airport for your domestic flight back to Istanbul.',
            'Upon arrival in Istanbul, meet your transfer representative and continue towards your hotel. Check in and enjoy the remaining day at leisure.',
            'Spend your final evening exploring the city independently, shopping for souvenirs or enjoying traditional Turkish cuisine at a local restaurant.',
            'Overnight stay in Istanbul.',
          ],
          accommodation: 'Avantgarde Taksim Hotel or similar, Istanbul',
          meals: 'Breakfast',
          travel: 'Pamukkale – Izmir Airport – Istanbul Airport – Hotel (road transfer, domestic flight and airport transfer)',
        },
        {
          day: 9,
          title: 'Departure from Istanbul to India',
          image: 'https://images.pexels.com/photos/1007657/pexels-photo-1007657.jpeg',
          paragraphs: [
            'Enjoy breakfast at the hotel before completing the checkout formalities. The standard hotel checkout time is 12:00 noon.',
            'Proceed to Istanbul Airport (IST) or Sabiha Gokcen Airport (SAW) for your onward flight back to India.',
            'Your memorable journey through Turkey comes to an end, leaving you with wonderful memories of historic Istanbul, Cappadocia’s fairy chimneys, Antalya’s Mediterranean beauty and the extraordinary white terraces of Pamukkale.',
          ],
          accommodation: 'No overnight stay — departure day',
          meals: 'Breakfast',
          travel: 'Istanbul Hotel – Istanbul Airport (IST) or Sabiha Gokcen Airport (SAW)',
        },
      ],
    },
  ],

  included: [
    'Accommodation as per the itinerary.',
    '8 breakfasts during the tour.',
    'Airport transfers.',
    'Mentioned sightseeing tours on a private (PVT) basis.',
    'English-speaking guidance during sightseeing.',
    'Museum entrances and sightseeing admission as specifically mentioned in the itinerary.',
  ],

  includedNote:
    'The PDF lists accommodation, eight breakfasts, airport transfers, private sightseeing tours, English-speaking guidance and museum entrances as inclusions. The Ephesus Full Day Tour in Kusadasi is mentioned in the sightseeing overview but does not appear in the day-wise itinerary or hotel schedule. It has therefore not been added as a scheduled activity.',

  excluded: [
    'Airfare.',
    '5% GST on the total tour cost.',
    '5% TCS on the total tour cost, subject to applicable tax rules.',
    'Personal expenses.',
    'Visa expenses.',
    'Hotel extras.',
    'Domestic or international flight tickets.',
    'Porterage at airports, train stations and hotels.',
    'Any service not specifically mentioned in the inclusions.',
    'City tax, payable directly at the hotel.',
    'Cost of sightseeing other than the attractions specifically included.',
    'Personal expenses such as laundry, tips and telephone calls.',
    'Any surcharge applicable during the travel dates.',
    'Porterage is not included. Guests are required to carry their own luggage to their rooms.',
    'Museums and monuments are viewed from outside unless specifically mentioned in the inclusions.',
    'Additional TCS may apply according to the applicable financial-year spending thresholds and PAN-Aadhaar linking rules.',
  ],

  travelInfo: [
    {
      country: 'Turkey',
      blocks: [
        {
          icon: 'wallet',
          title: 'Money & Costs',
          body: 'The official currency of Turkey is the Turkish Lira (TRY). Credit and debit cards are widely accepted in major cities, hotels, restaurants and shopping centres. Cash is useful for traditional bazaars, smaller shops and local purchases. ATMs are readily available in tourist destinations. Keep some additional money aside for personal shopping, refreshments, tips, city taxes and expenses not covered in your package.',
        },
        {
          icon: 'shield',
          title: 'Safety',
          body: 'Turkey is a popular international travel destination with well-developed tourism infrastructure. Keep your belongings secure in crowded areas, especially around popular landmarks and traditional markets. Follow local instructions during guided sightseeing and use authorised transportation providers. Respect local customs and dress appropriately when visiting mosques and religious sites.',
        },
        {
          icon: 'stamp',
          title: 'Entry & Exit',
          body: 'Visa requirements depend on nationality, passport type and current Turkish immigration regulations. Indian passport holders should check their eligibility and the latest visa requirements through official Turkish government sources before departure. Carry a valid passport, confirmed return tickets, accommodation details and travel documentation. Final entry permission remains subject to Turkish immigration authorities.',
        },
        {
          icon: 'calendar',
          title: 'Best Time to Visit',
          body: 'Spring, from April to June, and autumn, from September to October, are generally excellent periods for exploring Turkey. These seasons offer comfortable temperatures for city sightseeing, historical attractions and outdoor experiences. Summer is popular for Mediterranean coastal destinations such as Antalya, while winter brings colder weather and possible snowfall in Cappadocia and other inland regions.',
        },
        {
          icon: 'heart',
          title: 'Health',
          body: 'Carry essential personal medication, stay hydrated and wear comfortable walking shoes for historic sites, valleys and uneven terrain. Temperatures can vary significantly between coastal destinations and inland regions. Travel insurance is recommended to help cover unexpected medical expenses, cancellations and travel disruptions.',
        },
      ],
    },
  ],

  travelInfoNote:
    'The information above is general travel guidance. Visa requirements, entry conditions, museum opening schedules, city taxes and domestic flight arrangements should be reconfirmed with official authorities and the tour operator before departure.',

  relatedPackageIds: ['five-stans', 'ultimate-five-stans', 'silk-road-adventure'],
},
{
  slug: 'sri-lanka',
  title: 'Sri Lanka: The Island of Serendipity',
  titleAccent: 'Sri Lanka',
  headingBefore: 'Explore',
  headingAccent: 'Sri Lanka',
  eyebrow: 'South Asia · Nature, Heritage & Coastal Escape',
  durationDays: 7,
  nights: 6,
  countries: 1,
  price: 250000,
  priceNote: 'Package price not mentioned in the supplied PDF. Contact us for current pricing and availability.',
  bestTime: 'Dec–Apr · May–Sep',
  heroImage: 'https://images.pexels.com/photos/2403209/pexels-photo-2403209.jpeg',
  heroAlt: 'Beautiful tropical landscape and coastline in Sri Lanka',

  overview: [
    'Discover the enchanting island of Sri Lanka on a seven-day journey through its remarkable cultural heritage, lush green landscapes, historic temples, scenic hill country and beautiful coastal destinations. From ancient rock fortresses and sacred Buddhist landmarks to tea plantations and tropical beaches, Sri Lanka offers an unforgettable blend of natural beauty and cultural experiences.',
    'Begin your journey with a scenic transfer from the airport towards Dambulla via Pinnawala Elephant Orphanage. Explore the famous Dambulla Cave Temple and the magnificent Sigiriya Rock Fortress before continuing towards the cultural city of Kandy, home to the sacred Temple of the Tooth and the beautiful Royal Botanical Garden.',
    'Continue into the picturesque hill country of Nuwara Eliya, often called the City of Dawn, where rolling tea plantations, cool mountain air, botanical gardens and Gregory Lake create a peaceful escape. Discover the traditional tea-making process and enjoy the scenic beauty of this charming highland destination.',
    'The journey then moves towards Bentota, where tropical coastal scenery, turtle conservation and a peaceful Madu River boat ride offer memorable experiences. Conclude your island holiday in Colombo with a city tour covering historic colonial landmarks, traditional markets, religious sites and important cultural attractions before your departure.'
  ],

  highlights: [
    {
      icon: 'days',
      value: '7 Days',
      label: 'Island exploration',
      note: 'Six nights of accommodation across five destinations',
    },
    {
      icon: 'countries',
      value: '1 Country',
      label: 'Island destination',
      note: 'Explore Sri Lanka and its diverse landscapes',
    },
    {
      icon: 'cities',
      value: '5 Destinations',
      label: 'Scenic journey',
      note: 'Dambulla · Kandy · Nuwara Eliya · Bentota · Colombo',
    },
    {
      icon: 'heritage',
      value: 'Cultural Heritage',
      label: 'Historic landmarks',
      note: 'Sigiriya · Dambulla Cave Temple · Temple of the Tooth',
    },
    {
      icon: 'mountain',
      value: 'Natural Beauty',
      label: 'Scenic landscapes',
      note: 'Tea Gardens · Gregory Lake · Botanical Gardens · Hill Country',
    },
    {
      icon: 'yurt',
      value: 'Island Experiences',
      label: 'Local discoveries',
      note: 'Elephant Orphanage · Turtle Hatchery · Madu River Boat Ride',
    },
  ],

  summary: [
    {
      days: '1',
      country: 'Sri Lanka',
      places: 'Airport · Pinnawala Elephant Orphanage · Dambulla',
      stay: 'Pinthaliya Resort & Spa or similar, Dambulla',
    },
    {
      days: '2',
      country: 'Sri Lanka',
      places: 'Dambulla Cave Temple · Sigiriya Rock Fortress · Kandy',
      stay: 'Devon Hotel or similar, Kandy',
    },
    {
      days: '3',
      country: 'Sri Lanka',
      places: 'Temple of the Tooth · Royal Botanical Garden · Opanima Gems & Jewellery · Kandy Lake · Kandyan Dance Performance · Nuwara Eliya',
      stay: 'The Queensburry or similar, Nuwara Eliya',
    },
    {
      days: '4',
      country: 'Sri Lanka',
      places: 'Nuwara Eliya City Tour · Tea Garden & Plantation · Hakgala Botanical Garden · Victoria Park · Gregory Lake',
      stay: 'The Queensburry or similar, Nuwara Eliya',
    },
    {
      days: '5',
      country: 'Sri Lanka',
      places: 'Nuwara Eliya · Bentota · Kosgoda Turtle Hatchery · Madu River Boat Ride',
      stay: 'Rockside Beach Resort or similar, Bentota',
    },
    {
      days: '6',
      country: 'Sri Lanka',
      places: 'Bentota · Colombo City Tour · Fort · Sea Street · Dutch Church · Kelaniya Buddhist Temple · Departure Airport',
      stay: 'Grand Oriental Hotel or similar, Colombo — subject to actual departure timing',
    },
    {
      days: '7',
      country: 'Sri Lanka',
      places: 'Colombo · Airport · Departure',
      stay: 'No overnight stay — departure day',
    },
  ],

  routeStops: [
    { label: 'Colombo', country: 'Sri Lanka', dayRange: 'Days 1, 6–7', coords: [6.9271, 79.8612] },
    { label: 'Pinnawala Elephant Orphanage', country: 'Sri Lanka', dayRange: 'Day 1', coords: [7.3000, 80.3860] },
    { label: 'Dambulla', country: 'Sri Lanka', dayRange: 'Days 1–2', coords: [7.8731, 80.7718] },
    { label: 'Sigiriya Rock Fortress', country: 'Sri Lanka', dayRange: 'Day 2', coords: [7.9570, 80.7603] },
    { label: 'Kandy', country: 'Sri Lanka', dayRange: 'Days 2–3', coords: [7.2906, 80.6337] },
    { label: 'Royal Botanical Garden', country: 'Sri Lanka', dayRange: 'Day 3', coords: [7.2734, 80.5958] },
    { label: 'Nuwara Eliya', country: 'Sri Lanka', dayRange: 'Days 3–5', coords: [6.9497, 80.7891] },
    { label: 'Gregory Lake', country: 'Sri Lanka', dayRange: 'Day 4', coords: [6.9650, 80.7750] },
    { label: 'Bentota', country: 'Sri Lanka', dayRange: 'Day 5', coords: [6.4210, 79.9950] },
    { label: 'Kosgoda Turtle Hatchery', country: 'Sri Lanka', dayRange: 'Day 5', coords: [6.3320, 80.0300] },
    { label: 'Madu River', country: 'Sri Lanka', dayRange: 'Day 5', coords: [6.2800, 80.0500] },
  ],

  routeTitle: 'Sri Lanka: The Island of Serendipity',
  routeDescription:
    'Explore Sri Lanka from the ancient heritage of Dambulla and Sigiriya to the cultural treasures of Kandy, the tea-covered hills of Nuwara Eliya, the coastal beauty of Bentota and the historic attractions of Colombo.',
  routeNote:
    'The route follows the accommodation and sightseeing sequence in the supplied PDF. The final Colombo hotel night is listed in the accommodation breakdown, but the daily programme mentions departure from Colombo on Day 6. Confirm the final overnight arrangement and flight timing with the operator. Map locations are approximate. Map data © OpenStreetMap contributors.',

  chapters: [
    {
      id: 'sri-lanka',
      country: 'Sri Lanka',
      dayRange: 'Days 1–7',
      image: '/travel/sri-lanka.jpg',
      imageAlt: 'Sri Lankan tropical scenery with lush green landscapes and beautiful coastline',
      intro: 'From ancient cave temples and sacred Buddhist landmarks to beautiful tea plantations, mountain lakes and tropical coastal escapes, experience the diverse charm of Sri Lanka.',
      days: [
        {
          day: 1,
          title: 'Arrival and Transfer to Dambulla via Pinnawala',
          image: 'https://images.pexels.com/photos/1619317/pexels-photo-1619317.jpeg',
          paragraphs: [
            'Welcome to Sri Lanka! Upon arrival at the airport, you will be greeted and assisted by your local representative before beginning your journey towards Dambulla via Pinnawala.',
            'En route, visit the famous Pinnawala Elephant Orphanage, one of Sri Lanka’s well-known wildlife attractions. The centre is dedicated to caring for elephants that have been orphaned, abandoned or injured in the wild. Discover the conservation efforts and observe these magnificent animals in a protected environment.',
            'The orphanage is home to elephants of different ages, from young calves to older animals, offering visitors an opportunity to learn more about elephant care and conservation in Sri Lanka.',
            'After completing the visit, continue your scenic drive towards Dambulla. Upon arrival, check in at the hotel and enjoy the remainder of the day at leisure.',
            'Dinner and overnight stay in Dambulla.',
          ],
          accommodation: 'Pinthaliya Resort & Spa or similar, Dambulla',
          meals: 'Dinner',
          travel: 'Airport – Pinnawala Elephant Orphanage – Dambulla (approximately 200 km; around 5 hours 19 minutes as stated in the PDF)',
        },
        {
          day: 2,
          title: 'Dambulla Cave Temple, Sigiriya Rock Fortress and Transfer to Kandy',
          image: 'https://images.pexels.com/photos/635279/pexels-photo-635279.jpeg',
          paragraphs: [
            'After breakfast at the hotel, begin your Dambulla sightseeing experience with a visit to the famous Dambulla Cave Temple, one of Sri Lanka’s most remarkable historical and religious landmarks.',
            'Situated within a massive isolated rock formation approximately 500 feet high, the temple complex dates back to the first century BC. These caves once provided shelter to King Walagamba during his fourteen years of exile from Anuradhapura. After regaining his throne, he developed the magnificent rock temple that can be explored today.',
            'Continue towards the spectacular Sigiriya Rock Fortress, one of Sri Lanka’s most celebrated historical attractions and a UNESCO World Heritage Site. Rising nearly 200 metres above the surrounding landscape, this impressive rock formation was selected by King Kasyapa as the location for his capital during the fifth century.',
            'Discover the fascinating history of Sigiriya, including its ancient urban planning, royal palace remains and remarkable archaeological surroundings. The site is one of the finest surviving examples of ancient Sri Lankan architecture and remains among the country’s most visited historic attractions.',
            'After completing the sightseeing programme, continue towards Kandy. Check in at your hotel, enjoy dinner and relax after a day of cultural exploration.',
          ],
          accommodation: 'Devon Hotel or similar, Kandy',
          meals: 'Breakfast and dinner',
          travel: 'Dambulla – Dambulla Cave Temple – Sigiriya Rock Fortress – Kandy',
        },
        {
          day: 3,
          title: 'Kandy City Tour and Transfer to Nuwara Eliya',
          image: 'https://images.pexels.com/photos/2403205/pexels-photo-2403205.jpeg',
          paragraphs: [
            'After breakfast, begin your exploration of Kandy, a beautiful hill city renowned for its religious significance, cultural heritage and scenic surroundings.',
            'Visit the famous Temple of the Tooth, one of Sri Lanka’s most sacred Buddhist landmarks. According to tradition, the sacred tooth relic of Lord Buddha was brought to Sri Lanka in the fourth century and has since remained an important object of worship and devotion.',
            'Continue towards the Royal Botanical Garden in Peradeniya, situated approximately 5.5 kilometres west of Kandy. Located near the Mahaweli River, this magnificent garden attracts visitors with its extensive collection of more than 4,000 plant species, including orchids, spices, medicinal plants and palm trees.',
            'The sightseeing programme also includes Opanima Gems & Jewellery, where you can explore Sri Lanka’s traditional gemstone and jewellery craftsmanship.',
            'Later, visit Kandy Lake, also known as Kiri Muhuda or the Sea of Milk. This beautiful artificial lake was created in 1807 by King Sri Wickrama Rajasinghe and remains one of the most recognisable attractions in the heart of the city.',
            'In the evening, enjoy a traditional Kandyan Dance Performance, a distinctive cultural art form associated with Sri Lanka’s Sinhalese heritage and national identity.',
            'After completing the sightseeing programme, continue towards Nuwara Eliya. Check in at the hotel, enjoy dinner and relax overnight in the beautiful hill country.',
          ],
          accommodation: 'The Queensburry or similar, Nuwara Eliya',
          meals: 'Breakfast and dinner',
          travel: 'Kandy – Temple of the Tooth – Royal Botanical Garden – Opanima Gems & Jewellery – Kandy Lake – Nuwara Eliya',
        },
        {
          day: 4,
          title: 'Nuwara Eliya City Tour and Tea Plantation',
          image: 'https://images.pexels.com/photos/230477/pexels-photo-230477.jpeg',
          paragraphs: [
            'After breakfast, explore Nuwara Eliya, a charming hill town often known as the City of Dawn. Situated at approximately 2,000 metres above sea level, it is one of the highest towns in Sri Lanka and is renowned for its cool climate, beautiful landscapes and colonial-era charm.',
            'Begin with a visit to a traditional tea garden and plantation, where you can discover the region’s famous Ceylon tea. Learn about the cultivation and processing of tea leaves and witness how the island’s renowned tea is produced.',
            'Continue towards Hakgala Botanical Garden, an important botanical destination originally established in 1860 as an experimental Cinchona plantation. The gardens later became a centre for cultivating temperate-zone plants in the tropical climate and feature a beautiful variety of plant collections.',
            'Explore Victoria Park, a popular public garden in the heart of Nuwara Eliya. Originally associated with the Hakgala Botanical Garden research grounds, the park was formally named in 1897 to commemorate Queen Victoria’s Diamond Jubilee.',
            'Later, visit Gregory Lake, one of the town’s most prominent attractions. Created during the administration of British Governor Sir William Gregory in 1873, the lake is surrounded by beautiful scenery and offers a relaxing environment for visitors.',
            'Enjoy the pleasant atmosphere and scenic views before returning to your hotel for an overnight stay in Nuwara Eliya.',
          ],
          accommodation: 'The Queensburry or similar, Nuwara Eliya',
          meals: 'Breakfast',
          travel: 'Nuwara Eliya – Tea Garden & Plantation – Hakgala Botanical Garden – Victoria Park – Gregory Lake',
        },
        {
          day: 5,
          title: 'Nuwara Eliya to Bentota, Turtle Hatchery and Madu River Boat Ride',
          image: 'https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg',
          paragraphs: [
            'After breakfast at the hotel, check out and begin your journey from Nuwara Eliya towards Bentota, a beautiful coastal town situated along the southern bank of the Bentota River.',
            'Upon arrival, explore Bentota and enjoy the relaxing atmosphere of this popular seaside destination, known for its beautiful beaches, river landscapes and tropical surroundings.',
            'Continue towards Kosgoda Turtle Hatchery, an important sea turtle conservation initiative located along Sri Lanka’s southern coastline. Discover the efforts being made to protect sea turtles and support their survival through conservation and hatchery programmes.',
            'The hatchery is associated with several of the sea turtle species found along Sri Lanka’s beaches, including Green Turtles, Hawksbill Turtles, Loggerhead Turtles, Leatherback Turtles and Olive Ridley Turtles.',
            'Later, enjoy a scenic boat ride along the beautiful Madu River. This preserved wildlife sanctuary is known for its mangroves, peaceful waterways and rich natural surroundings. During the boat experience, you may discover local temples, cinnamon estates and other attractions along the river.',
            'After completing the sightseeing programme, check in at your hotel in Bentota. Enjoy dinner and relax overnight.',
          ],
          accommodation: 'Rockside Beach Resort or similar, Bentota',
          meals: 'Breakfast and dinner',
          travel: 'Nuwara Eliya – Bentota – Kosgoda Turtle Hatchery – Madu River Boat Ride',
        },
        {
          day: 6,
          title: 'Bentota to Colombo City Tour',
          image: 'https://images.pexels.com/photos/1007657/pexels-photo-1007657.jpeg',
          paragraphs: [
            'After breakfast at the hotel, depart from Bentota and proceed towards Colombo, the commercial and business centre of Sri Lanka.',
            'Begin your Colombo city tour and discover the city’s fascinating combination of colonial heritage, traditional markets, religious landmarks and modern urban life. Colombo has a long history as an important seaport and became the capital of Sri Lanka in 1815 following the transfer of the Kandyan Kingdom to British rule.',
            'Explore Fort, the former British administrative centre and military garrison, and continue towards Sea Street in Pettah, known for its traditional goldsmiths and jewellery businesses.',
            'Discover the bustling Bazaar area and its Hindu Temple, admired for its elaborate stone carvings. Continue to Kayman’s Gate and its historic Belfry, which once marked the original entrance to the Fort.',
            'The sightseeing programme also includes the Dutch Church of Wolfendhaal, dating back to 1749, and Kelaniya Buddhist Temple, along with Davatagaha Mosque, Colombo Museum and the Natural History Museum.',
            'Enjoy dinner at an outside restaurant before proceeding towards the airport for your scheduled late-evening departure, as mentioned in the supplied PDF.',
            'The accommodation breakdown lists one night at Grand Oriental Hotel in Colombo, while the day-wise programme describes an airport transfer for a late-evening departure. Confirm the actual flight timing and whether a Colombo hotel overnight stay is required.',
          ],
          accommodation: 'Grand Oriental Hotel or similar, Colombo — listed in the accommodation breakdown; confirm whether this night is required for your flight schedule',
          meals: 'Breakfast and dinner at an outside restaurant',
          travel: 'Bentota – Colombo City Tour – Colombo Airport (road transfers)',
        },
        {
          day: 7,
          title: 'Departure from Colombo',
          image: 'https://images.pexels.com/photos/1007657/pexels-photo-1007657.jpeg',
          paragraphs: [
            'Enjoy your final moments in Sri Lanka before completing the checkout formalities at your hotel, if an overnight stay in Colombo is part of your confirmed travel schedule.',
            'Proceed towards the airport for your onward flight home. Ensure that you have all your travel documents and personal belongings before departure.',
            'Your memorable journey through Sri Lanka comes to an end, leaving you with wonderful memories of ancient temples, cultural traditions, scenic tea plantations, beautiful hill country landscapes, tropical beaches and unforgettable island experiences.',
          ],
          accommodation: 'No overnight stay — departure day',
          meals: 'As per confirmed flight and hotel arrangements',
          travel: 'Colombo Hotel – Colombo International Airport (airport transfer)',
        },
      ],
    },
  ],

  included: [
    'Accommodation for 6 nights based on twin-sharing.',
    '1 night at Pinthaliya Resort & Spa or similar, Dambulla.',
    '1 night at Devon Hotel or similar, Kandy.',
    '2 nights at The Queensburry or similar, Nuwara Eliya.',
    '1 night at Rockside Beach Resort or similar, Bentota.',
    '1 night at Grand Oriental Hotel or similar, Colombo.',
    'Breakfast as per the hotel accommodation arrangements.',
    'All tours and transfers on a private basis.',
    'Transportation by air-conditioned vehicle as per the programme.',
    'All entrance tickets to the sightseeing attractions mentioned in the package.',
    'Travel insurance.',
  ],

  includedNote:
    'The package includes six nights of accommodation, twin-sharing arrangements, private tours and transfers, air-conditioned transportation, sightseeing entrance tickets and travel insurance. The PDF does not clearly specify the daily meal plan beyond the accommodation-based breakfast arrangement and the dinner mentioned on selected days. Confirm the final meal schedule with the operator.',

  excluded: [
    'Any expenses of a personal nature.',
    'Airfares.',
    'Visa fees.',
  ],

  travelInfo: [
    {
      country: 'Sri Lanka',
      blocks: [
        {
          icon: 'wallet',
          title: 'Money & Costs',
          body: 'The official currency of Sri Lanka is the Sri Lankan Rupee (LKR). Cash is useful for traditional markets, smaller shops and local purchases, while credit and debit cards are accepted at many hotels, restaurants and larger establishments. ATMs are available in major towns and tourist destinations. Keep additional money aside for personal shopping, refreshments, tips and expenses not covered by your tour package.',
        },
        {
          icon: 'shield',
          title: 'Safety',
          body: 'Sri Lanka is a popular destination for cultural, nature and beach holidays. Keep your belongings secure in crowded markets and tourist attractions, and follow local instructions during sightseeing and wildlife experiences. Dress respectfully when visiting temples and religious sites. During boat rides and visits to coastal areas, follow the guidance of authorised operators and pay attention to weather and water conditions.',
        },
        {
          icon: 'stamp',
          title: 'Entry & Exit',
          body: 'Visa and entry requirements depend on nationality and current Sri Lankan immigration regulations. Travellers should verify the latest requirements through official immigration sources before departure. The supplied package lists visa fees as excluded. Ensure your passport meets the applicable validity requirements and carry confirmed flight tickets, hotel details and travel documents.',
        },
        {
          icon: 'calendar',
          title: 'Best Time to Visit',
          body: 'Sri Lanka can be visited throughout the year, although the best travel period depends on the region. December to April is generally suitable for exploring the western and southern coastal regions, including Bentota and Colombo. May to September can be favourable for parts of the eastern coast. The central hill country has a cooler climate, and rainfall conditions can vary throughout the year.',
        },
        {
          icon: 'heart',
          title: 'Health',
          body: 'Carry essential personal medication, drink sufficient water and use sunscreen during outdoor sightseeing. Comfortable walking shoes are recommended for temple visits, botanical gardens and historical attractions. The hill country can be cooler than the coastal regions, so carrying a light jacket is advisable. Travel insurance is recommended for unexpected medical expenses and travel disruptions.',
        },
      ],
    },
  ],

  travelInfoNote:
    'Travel information is provided as general guidance. Visa requirements, entry regulations, weather conditions, tourism arrangements and sightseeing availability should be reconfirmed with official Sri Lankan authorities and the tour operator before departure.',

  relatedPackageIds: ['five-stans', 'ultimate-five-stans', 'silk-road-adventure'],
},
{
  slug: "vietnam",
  title: "Vietnam: A Journey Through Timeless Wonders",
  titleAccent: "Timeless Wonders",
  headingBefore: "Discover",
  headingAccent: "Vietnam",
  eyebrow: "SOUTHEAST ASIA · CULTURE · HERITAGE",
  durationDays: 7,
  nights: 6,
  countries: 1,
  price: 100000,
  priceNote: "Price on request",
  bestTime: "February to April and August to October",
  heroImage: "https://images.pexels.com/photos/1559699/pexels-photo-1559699.jpeg",
  heroAlt: "Traditional boats cruising through Vietnam's scenic waters",

  overview: [
    "Discover Vietnam on a journey through historic cities, dramatic limestone landscapes, ancient towns and vibrant local culture. From the heritage-filled streets of Hanoi to the emerald waters of Ha Long Bay, this itinerary brings together the country's most memorable experiences.",
    "Continue south to Da Nang, where Marble Mountains, Hoi An's lantern-lit streets and the spectacular Golden Bridge at Ba Na Hills create an unforgettable experience. Conclude your journey in Ho Chi Minh City with a visit to the historic Cu Chi Tunnels."
  ],

  highlights: [
    {
      icon: "days",
      value: "7",
      label: "Days",
      note: "A seven-day Vietnam journey"
    },
    {
      icon: "countries",
      value: "1",
      label: "Country",
      note: "Explore Vietnam"
    },
    {
      icon: "cities",
      value: "4",
      label: "Key destinations",
      note: "Hanoi, Da Nang, Hoi An and Ho Chi Minh City"
    },
    {
      icon: "heritage",
      value: "UNESCO",
      label: "Heritage",
      note: "Ha Long Bay and Hoi An Ancient Town"
    },
    {
      icon: "mountain",
      value: "Ba Na Hills",
      label: "Mountain escape",
      note: "Cable car and Golden Bridge"
    },
    {
      icon: "yurt",
      value: "Culture",
      label: "Local experiences",
      note: "Cruises, pagodas, lanterns and historic sites"
    }
  ],

  summary: [
    {
      days: "Days 1–2",
      country: "Vietnam",
      places: "Hanoi · Ha Long Bay",
      stay: "Hanoi"
    },
    {
      days: "Days 3–5",
      country: "Vietnam",
      places: "Da Nang · Marble Mountains · Hoi An · Ba Na Hills",
      stay: "Da Nang"
    },
    {
      days: "Days 6–7",
      country: "Vietnam",
      places: "Ho Chi Minh City · Cu Chi Tunnels",
      stay: "Ho Chi Minh City"
    }
  ],

  routeStops: [
    {
      label: "Hanoi",
      country: "Vietnam",
      dayRange: "Days 1–2",
      coords: [21.0285, 105.8542]
    },
    {
      label: "Ha Long Bay",
      country: "Vietnam",
      dayRange: "Day 2",
      coords: [20.9101, 107.1839]
    },
    {
      label: "Da Nang",
      country: "Vietnam",
      dayRange: "Days 3–5",
      coords: [16.0544, 108.2022]
    },
    {
      label: "Marble Mountains",
      country: "Vietnam",
      dayRange: "Day 4",
      coords: [16.0031, 108.2632]
    },
    {
      label: "Hoi An",
      country: "Vietnam",
      dayRange: "Day 4",
      coords: [15.8801, 108.338]
    },
    {
      label: "Ba Na Hills",
      country: "Vietnam",
      dayRange: "Day 5",
      coords: [15.9977, 107.9886]
    },
    {
      label: "Ho Chi Minh City",
      country: "Vietnam",
      dayRange: "Days 6–7",
      coords: [10.8231, 106.6297]
    },
    {
      label: "Cu Chi Tunnels",
      country: "Vietnam",
      dayRange: "Day 7",
      coords: [11.1415, 106.4637]
    }
  ],

  routeTitle: "A Journey Across Vietnam",
  routeDescription:
    "Travel from the historic capital of Hanoi to the spectacular landscapes of Ha Long Bay, continue to central Vietnam's coastal and heritage destinations, and finish in Ho Chi Minh City.",
  routeNote:
    "Domestic flights connect Hanoi, Da Nang and Ho Chi Minh City. The itinerary includes road transfers and sightseeing as outlined in the programme.",

  chapters: [
    {
      id: "north-vietnam",
      country: "Northern Vietnam",
      dayRange: "Days 1–2",
      image: "https://images.pexels.com/photos/2403209/pexels-photo-2403209.jpeg",
      imageAlt: "Traditional Vietnamese architecture in Hanoi",
      intro:
        "Begin in Hanoi, Vietnam's historic capital, exploring its important landmarks and lively old streets before heading to the limestone scenery of Ha Long Bay.",
      days: [
        {
          day: 1,
          title: "Arrival in Hanoi and Half-Day City Tour",
          image: "https://images.pexels.com/photos/2403209/pexels-photo-2403209.jpeg",
          paragraphs: [
            "Arrive at Noi Bai International Airport, Hanoi, where you will meet your local guide. Transfer to your hotel for check-in and some time to rest.",
            "Visit the famous Train Street and experience its distinctive atmosphere. Continue to Ba Dinh Square and explore the Ho Chi Minh Complex, including the Mausoleum, his house on stilts and the fish pond.",
            "Discover the One Pillar Pagoda, a symbol of Hanoi's heritage, followed by Tran Quoc Pagoda, one of the city's oldest pagodas, located beside West Lake.",
            "Enjoy a walk through Hanoi's Old Quarter and around Hoan Kiem Lake, also known as Sword Lake. Return to your hotel for the overnight stay."
          ],
          accommodation: "Overnight stay in Hanoi. Hotel name not specified in the source.",
          meals: "Not specified in the source.",
          travel: "Airport transfer and half-day Hanoi sightseeing by vehicle."
        },
        {
          day: 2,
          title: "Ha Long Bay Cruise Experience",
          image: "https://images.pexels.com/photos/1443894/pexels-photo-1443894.jpeg",
          paragraphs: [
            "After breakfast, travel to Ha Long Bay, a UNESCO World Heritage Site known for its emerald waters and dramatic limestone formations.",
            "On arrival at Tuan Chau Marina, check in for a scenic cruise around the bay. Sail aboard a traditional junk boat and admire the spectacular limestone cliffs rising from the water.",
            "Explore the bay's caves and grottoes and enjoy a fresh seafood lunch on board. The source also lists kayaking as part of the included Ha Long Bay tour.",
            "Return to Hanoi in the late afternoon and enjoy another overnight stay at your hotel."
          ],
          accommodation: "Overnight stay in Hanoi. Hotel name not specified in the source.",
          meals: "Breakfast and onboard cruise lunch.",
          travel: "Road transfer to Ha Long Bay and return to Hanoi; cruise excursion."
        }
      ]
    },
    {
      id: "central-vietnam",
      country: "Central Vietnam",
      dayRange: "Days 3–5",
      image: "https://images.pexels.com/photos/1486577/pexels-photo-1486577.jpeg",
      imageAlt: "Golden Bridge in the mountains of Vietnam",
      intro:
        "Fly to Da Nang and explore the region's natural scenery, ancient architecture and cultural experiences, including Hoi An Ancient Town and the famous Golden Bridge.",
      days: [
        {
          day: 3,
          title: "Hanoi to Da Nang",
          image: "https://images.pexels.com/photos/1486577/pexels-photo-1486577.jpeg",
          paragraphs: [
            "Enjoy breakfast before proceeding to the airport for your domestic flight from Hanoi to Da Nang.",
            "On arrival, transfer to your hotel and complete the check-in formalities. Hotel check-in is generally between 14:00 and 15:00.",
            "Spend the remainder of the day at leisure. Relax at the hotel or explore the surrounding area independently.",
            "Overnight stay in Da Nang."
          ],
          accommodation: "Overnight stay in Da Nang. Hotel name not specified in the source.",
          meals: "Breakfast.",
          travel: "Domestic flight from Hanoi to Da Nang and airport transfer."
        },
        {
          day: 4,
          title: "Marble Mountains and Hoi An Ancient Town",
          image: "https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg",
          paragraphs: [
            "After breakfast, begin the day's excursion with a visit to the Marble Mountains. Climb Thuy Son, also known as Water Mountain, using its carved stone steps and enjoy panoramic views.",
            "Explore Huyen Khong Cave and the ancient pagodas of Tam Thai and Linh Ung. Inside the main cave, admire the Cham Buddha illuminated by a natural shaft of light.",
            "Continue to Am Phu Cave, known for its rock formations representing hell and purgatory. A one-way elevator is included. Later, visit Non Nuoc Village to see stone sculptures created by local artisans.",
            "Enjoy a Coconut Forest Basket Boat Tour before heading to Hoi An Ancient Town in the evening. Walk across the historic Japanese Bridge and experience the atmosphere of this UNESCO-listed town.",
            "The package inclusions also mention a lantern boat ride on the Hoai River."
          ],
          accommodation: "Overnight stay in Da Nang. Hotel name not specified in the source.",
          meals: "Breakfast.",
          travel: "Sightseeing transfers, Marble Mountains excursion, basket boat ride and Hoi An visit."
        },
        {
          day: 5,
          title: "Ba Na Hills and the Golden Bridge",
          image: "https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg",
          paragraphs: [
            "After breakfast, head to Ba Na Hills, a mountain resort offering impressive views of the surrounding coastline and mountains.",
            "Enjoy the cable car journey to the top of the hill. Explore the attractions, including the famous Golden Bridge, Linh Ung Pagoda and Fantasy Park.",
            "Spend time enjoying the park's attractions and activities before returning to the foothills by cable car later in the afternoon.",
            "Return to Da Nang City in the evening and enjoy your overnight stay at the hotel."
          ],
          accommodation: "Overnight stay in Da Nang. Hotel name not specified in the source.",
          meals: "Breakfast.",
          travel: "Road transfer to Ba Na Hills and return; cable car rides."
        }
      ]
    },
    {
      id: "southern-vietnam",
      country: "Southern Vietnam",
      dayRange: "Days 6–7",
      image: "https://images.pexels.com/photos/4350057/pexels-photo-4350057.jpeg",
      imageAlt: "Street scene in Ho Chi Minh City",
      intro:
        "Conclude your Vietnam journey in Ho Chi Minh City with time to explore at your own pace and a guided visit to the historic Cu Chi Tunnels.",
      days: [
        {
          day: 6,
          title: "Da Nang to Ho Chi Minh City",
          image: "https://images.pexels.com/photos/4350057/pexels-photo-4350057.jpeg",
          paragraphs: [
            "After breakfast, transfer to Da Nang Airport for your domestic flight to Ho Chi Minh City, also known as Saigon.",
            "On arrival, meet your local English-speaking guide and transfer to your hotel.",
            "Complete the check-in formalities and spend the rest of the day at leisure. Relax at the hotel or explore nearby places and sample local dishes.",
            "Return to your hotel for the overnight stay."
          ],
          accommodation: "Overnight stay in Ho Chi Minh City. Hotel name not specified in the source.",
          meals: "Breakfast.",
          travel: "Domestic flight from Da Nang to Ho Chi Minh City and airport transfers."
        },
        {
          day: 7,
          title: "Cu Chi Tunnels and Departure",
          image: "https://images.pexels.com/photos/161154/cave-underground-tunnel-dark-161154.jpeg",
          paragraphs: [
            "Begin the final day with breakfast at the hotel. After checking out, travel to the historic Cu Chi Tunnels.",
            "Discover the underground tunnel network used during the Vietnam War. Your guide will explain its history and significance, and visitors may also have the opportunity to crawl through sections of the tunnels.",
            "After the visit, transfer to the airport. The source itinerary specifies an airport drop-off by 14:30 for your onward flight."
          ],
          accommodation: "No overnight stay; departure day.",
          meals: "Breakfast.",
          travel: "Cu Chi Tunnels excursion and airport transfer."
        }
      ]
    }
  ],

  included: [
    "Half-day Hanoi City Tour.",
    "Ha Long Bay day tour with onboard cruise lunch and kayaking.",
    "Full-day Ba Na Hills tour with cable car and tickets to the Golden Bridge, French Village and Fantasy Park rides.",
    "Hoi An Ancient Town Tour.",
    "Basket Boat Ride in the Coconut Forest.",
    "Lantern boat ride on the Hoai River.",
    "Cu Chi Tunnels Tour.",
    "Domestic flights from Hanoi to Da Nang and Da Nang to Ho Chi Minh City.",
    "Entrance fees and sightseeing as mentioned in the programme.",
    "Air-conditioned transportation as per the itinerary.",
    "Local English-speaking guides in Vietnam.",
    "Bottles of mineral water on tour days."
  ],

  includedNote:
    "The source does not specify hotel names, hotel categories, or a complete hotel-night breakdown. The itinerary mentions breakfast on several days, but does not provide a full meal plan. Confirm these details before publishing.",

  excluded: [
    "Tours not included in the package.",
    "Meals not specifically mentioned in the programme.",
    "International flights and airport taxes.",
    "Single supplement charges.",
    "Early check-in, late check-out and hotel or room upgrades.",
    "Drinks, personal expenses and services not clearly mentioned in the programme.",
    "Travel insurance.",
    "GST and TCS as applicable.",
    "Wax Museum, cotton animal game and carnival skill tickets at Fantasy Park."
  ],

  travelInfo: [
    {
      country: "Vietnam",
      blocks: [
        {
          icon: "wallet",
          title: "Currency",
          body: "The local currency is the Vietnamese Dong (VND). Carry some local currency for small purchases and personal expenses."
        },
        {
          icon: "shield",
          title: "Travel Essentials",
          body: "Carry your passport, travel documents and booking confirmations. Keep personal belongings secure while exploring busy city areas."
        },
        {
          icon: "stamp",
          title: "Visa",
          body: "Visa arrangements are not detailed in the source itinerary. Check the applicable Vietnam entry requirements before travelling."
        },
        {
          icon: "calendar",
          title: "Best Time to Visit",
          body: "February to April and August to October are commonly considered favourable periods for exploring multiple regions of Vietnam."
        },
        {
          icon: "heart",
          title: "Local Experiences",
          body: "Enjoy Vietnamese cuisine, historic pagodas, traditional boat rides, lantern experiences and the country's varied landscapes."
        }
      ]
    }
  ],

  travelInfoNote:
    "Visa requirements and seasonal travel conditions should be reconfirmed for the traveller's nationality and travel dates.",

  relatedPackageIds: ['five-stans', 'ultimate-five-stans', 'silk-road-adventure'],
},
{
  slug: "egypt",
  title: "Egypt: A Journey Through Ancient Wonders",
  titleAccent: "Ancient Wonders",
  headingBefore: "Explore",
  headingAccent: "Egypt",
  eyebrow: "NORTH AFRICA · ANCIENT HISTORY · NILE CRUISE",
  durationDays: 8,
  nights: 6,
  countries: 1,
  price: 150000,
  priceNote: "Price on request",
  bestTime: "October to April",
  heroImage: "https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg",
  heroAlt: "The Great Pyramids of Giza in Egypt",

  overview: [
    "Step into the world of ancient Egypt on a journey through its legendary monuments, historic cities and the timeless River Nile. Begin in Cairo, where the Great Pyramids of Giza, the Sphinx, the Egyptian Museum and the bustling Khan El Khalili Bazaar reveal the country's extraordinary heritage.",
    "Continue to Aswan and embark on a Nile River cruise, discovering remarkable temples along the river before exploring Luxor's celebrated ancient sites. Return to Cairo for a leisure day and an excursion to Alexandria, completing a journey through Egypt's history and culture."
  ],

  highlights: [
    {
      icon: "days",
      value: "8",
      label: "Days",
      note: "An eight-day Egypt journey"
    },
    {
      icon: "countries",
      value: "1",
      label: "Country",
      note: "Explore Egypt"
    },
    {
      icon: "cities",
      value: "4",
      label: "Key destinations",
      note: "Cairo, Aswan, Luxor and Alexandria"
    },
    {
      icon: "heritage",
      value: "Pyramids",
      label: "Ancient heritage",
      note: "Giza Pyramids and the Sphinx"
    },
    {
      icon: "mountain",
      value: "Nile",
      label: "River cruise",
      note: "Three nights aboard a Nile cruise"
    },
    {
      icon: "yurt",
      value: "Temples",
      label: "Historic sites",
      note: "Philae, Kom Ombo, Edfu, Karnak and Luxor"
    }
  ],

  summary: [
    {
      days: "Days 1–2",
      country: "Egypt",
      places: "Cairo · Giza Pyramids · Egyptian Museum · Khan El Khalili",
      stay: "Cairo"
    },
    {
      days: "Days 3–5",
      country: "Egypt",
      places: "Aswan · Abu Simbel · Kom Ombo · Edfu · Nile River",
      stay: "Nile Cruise"
    },
    {
      days: "Day 6",
      country: "Egypt",
      places: "Luxor · Valley of the Kings · Karnak · Luxor Temple",
      stay: "Cairo"
    },
    {
      days: "Days 7–8",
      country: "Egypt",
      places: "Cairo · Alexandria",
      stay: "Cairo, subject to the confirmed departure schedule"
    }
  ],

  routeStops: [
    {
      label: "Cairo",
      country: "Egypt",
      dayRange: "Days 1–2 and 6–8",
      coords: [30.0444, 31.2357]
    },
    {
      label: "Giza Pyramids",
      country: "Egypt",
      dayRange: "Day 2",
      coords: [29.9792, 31.1342]
    },
    {
      label: "Aswan",
      country: "Egypt",
      dayRange: "Day 3",
      coords: [24.0889, 32.8998]
    },
    {
      label: "Philae Temple",
      country: "Egypt",
      dayRange: "Day 3",
      coords: [24.0258, 32.8842]
    },
    {
      label: "Abu Simbel",
      country: "Egypt",
      dayRange: "Day 4",
      coords: [22.3372, 31.6258]
    },
    {
      label: "Kom Ombo",
      country: "Egypt",
      dayRange: "Day 4",
      coords: [24.4521, 32.9284]
    },
    {
      label: "Edfu",
      country: "Egypt",
      dayRange: "Day 5",
      coords: [24.9780, 32.8732]
    },
    {
      label: "Luxor",
      country: "Egypt",
      dayRange: "Day 6",
      coords: [25.6872, 32.6396]
    },
    {
      label: "Valley of the Kings",
      country: "Egypt",
      dayRange: "Day 6",
      coords: [25.7402, 32.6014]
    },
    {
      label: "Alexandria",
      country: "Egypt",
      dayRange: "Day 8",
      coords: [31.2001, 29.9187]
    }
  ],

  routeTitle: "A Journey Along the Nile",
  routeDescription:
    "Begin in Cairo, fly south to Aswan and follow the Nile by cruise through the historic temples of Upper Egypt. Continue to Luxor before returning to Cairo and visiting the Mediterranean city of Alexandria.",
  routeNote:
    "The programme includes domestic flights between Cairo and Aswan and between Luxor and Cairo. The Nile cruise connects the main sightseeing destinations between Aswan and Luxor.",

  chapters: [
    {
      id: "cairo",
      country: "Cairo",
      dayRange: "Days 1–2",
      image: "https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg",
      imageAlt: "The Great Pyramids of Giza",
      intro:
        "Begin your Egyptian adventure in Cairo, exploring the country's iconic pyramids, ancient collections, traditional markets and cultural landmarks.",
      days: [
        {
          day: 1,
          title: "Arrival in Cairo",
          image: "https://images.pexels.com/photos/161901/cairo-egypt-city-architecture-161901.jpeg",
          paragraphs: [
            "Arrive at Cairo International Airport, where a representative will welcome you and assist with immigration and customs formalities.",
            "Transfer by private vehicle to your hotel in Cairo and complete the check-in process.",
            "The evening is free for you to explore the city independently and experience its nightlife. The source specifies that the hotel is located in the city centre.",
            "Overnight stay in Cairo."
          ],
          accommodation: "Overnight in Cairo. Hotel name not specified in the source.",
          meals: "Not specified in the source.",
          travel: "Airport assistance and private transfer to the hotel."
        },
        {
          day: 2,
          title: "Giza Pyramids and Cairo City Experiences",
          image: "https://images.pexels.com/photos/71241/pexels-photo-71241.jpeg",
          paragraphs: [
            "After breakfast, set out for a full-day excursion to the Great Pyramids of Giza and the Sphinx, some of the most recognisable landmarks of ancient Egypt.",
            "Continue to a papyrus fair, perfume factory and cotton shop to discover traditional Egyptian crafts and products.",
            "Visit the Egyptian Museum and explore its remarkable collection of ancient artefacts.",
            "Later, experience the lively atmosphere of Khan El Khalili Bazaar, known for its traditional shops and local character.",
            "Return to your hotel for an overnight stay in Cairo."
          ],
          accommodation: "Overnight in Cairo. Hotel name not specified in the source.",
          meals: "Breakfast.",
          travel: "Full-day sightseeing by private vehicle."
        }
      ]
    },
    {
      id: "aswan-and-nile-cruise",
      country: "Aswan and the Nile Cruise",
      dayRange: "Days 3–5",
      image: "https://images.pexels.com/photos/1653823/pexels-photo-1653823.jpeg",
      imageAlt: "A traditional Nile River cruise in Egypt",
      intro:
        "Fly to Aswan and board your Nile River cruise. Discover ancient temples, monumental architecture and the landscapes along one of the world's most historic rivers.",
      days: [
        {
          day: 3,
          title: "Cairo to Aswan and Nile Cruise",
          image: "https://images.pexels.com/photos/1653823/pexels-photo-1653823.jpeg",
          paragraphs: [
            "After breakfast at the hotel, transfer to Cairo Domestic Airport for your flight to Aswan.",
            "On arrival, meet the local representative and begin sightseeing with a visit to Philae Temple, followed by the High Dam and the Unfinished Obelisk.",
            "After completing the visits, transfer to your Nile cruise vessel and check in.",
            "Enjoy lunch and dinner on board before settling in for your overnight cruise stay."
          ],
          accommodation: "Overnight aboard the Nile cruise.",
          meals: "Breakfast, lunch and dinner.",
          travel: "Domestic flight from Cairo to Aswan, local sightseeing and transfer to the cruise."
        },
        {
          day: 4,
          title: "Abu Simbel and Kom Ombo Temple",
          image: "https://images.pexels.com/photos/267684/pexels-photo-267684.jpeg",
          paragraphs: [
            "Begin early with a breakfast box before travelling by air-conditioned vehicle to Abu Simbel.",
            "Visit the magnificent Abu Simbel Temple, renowned for its monumental statues and remarkable ancient architecture.",
            "In the afternoon, return to the Nile cruise and sail towards Kom Ombo.",
            "Visit Kom Ombo Temple before continuing the cruise towards Edfu. Enjoy lunch and dinner on board and spend the night aboard the vessel."
          ],
          accommodation: "Overnight aboard the Nile cruise.",
          meals: "Breakfast box, lunch and dinner.",
          travel: "Early-morning road excursion to Abu Simbel followed by Nile cruise sailing."
        },
        {
          day: 5,
          title: "Edfu Temple and Sailing to Luxor",
          image: "https://images.pexels.com/photos/262780/pexels-photo-262780.jpeg",
          paragraphs: [
            "Enjoy breakfast on board before visiting Edfu Temple, one of the important ancient temples along the Nile.",
            "After the visit, continue sailing towards Luxor.",
            "Lunch and dinner are served on board. Enjoy the cruise experience and an overnight stay aboard the vessel."
          ],
          accommodation: "Overnight aboard the Nile cruise.",
          meals: "Breakfast, lunch and dinner.",
          travel: "Edfu Temple excursion and Nile cruise sailing to Luxor."
        }
      ]
    },
    {
      id: "luxor",
      country: "Luxor",
      dayRange: "Day 6",
      image: "https://images.pexels.com/photos/3355732/pexels-photo-3355732.jpeg",
      imageAlt: "Ancient columns at a temple in Luxor",
      intro:
        "Explore the extraordinary ancient monuments of Luxor, including the royal burial grounds and celebrated temples, before flying back to Cairo.",
      days: [
        {
          day: 6,
          title: "Luxor Sightseeing and Return to Cairo",
          image: "https://images.pexels.com/photos/3355732/pexels-photo-3355732.jpeg",
          paragraphs: [
            "After breakfast on board, visit the Valley of the Kings, the Temple of Queen Hatshepsut and the Colossi of Memnon.",
            "Continue to Karnak Temple and Luxor Temple, two of the region's most celebrated historic landmarks.",
            "After sightseeing, transfer to Luxor Airport for your domestic flight to Cairo.",
            "On arrival in Cairo, transfer to your hotel for check-in and an overnight stay."
          ],
          accommodation: "Overnight in Cairo. Hotel name not specified in the source.",
          meals: "Breakfast.",
          travel: "Luxor sightseeing, airport transfer and domestic flight from Luxor to Cairo."
        }
      ]
    },
    {
      id: "cairo-and-alexandria",
      country: "Cairo and Alexandria",
      dayRange: "Days 7–8",
      image: "https://images.pexels.com/photos/1796730/pexels-photo-1796730.jpeg",
      imageAlt: "Historic architecture in Alexandria, Egypt",
      intro:
        "Enjoy free time in Cairo before taking a day trip to Alexandria, a historic Mediterranean city associated with Alexander the Great and its ancient heritage.",
      days: [
        {
          day: 7,
          title: "Cairo at Leisure",
          image: "https://images.pexels.com/photos/1796730/pexels-photo-1796730.jpeg",
          paragraphs: [
            "Enjoy a relaxed day in Cairo, with time available for independent exploration.",
            "Discover the city at your own pace, revisit favourite places or enjoy its local atmosphere.",
            "The source describes this as a free day for self-exploration and does not list any scheduled sightseeing."
          ],
          accommodation: "Overnight accommodation is not clearly specified for this day in the source.",
          meals: "Not specified in the source.",
          travel: "No scheduled transfers or sightseeing specified."
        },
        {
          day: 8,
          title: "Alexandria Excursion and Departure",
          image: "https://images.pexels.com/photos/1796730/pexels-photo-1796730.jpeg",
          paragraphs: [
            "After breakfast, travel to Alexandria, a historic city located on the Nile Delta and associated with the legacy of Alexander the Great.",
            "Visit the Catacombs of Kom El Shoqafa, an underground burial complex dating to the Ptolemaic period.",
            "Continue to Pompey's Pillar, a monumental granite column surrounded by archaeological remains.",
            "Explore Fort Qaitbay, built on the site associated with the ancient Lighthouse of Alexandria, followed by the Mosque of Abu al-Abbas al-Mursi.",
            "Visit Bibliotheca Alexandrina, the modern library built near the location of the ancient Library of Alexandria.",
            "At the end of the excursion, return to Cairo International Airport for your onward flight to India."
          ],
          accommodation: "No overnight stay specified; the source itinerary proceeds to the airport after the Alexandria excursion.",
          meals: "Breakfast.",
          travel: "Day trip to Alexandria and transfer to Cairo International Airport."
        }
      ]
    }
  ],

  included: [
    "All sightseeing tours by private vehicle as per the itinerary.",
    "Basic entrance fees and qualified English-speaking guide as per the itinerary.",
    "Transfers in Cairo, Luxor and Aswan, including airport, hotel and cruise transfers.",
    "Sightseeing entrances as specified in the programme.",
    "Medical insurance.",
    "Domestic flight from Cairo to Aswan.",
    "Domestic flight from Luxor to Cairo.",
    "3-star hotels with breakfast.",
    "Nile River Cruise."
  ],

  includedNote:
    "The source states that monuments and museums are viewed from outside unless specifically mentioned in the inclusions. The sightseeing list and cost-inclusion wording should be checked together before confirming which sites include interior entry. The source also describes the itinerary as two nights in Cairo, three nights on the Nile cruise and one night in Cairo, but the day-wise schedule appears to leave the Day 7 overnight arrangement unclear.",

  excluded: [
    "International airfare.",
    "5% GST on the total tour cost.",
    "5% TCS. The source notes that TCS may be 10% if PAN and Aadhaar are not linked.",
    "Visa charges.",
    "Meals not mentioned in the itinerary.",
    "Tourist city tax, payable directly by passengers at each hotel.",
    "Personal expenses, including laundry, tips, telephone calls, beverages and drinks.",
    "Mineral water during meals.",
    "Services not specifically mentioned in the inclusions.",
    "Any surcharge applicable during the travel dates.",
    "Entrance inside the Pyramids."
  ],

  travelInfo: [
    {
      country: "Egypt",
      blocks: [
        {
          icon: "wallet",
          title: "Currency",
          body: "The local currency is the Egyptian Pound (EGP). Keep some local currency available for personal purchases and small expenses."
        },
        {
          icon: "shield",
          title: "Travel Essentials",
          body: "Carry your passport, travel documents and booking confirmations. Comfortable walking shoes and sun protection are useful for temple and archaeological visits."
        },
        {
          icon: "stamp",
          title: "Visa",
          body: "Visa charges are excluded from the package. Check the applicable Egyptian entry requirements before travelling."
        },
        {
          icon: "calendar",
          title: "Best Time to Visit",
          body: "October to April is generally a comfortable period for exploring Egypt's historic sites and travelling through the Nile region."
        },
        {
          icon: "heart",
          title: "Local Experiences",
          body: "Discover ancient temples, traditional bazaars, Egyptian cuisine and the landscapes of the Nile through a memorable river cruise."
        }
      ]
    }
  ],

  travelInfoNote:
    "The itinerary is based on the January 2025 programme. Flight timings, entry arrangements, taxes and travel requirements should be reconfirmed for new travel dates.",

  relatedPackageIds: ['five-stans', 'ultimate-five-stans', 'silk-road-adventure'],
},
{
  slug: "new-zealand",
  title: "New Zealand: The Land of Natural Wonders",
  titleAccent: "Natural Wonders",
  headingBefore: "Discover",
  headingAccent: "New Zealand",
  eyebrow: "OCEANIA · NATURE · ADVENTURE · CULTURE",
  durationDays: 11,
  nights: 10,
  countries: 1,
  price: 700000,
  priceNote: "Price on request",
  bestTime: "November to April",
  heroImage: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
  heroAlt: "New Zealand's spectacular mountain and lake landscapes",

  overview: [
    "Adventure awaits in the land of the long white cloud. New Zealand is a nation of breathtaking landscapes, towering mountains, geothermal valleys and charming towns that offer something unique and exciting.",
    "This 11-day journey explores both the North and South Islands, beginning in Auckland. Discover the iconic Hobbiton Movie Set, experience the natural geothermal wonders of Rotorua and immerse yourself in the warmth of Maori culture and hospitality.",
    "Continue to the spectacular South Island, where Franz Josef Glacier, scenic rail journeys and extraordinary alpine landscapes await. Marvel at the beauty of Mount Cook, New Zealand's highest peak, and the turquoise waters of its glacial lakes.",
    "As the Maori would say, 'Nau Mai Haere Mai Ki Aotearoa' — Welcome to New Zealand."
  ],

  highlights: [
    {
      icon: "days",
      value: "11",
      label: "Days",
      note: "An 11-day New Zealand journey"
    },
    {
      icon: "countries",
      value: "1",
      label: "Country",
      note: "Explore New Zealand"
    },
    {
      icon: "cities",
      value: "7+",
      label: "Destinations",
      note: "Auckland, Rotorua, Christchurch, Franz Josef, Queenstown and more"
    },
    {
      icon: "heritage",
      value: "Maori",
      label: "Culture",
      note: "Experience traditional Maori hospitality"
    },
    {
      icon: "mountain",
      value: "Mt. Cook",
      label: "Alpine beauty",
      note: "Discover New Zealand's highest mountain"
    },
    {
      icon: "yurt",
      value: "Hobbiton",
      label: "Movie magic",
      note: "Explore the famous Lord of the Rings movie set"
    }
  ],

  summary: [
    {
      days: "Days 1–2",
      country: "New Zealand",
      places: "Auckland · Hobbiton Movie Set · Rotorua",
      stay: "Auckland / Rotorua"
    },
    {
      days: "Day 3",
      country: "New Zealand",
      places: "Wai-O-Tapu · Waimangu Volcanic Rift Valley · Te Pa Tu",
      stay: "Rotorua"
    },
    {
      days: "Days 4–5",
      country: "New Zealand",
      places: "Christchurch · TranzAlpine Railway · Arthur's Pass · Franz Josef",
      stay: "Christchurch / Franz Josef"
    },
    {
      days: "Day 6",
      country: "New Zealand",
      places: "Franz Josef Glacier",
      stay: "Franz Josef"
    },
    {
      days: "Days 7–8",
      country: "New Zealand",
      places: "Haast · Wanaka · Queenstown",
      stay: "Queenstown"
    },
    {
      days: "Days 9–10",
      country: "New Zealand",
      places: "Mount Cook · Lake Pukaki · Lake Tekapo · Christchurch",
      stay: "Mount Cook / Christchurch"
    },
    {
      days: "Day 11",
      country: "New Zealand",
      places: "Christchurch · Departure",
      stay: "Departure"
    }
  ],

  routeStops: [
    {
      label: "Auckland",
      country: "New Zealand",
      dayRange: "Day 1",
      coords: [-36.8509, 174.7645]
    },
    {
      label: "Hobbiton Movie Set",
      country: "New Zealand",
      dayRange: "Day 2",
      coords: [-37.8721, 175.6835]
    },
    {
      label: "Rotorua",
      country: "New Zealand",
      dayRange: "Days 2–4",
      coords: [-38.1368, 176.2497]
    },
    {
      label: "Wai-O-Tapu",
      country: "New Zealand",
      dayRange: "Day 3",
      coords: [-38.3552, 176.3667]
    },
    {
      label: "Christchurch",
      country: "New Zealand",
      dayRange: "Days 4–5 and 10–11",
      coords: [-43.5321, 172.6362]
    },
    {
      label: "Arthur's Pass",
      country: "New Zealand",
      dayRange: "Day 5",
      coords: [-42.9395, 171.5652]
    },
    {
      label: "Franz Josef Glacier",
      country: "New Zealand",
      dayRange: "Days 5–6",
      coords: [-43.4654, 170.1819]
    },
    {
      label: "Wanaka",
      country: "New Zealand",
      dayRange: "Day 7",
      coords: [-44.6946, 169.1362]
    },
    {
      label: "Queenstown",
      country: "New Zealand",
      dayRange: "Days 7–8",
      coords: [-45.0312, 168.6626]
    },
    {
      label: "Mount Cook",
      country: "New Zealand",
      dayRange: "Day 9",
      coords: [-43.7345, 170.0965]
    },
    {
      label: "Lake Pukaki",
      country: "New Zealand",
      dayRange: "Day 9",
      coords: [-44.1628, 170.1583]
    },
    {
      label: "Lake Tekapo",
      country: "New Zealand",
      dayRange: "Day 10",
      coords: [-44.0047, 170.477]
    }
  ],

  routeTitle: "A Journey Through New Zealand",
  routeDescription:
    "Explore the highlights of both islands, beginning in Auckland and travelling through Rotorua's geothermal landscapes before discovering the glaciers, alpine scenery and turquoise lakes of the South Island.",
  routeNote:
    "The first three days follow the uploaded programme. The remaining South Island route is a suggested continuation designed around the destinations mentioned in the PDF. Transport and flight arrangements should be confirmed before booking.",

  chapters: [
    {
      id: "north-island",
      country: "North Island",
      dayRange: "Days 1–3",
      image: "https://images.pexels.com/photos/2087391/pexels-photo-2087391.jpeg",
      imageAlt: "Beautiful New Zealand landscape",
      intro:
        "Begin your adventure in Auckland before travelling through the scenic countryside to Hobbiton and Rotorua. Discover the country's famous movie landscapes, colourful geothermal attractions and Maori culture.",
      days: [
        {
          day: 1,
          title: "Arrival in Auckland",
          image: "https://images.pexels.com/photos/3889855/pexels-photo-3889855.jpeg",
          paragraphs: [
            "Arrive in Auckland, New Zealand, and complete the immigration formalities at the airport.",
            "Board your transfer to the hotel after completing the arrival procedures.",
            "After completing the check-in formalities, take some time to rest following your long flight. Use this opportunity to adjust to the different time zone.",
            "Enjoy the remainder of the day at leisure."
          ],
          accommodation: "Overnight stay in Auckland. Hotel name not specified in the source.",
          meals: "Not specified in the source.",
          travel: "Airport arrival and hotel transfer."
        },
        {
          day: 2,
          title: "Transfer to Rotorua via Hobbiton Movie Set",
          image: "https://images.pexels.com/photos/1619353/pexels-photo-1619353.jpeg",
          paragraphs: [
            "Wake up and enjoy breakfast at the hotel before getting ready for the day's journey.",
            "Board your transfer and enjoy a scenic drive through the beautiful landscapes of New Zealand until you reach the Hobbiton Movie Set in Waikato.",
            "Spend approximately 30–45 minutes at the official Hobbiton Gift Shop, where you can browse souvenirs or enjoy a drink or bite at the famous Shire's Rest Café.",
            "Begin a two-hour guided tour of the 1,250-acre sheep farm, surrounded by the magnificent views of the Kaimai Ranges.",
            "During the tour, explore iconic locations including the Hobbit Holes, the Old Mill and the Double-Arched Bridge.",
            "Enjoy a complimentary drink at the Green Dragon Inn before continuing your journey to Rotorua."
          ],
          accommodation: "Overnight stay in Rotorua. Hotel name not specified in the source.",
          meals: "Breakfast. Complimentary drink at the Green Dragon Inn.",
          travel: "Road transfer to Rotorua via Hobbiton Movie Set."
        },
        {
          day: 3,
          title: "Wai-O-Tapu Thermal Wonderland and Te Pa Tu Cultural Evening",
          image: "https://images.pexels.com/photos/221471/pexels-photo-221471.jpeg",
          paragraphs: [
            "After breakfast at your hotel, get ready for another exciting day exploring the natural wonders of New Zealand.",
            "Board your transfer and enjoy a scenic drive through forests and farmlands.",
            "Arrive at Wai-O-Tapu Thermal Wonderland, home to some of New Zealand's largest boiling mud pools and spectacular geothermal formations.",
            "Enjoy an approximately one-hour guided tour through the colourful hot springs and remarkable thermal landscape.",
            "If the timing permits, witness the spectacular eruption of the Lady Knox Geyser.",
            "Continue to Waimangu Volcanic Rift Valley to discover the story of the 1886 Mount Tarawera eruption, which created this extraordinary geothermal landscape.",
            "In the evening, experience Te Pa Tu, a Maori cultural experience offering an introduction to indigenous traditions, performances, storytelling and hospitality."
          ],
          accommodation: "Overnight stay in Rotorua. Hotel name not specified in the source.",
          meals: "Breakfast. Other meals not specified in the source.",
          travel: "Guided geothermal sightseeing and evening cultural experience."
        }
      ]
    },
    {
      id: "south-island-west-coast",
      country: "South Island – West Coast",
      dayRange: "Days 4–6",
      image: "https://images.pexels.com/photos/2444429/pexels-photo-2444429.jpeg",
      imageAlt: "New Zealand's spectacular Southern Alps",
      intro:
        "Continue to the South Island and discover dramatic mountain scenery, spectacular rail journeys and the magnificent Franz Josef Glacier. This region showcases some of New Zealand's most impressive natural landscapes.",
      days: [
        {
          day: 4,
          title: "Rotorua to Christchurch",
          image: "https://images.pexels.com/photos/2104882/pexels-photo-2104882.jpeg",
          paragraphs: [
            "Enjoy breakfast at your hotel before completing the check-out formalities.",
            "Transfer to the airport for your journey to the South Island.",
            "Fly to Christchurch, the largest city in the South Island, known for its gardens, heritage architecture and relaxed atmosphere.",
            "On arrival, transfer to your hotel and check in.",
            "Spend the remainder of the day at leisure, enjoying the city's atmosphere and surroundings."
          ],
          accommodation: "Overnight stay in Christchurch. Hotel name not specified in the source.",
          meals: "Breakfast, subject to hotel arrangements.",
          travel: "Transfer to the airport, domestic flight and hotel transfer. Flight routing to be confirmed."
        },
        {
          day: 5,
          title: "Scenic TranzAlpine Train and Journey to Franz Josef",
          image: "https://images.pexels.com/photos/163753/railway-train-railroad-transportation-163753.jpeg",
          paragraphs: [
            "After breakfast, make your way to the railway station for a memorable scenic rail journey through the Southern Alps.",
            "Board the famous TranzAlpine train and travel through some of New Zealand's most spectacular landscapes, including wide open plains, dramatic gorges, rivers and mountain scenery.",
            "Arrive in Greymouth and continue by road along the beautiful West Coast.",
            "Travel through forests, coastal landscapes and small settlements before reaching Franz Josef, a village renowned for its nearby glacier.",
            "Check in at your hotel and enjoy the evening at leisure."
          ],
          accommodation: "Overnight stay in Franz Josef. Hotel name not specified in the source.",
          meals: "Breakfast, subject to hotel arrangements.",
          travel: "TranzAlpine scenic train journey followed by road transfer to Franz Josef."
        },
        {
          day: 6,
          title: "Explore Franz Josef Glacier",
          image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
          paragraphs: [
            "Enjoy breakfast before setting out to explore the spectacular Franz Josef region.",
            "Discover the dramatic alpine environment surrounding Franz Josef Glacier, one of the most famous natural attractions on New Zealand's West Coast.",
            "Enjoy the remarkable views of the surrounding mountains, glacier valleys and native rainforest.",
            "Spend time exploring the designated walking tracks and viewpoints, depending on weather and local conditions.",
            "Return to your accommodation and enjoy a relaxing evening."
          ],
          accommodation: "Overnight stay in Franz Josef. Hotel name not specified in the source.",
          meals: "Breakfast, subject to hotel arrangements.",
          travel: "Local sightseeing and transfers around Franz Josef."
        }
      ]
    },
    {
      id: "south-island-lakes-and-alps",
      country: "South Island – Lakes and Mountains",
      dayRange: "Days 7–10",
      image: "https://images.pexels.com/photos/2440024/pexels-photo-2440024.jpeg",
      imageAlt: "Turquoise alpine lake surrounded by mountains in New Zealand",
      intro:
        "Travel through the scenic landscapes of the South Island, passing beautiful lakes and mountain valleys. Discover Queenstown, admire the spectacular views around Mount Cook and experience the turquoise waters that make this region so memorable.",
      days: [
        {
          day: 7,
          title: "Franz Josef to Queenstown via Wanaka",
          image: "https://images.pexels.com/photos/2104882/pexels-photo-2104882.jpeg",
          paragraphs: [
            "After breakfast, check out from your hotel and begin your scenic journey towards Queenstown.",
            "Travel through the spectacular West Coast landscapes, crossing the Haast Pass and enjoying views of mountains, forests and rivers along the way.",
            "Continue towards Wanaka, a charming lakeside town surrounded by mountain scenery.",
            "Enjoy time to appreciate the beautiful lake views and explore the town before continuing towards Queenstown.",
            "Arrive in Queenstown, check in at your hotel and enjoy the evening at leisure."
          ],
          accommodation: "Overnight stay in Queenstown. Hotel name not specified in the source.",
          meals: "Breakfast, subject to hotel arrangements.",
          travel: "Scenic road journey from Franz Josef to Queenstown via Wanaka."
        },
        {
          day: 8,
          title: "Discover Queenstown",
          image: "https://images.pexels.com/photos/753626/pexels-photo-753626.jpeg",
          paragraphs: [
            "Enjoy breakfast at your hotel before exploring Queenstown, one of New Zealand's most scenic resort towns.",
            "Discover the beautiful waterfront and enjoy views of Lake Wakatipu, surrounded by the Remarkables mountain range.",
            "Spend time exploring the town centre, local shops and scenic viewpoints.",
            "You may choose to enjoy optional activities such as a gondola ride, lake cruise or adventure experiences, subject to availability and additional cost.",
            "Return to your hotel for a relaxing evening."
          ],
          accommodation: "Overnight stay in Queenstown. Hotel name not specified in the source.",
          meals: "Breakfast, subject to hotel arrangements.",
          travel: "Local sightseeing in Queenstown."
        },
        {
          day: 9,
          title: "Queenstown to Mount Cook via Lake Pukaki",
          image: "https://images.pexels.com/photos/2440024/pexels-photo-2440024.jpeg",
          paragraphs: [
            "After breakfast, check out and begin your journey towards Mount Cook National Park.",
            "Travel through the beautiful landscapes of the South Island, enjoying the dramatic scenery of mountain ranges and open countryside.",
            "Stop near Lake Pukaki, famous for its striking turquoise-blue waters and magnificent views of Aoraki / Mount Cook.",
            "Continue towards Mount Cook Village, situated in the heart of the Southern Alps.",
            "Enjoy the remarkable alpine surroundings and spend the evening at your accommodation."
          ],
          accommodation: "Overnight stay near Mount Cook. Hotel name not specified in the source.",
          meals: "Breakfast, subject to hotel arrangements.",
          travel: "Scenic road transfer from Queenstown to Mount Cook via Lake Pukaki."
        },
        {
          day: 10,
          title: "Mount Cook to Christchurch via Lake Tekapo",
          image: "https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg",
          paragraphs: [
            "Wake up to the spectacular mountain scenery of Mount Cook and enjoy breakfast.",
            "Spend some time appreciating the beauty of Aoraki / Mount Cook, the highest peak in New Zealand.",
            "Continue your journey towards Lake Tekapo, known for its vivid turquoise waters and beautiful mountain backdrop.",
            "Enjoy a stop at the famous Church of the Good Shepherd and take in the surrounding alpine scenery.",
            "Continue to Christchurch, where you will check in at your hotel and enjoy your final evening in New Zealand."
          ],
          accommodation: "Overnight stay in Christchurch. Hotel name not specified in the source.",
          meals: "Breakfast, subject to hotel arrangements.",
          travel: "Road transfer from Mount Cook to Christchurch via Lake Tekapo."
        }
      ]
    },
    {
      id: "departure",
      country: "New Zealand",
      dayRange: "Day 11",
      image: "https://images.pexels.com/photos/3889855/pexels-photo-3889855.jpeg",
      imageAlt: "New Zealand city and waterfront scenery",
      intro:
        "Conclude your memorable New Zealand journey with beautiful memories of its landscapes, culture, glaciers, mountains and turquoise lakes.",
      days: [
        {
          day: 11,
          title: "Departure from Christchurch",
          image: "https://images.pexels.com/photos/3889855/pexels-photo-3889855.jpeg",
          paragraphs: [
            "Enjoy breakfast at your hotel and complete the check-out formalities.",
            "Depending on your flight schedule, spend some free time exploring the surroundings or relaxing at the hotel.",
            "Board your transfer to Christchurch International Airport for your onward journey.",
            "Depart New Zealand with wonderful memories of your 11-day adventure."
          ],
          accommodation: "No overnight stay. Departure day.",
          meals: "Breakfast, subject to hotel arrangements.",
          travel: "Hotel check-out and airport transfer."
        }
      ]
    }
  ],

  included: [
    "Airport arrival and hotel transfer in Auckland.",
    "Accommodation during the tour.",
    "Breakfast as per the hotel arrangements.",
    "Transfer from Auckland towards Rotorua via Hobbiton.",
    "Hobbiton Movie Set guided tour.",
    "Complimentary drink at the Green Dragon Inn.",
    "Wai-O-Tapu Thermal Wonderland visit.",
    "Waimangu Volcanic Rift Valley visit.",
    "Te Pa Tu Maori cultural evening.",
    "Transfers and sightseeing as per the confirmed itinerary.",
    "Scenic TranzAlpine train journey.",
    "Franz Josef Glacier region visit.",
    "Sightseeing around Queenstown, Wanaka, Mount Cook and Lake Tekapo as per the final programme.",
    "Airport transfers for departure."
  ],

  includedNote:
    "The uploaded PDF explicitly describes the Auckland arrival transfer, Hobbiton guided experience, Green Dragon Inn complimentary drink, Wai-O-Tapu guided tour, Waimangu visit and Te Pa Tu cultural evening. The remaining South Island arrangements are suggested additions to complete the 11-day journey. Accommodation categories, hotel names, flight arrangements, meals and attraction tickets must be confirmed with the supplier.",

  excluded: [
    "International airfare.",
    "Domestic airfare unless specifically included in the confirmed package.",
    "Visa charges and applicable travel documentation fees.",
    "Travel insurance.",
    "Meals and beverages not specifically mentioned.",
    "Optional activities and adventure experiences.",
    "Personal expenses, laundry, telephone calls and shopping.",
    "Tips and gratuities.",
    "Early check-in and late check-out charges.",
    "Hotel room upgrades and additional accommodation.",
    "Additional sightseeing not mentioned in the confirmed itinerary.",
    "Any additional charges arising from changes in travel arrangements or weather conditions."
  ],

  travelInfo: [
    {
      country: "New Zealand",
      blocks: [
        {
          icon: "wallet",
          title: "Currency",
          body: "The local currency is the New Zealand Dollar (NZD). Carry a suitable payment method and some local currency for personal expenses."
        },
        {
          icon: "shield",
          title: "Travel Essentials",
          body: "Carry your passport, travel documents and booking confirmations. Pack comfortable walking shoes, layered clothing and weather-appropriate outerwear for changing conditions."
        },
        {
          icon: "stamp",
          title: "Visa",
          body: "Check New Zealand's current visa or travel authorisation requirements based on your nationality before departure."
        },
        {
          icon: "calendar",
          title: "Best Time to Visit",
          body: "November to April is generally a pleasant period for exploring New Zealand, with warmer weather suitable for outdoor sightseeing."
        },
        {
          icon: "heart",
          title: "Local Experiences",
          body: "Experience Maori traditions, explore the famous Hobbiton movie landscape, discover geothermal wonders and enjoy the glaciers, alpine lakes and mountain scenery of the South Island."
        }
      ]
    }
  ],

  travelInfoNote:
    "New Zealand's weather can change quickly, especially around glacier and alpine regions. Outdoor activities, scenic train services and glacier access are subject to local operating conditions.",

  relatedPackageIds: ['classic-japan-tokyo-to-hiroshima', 'ultimate-five-stans', 'silk-road-adventure'],
},
];

export const findTravelItinerary = (slug: string): TravelItinerary | null =>
  TRAVEL_ITINERARIES.find((itinerary) => itinerary.slug === slug) ?? null;

export const travelSlugs = () => TRAVEL_ITINERARIES.map((itinerary) => itinerary.slug);

export const formatTravelPrice = (value: number) => `₹${value.toLocaleString('en-IN')}`;

export const totalDaysInChapters = (itinerary: TravelItinerary) =>
  itinerary.chapters.reduce((total, chapter) => total + chapter.days.length, 0);

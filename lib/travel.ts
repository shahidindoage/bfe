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
// 09/12/26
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
}
];

export const findTravelItinerary = (slug: string): TravelItinerary | null =>
  TRAVEL_ITINERARIES.find((itinerary) => itinerary.slug === slug) ?? null;

export const travelSlugs = () => TRAVEL_ITINERARIES.map((itinerary) => itinerary.slug);

export const formatTravelPrice = (value: number) => `₹${value.toLocaleString('en-IN')}`;

export const totalDaysInChapters = (itinerary: TravelItinerary) =>
  itinerary.chapters.reduce((total, chapter) => total + chapter.days.length, 0);

import media from "./media.json";
import heroVideoUrls from "./hero-videos.json";
import { photo } from "./site";

/**
 * Content data. In the full build this moves to a CMS / database; the shapes
 * below are what the pages expect.
 *
 * NOTE: project specifications (configurations, sizes, possession, RERA,
 * pricing) and all images are PLACEHOLDERS and must be verified with the
 * developer before going live.
 */

export type Status = "New Launch" | "Under Construction" | "Ready to Move";

/** One flat type in a project: shown on the Floor plans tab. */
export type Unit = { type: string; carpet: string; price: string };
/** One "at a glance" fact, e.g. Towers: 4. */
export type Fact = { label: string; value: string };

export type Project = {
  slug: string;
  name: string;
  developer: string; // developer slug
  location: string; // location slug
  address: string;
  status: Status;
  configurations: string;
  carpet: string;
  possession: string;
  price: string;
  rera: string;
  tagline: string;
  summary: string;
  description: string[];
  highlights: string[];
  amenities: string[];
  image: string;
  gallery: string[];
  /** Per-image alt text and label ("Artist's impression", "Representative image"), keyed by URL. */
  imageMeta?: Record<string, ImageMeta>;
  featured?: boolean;
  /** Short ribbon on the card. Use on one or two projects only. */
  ribbon?: string;
  units?: Unit[];
  facts?: Fact[];
  /** [latitude, longitude] for the map view; sample projects use projectCoords. */
  coords?: [number, number];
};

export type ImageMeta = { alt?: string; label?: string };

export type Developer = {
  slug: string;
  name: string;
  short: string;
  blurb: string;
};

export type Location = {
  slug: string;
  name: string;
  region: string;
  image: string;
  intro: string;
  body: string[];
  landmarks: string[];
};

/* ---------------------------------- Developers ---------------------------------- */

export const developers: Developer[] = [
  { slug: "lodha", name: "Lodha Group", short: "Lodha", blurb: "One of Mumbai's most prolific luxury developers, with landmark addresses across Worli and Malabar Hill." },
  { slug: "godrej-properties", name: "Godrej Properties", short: "Godrej", blurb: "The real estate arm of one of India's oldest business houses, known for design-led residential towers." },
  { slug: "oberoi-realty", name: "Oberoi Realty", short: "Oberoi", blurb: "A Mumbai developer recognised for meticulous construction and hospitality-grade residences." },
  { slug: "k-raheja-corp", name: "K Raheja Corp", short: "Raheja", blurb: "A long-established Mumbai name behind residential, commercial and hospitality landmarks." },
  { slug: "piramal-realty", name: "Piramal Realty", short: "Piramal", blurb: "Large-format, amenity-rich residences with a strong focus on open space and craftsmanship." },
  { slug: "rustomjee", name: "Rustomjee", short: "Rustomjee", blurb: "A developer with deep roots in Mumbai, delivering residences across the island city and suburbs." },
  { slug: "birla-estates", name: "Birla Estates", short: "Birla Estates", blurb: "The real estate venture of the Aditya Birla Group, with flagship towers in central Mumbai." },
  { slug: "ashwin-sheth-group", name: "Ashwin Sheth Group", short: "Sheth", blurb: "A Mumbai developer known for premium residential towers with generous layouts." },
  { slug: "kalpataru", name: "Kalpataru", short: "Kalpataru", blurb: "A Mumbai developer with a long record of premium residential projects across the city." },
  { slug: "hiranandani", name: "Hiranandani", short: "Hiranandani", blurb: "Developers of planned townships and residential towers across Mumbai and Navi Mumbai." },
  { slug: "tata-housing", name: "Tata Housing", short: "Tata Housing", blurb: "The residential development arm of the Tata Group." },
  { slug: "runwal", name: "Runwal Group", short: "Runwal", blurb: "A Mumbai developer with residential projects spanning the island city and suburbs." },
  { slug: "supreme-universal", name: "Supreme Universal", short: "Supreme", blurb: "A Mumbai developer with residential projects across the city's central and eastern suburbs." },
  { slug: "safal-group", name: "Safal Group", short: "Safal", blurb: "A Chembur-rooted developer with a long record of residential projects in the eastern suburbs." },
  { slug: "tridhaatu-realty", name: "Tridhaatu Realty", short: "Tridhaatu", blurb: "A Mumbai developer known for premium residential towers in Chembur and Matunga." },
  { slug: "meraki-habitats", name: "Meraki Habitats", short: "Meraki", blurb: "The developer of One Meraki, a gated multi-tower community in Chembur East." },
  { slug: "house-of-hiranandani", name: "House of Hiranandani", short: "House of Hiranandani", blurb: "The Hiranandani group's residential brand, behind planned communities across Mumbai, Thane and beyond." },
  { slug: "crest-ventures", name: "Crest Ventures", short: "Crest", blurb: "A Mumbai real estate and financial services group, developing golf-facing residences in Chembur." },
  { slug: "roswalt-realty", name: "Roswalt Realty", short: "Roswalt", blurb: "A Mumbai developer with residential projects across Chembur and the eastern suburbs." },
  { slug: "shree-krishna-group", name: "Shree Krishna Group (SKG)", short: "SKG", blurb: "A Chembur-based developer behind a long run of residential redevelopments across Chembur East." },
  { slug: "hubtown", name: "Hubtown", short: "Hubtown", blurb: "A listed Mumbai developer of residential and commercial projects, including the ten-acre Hubtown Seasons in Chembur." },
  { slug: "chandak-group", name: "Chandak Group", short: "Chandak", blurb: "A Mumbai developer with residential projects across the western and eastern suburbs." },
  { slug: "swastik-group", name: "Swastik Group", short: "Swastik", blurb: "A Mumbai developer with a series of residential buildings across Chembur." },
  { slug: "thapar-realtors", name: "Thapar Realtors", short: "Thapar", blurb: "A Chembur developer known for compact, well-located residential towers." },
  { slug: "heritage-group", name: "Heritage Group", short: "Heritage", blurb: "A Chembur developer with residential buildings across the neighbourhood." },
  { slug: "tricity-realty", name: "Tricity Inspired Realty", short: "Tricity", blurb: "A Mumbai developer of boutique residential towers in Chembur and the eastern suburbs." },
  { slug: "mahavir-group", name: "Mahavir Group", short: "Mahavir", blurb: "A Chembur developer behind the Arham series of residential towers in Chembur East." },
  { slug: "atul-projects", name: "Atul Projects", short: "Atul Projects", blurb: "A Mumbai developer with completed residential buildings in Chembur." },
  { slug: "omkar-realtors", name: "Omkar Realtors & Developers", short: "Omkar", blurb: "A Mumbai developer of landmark high-rise residences in Worli and the city's central suburbs." },
  { slug: "techno-group", name: "Techno Group", short: "Techno Group", blurb: "A Mumbai developer of boutique luxury residences in Worli." },
  { slug: "indiabulls-real-estate", name: "Indiabulls Real Estate", short: "Indiabulls", blurb: "A national developer behind large luxury residential towers in Worli and Lower Parel." },
  { slug: "embassy-group", name: "Embassy Group", short: "Embassy", blurb: "A leading Indian developer, bringing large-format luxury residences to Worli." },
  { slug: "aurum-ventures", name: "Aurum RealEstate", short: "Aurum", blurb: "A Mumbai developer of limited-edition luxury residences in Worli." },
  { slug: "avighna-india", name: "Avighna India", short: "Avighna", blurb: "A Worli-based developer of ultra-luxury residences on Dr. Annie Besant Road and in Lower Parel." },
  { slug: "prestige-group", name: "Prestige Group", short: "Prestige", blurb: "One of India's largest developers, with ultra-luxury sea-facing residences in Worli." },
  { slug: "sugee-group", name: "Sugee Group", short: "Sugee", blurb: "A Mumbai developer of sea-facing residential towers in Worli and Dadar." },
  { slug: "shree-naman-group", name: "Shree Naman Group", short: "Naman", blurb: "A Mumbai developer of super-luxury residences on Worli Sea Face." },
  { slug: "vraj-group", name: "Vraj Group", short: "Vraj", blurb: "A Mumbai developer of residential towers in Worli." },
  { slug: "provenance-land", name: "Provenance Land", short: "Provenance", blurb: "Developer of the Four Seasons Private Residences in Worli." },
  { slug: "shree-ram-urban", name: "Shree Ram Urban Infrastructure", short: "Shree Ram Urban", blurb: "Developer of Palais Royale, one of Mumbai's tallest residential towers, in Worli." },
  { slug: "raymond-realty", name: "Raymond Realty", short: "Raymond", blurb: "The real estate arm of the Raymond Group, building large gated communities in Wadala, Sion and Thane." },
  { slug: "ajmera-group", name: "Ajmera Group", short: "Ajmera", blurb: "A Mumbai developer behind the Ajmera i-Land towers and Ajmera Manhattan in Wadala." },
  { slug: "siddha-group", name: "Siddha Group", short: "Siddha", blurb: "A developer of high-rise residential towers in Wadala and across Mumbai and Kolkata." },
  { slug: "dosti-realty", name: "Dosti Realty", short: "Dosti", blurb: "A Mumbai developer of large gated communities in Wadala, Sion and Thane." },
  { slug: "lt-realty", name: "L&T Realty", short: "L&T Realty", blurb: "The real estate arm of Larsen & Toubro, known for engineering-led residential towers such as Crescent Bay in Parel." },
  { slug: "peninsula-land", name: "Peninsula Land", short: "Peninsula", blurb: "An Ashok Piramal Group developer behind Ashok Towers, Ashok Gardens, Celestia Spaces and Salsette 27 in central Mumbai." },
  { slug: "bombay-realty", name: "Bombay Realty", short: "Bombay Realty", blurb: "The Wadia Group's real estate arm, developer of Island City Center on the former Bombay Dyeing mill land in Dadar East." },
  { slug: "bhoomi-group", name: "Bhoomi Group", short: "Bhoomi", blurb: "A Mumbai developer of large mill-land residential towers in Parel and Lalbaug." },
  { slug: "goshar-alliance", name: "Goshar Alliance", short: "Goshar", blurb: "A Mumbai developer of boutique residential towers in Matunga East." },
  { slug: "lokhandwala-infrastructure", name: "Lokhandwala Infrastructure", short: "Lokhandwala", blurb: "Developer of Lokhandwala Minerva, one of Mumbai's tallest residential towers, at Mahalaxmi." },
  { slug: "wadhwa-group", name: "The Wadhwa Group", short: "Wadhwa", blurb: "A Mumbai developer behind 25 South in Prabhadevi and large residential projects across the city." },
  { slug: "ahuja-constructions", name: "Ahuja Constructions", short: "Ahuja", blurb: "Developer of Ahuja Towers, a landmark residential tower in Prabhadevi." },
  { slug: "rohan-lifescapes", name: "Rohan Lifescapes", short: "Rohan", blurb: "A Mumbai developer of residential towers, including Aquino in Prabhadevi." },
  { slug: "man-infraconstruction", name: "Man Infraconstruction (MICL)", short: "MICL", blurb: "A Mumbai developer and contractor behind Aaradhya Avaan in Tardeo." },
  { slug: "ym-infra", name: "YM Infra and Sheth Creators", short: "YM Infra", blurb: "Joint developers of One Marina at Marine Lines." },
  { slug: "shapoorji-pallonji", name: "Shapoorji Pallonji Real Estate", short: "Shapoorji Pallonji", blurb: "The real estate arm of one of India's oldest construction groups, with landmark South Mumbai residences." },
  { slug: "dhuleva-group", name: "Dhuleva Group", short: "Dhuleva", blurb: "A South Mumbai developer of boutique residences in Malabar Hill." },
  { slug: "prescon-group", name: "Prescon Group", short: "Prescon", blurb: "A Mumbai developer of residential towers in Mahim and the western suburbs." },
  { slug: "adani-realty", name: "Adani Realty", short: "Adani", blurb: "The real estate arm of the Adani Group, with luxury residences at BKC and Bandra Reclamation." },
  { slug: "raveshia-realty", name: "Raveshia Realty", short: "Raveshia", blurb: "A Mumbai developer partnering with Tonino Lamborghini on branded residences at Bandra Bay." },
  { slug: "mj-shah-group", name: "MJ Shah Group", short: "MJ Shah", blurb: "A Mumbai developer of luxury residences in Bandra West." },
  { slug: "flowline-developers", name: "Flowline Developers", short: "Flowline", blurb: "Developer of DLH Signature at Bandra Reclamation." },
  { slug: "inspira-realty", name: "Inspira Realty", short: "Inspira", blurb: "A Mumbai developer of residential towers in Bandra West." },
  { slug: "lotus-developers", name: "Lotus Developers", short: "Lotus", blurb: "A Mumbai developer of residences in Worli and Lower Parel." },
];

/* ---------------------------------- Locations ---------------------------------- */

export const locations: Location[] = [
  {
    slug: "worli",
    name: "Worli",
    region: "South Bombay",
    image: photo("1562979314-bee7453e911c"),
    intro: "Sea-facing towers, the Sea Link at your doorstep, and the city's most sought-after new addresses.",
    body: [
      "Worli has become the address of choice for Mumbai's new luxury. Its seafront skyline now holds many of the city's most anticipated residential towers, with uninterrupted views of the Arabian Sea and the Bandra Worli Sea Link.",
      "Connectivity is a large part of the appeal: the Coastal Road, Sea Link and proximity to Lower Parel and BKC make Worli unusually well placed for those who work across the city.",
    ],
    landmarks: ["Bandra Worli Sea Link", "Worli Sea Face", "Coastal Road", "Four Seasons", "Nehru Planetarium"],
  },
  {
    slug: "malabar-hill",
    name: "Malabar Hill",
    region: "South Bombay",
    image: photo("1567157577867-05ccb1388e66"),
    intro: "Mumbai's most established residential hill. Quiet, green and rarely available.",
    body: [
      "Malabar Hill has long been the most prestigious residential neighbourhood in the city. Tree-lined lanes, low density and views over the Queen's Necklace give it a character few other addresses can match.",
      "New supply is scarce, which is precisely why primary launches here are so closely watched.",
    ],
    landmarks: ["Hanging Gardens", "Kamala Nehru Park", "Walkeshwar", "Banganga Tank", "Marine Drive"],
  },
  {
    slug: "mahalaxmi",
    name: "Mahalaxmi",
    region: "South Bombay",
    image: photo("1566552881560-0be862a7c445"),
    intro: "Racecourse views and central access, between the old city and the new business districts.",
    body: [
      "Mahalaxmi sits at the centre of the island city. Residences here look out over the Mahalaxmi Racecourse and the sea, while remaining minutes from Worli, Lower Parel and Tardeo.",
      "A wave of large-format redevelopment has brought some of the city's most generous floor plans to the neighbourhood.",
    ],
    landmarks: ["Mahalaxmi Racecourse", "Haji Ali", "Willingdon Club", "Mahalaxmi Temple"],
  },
  {
    slug: "prabhadevi",
    name: "Prabhadevi",
    region: "South Bombay",
    image: photo("1595658658481-d53d3f999875"),
    intro: "A coastal neighbourhood between Worli and Dadar with a growing collection of sea-view towers.",
    body: [
      "Prabhadevi combines a settled, residential feel with direct access to the sea face and the business districts of Worli and Lower Parel.",
      "It offers some of the best value for sea-facing primary residences in the south of the city.",
    ],
    landmarks: ["Siddhivinayak Temple", "Ravindra Natya Mandir", "Dadar Chowpatty", "Worli Sea Face"],
  },
  {
    slug: "lower-parel",
    name: "Lower Parel",
    region: "South Bombay",
    image: photo("1477959858617-67f85cf4f1df"),
    intro: "Former mill lands turned into the city's most vibrant mixed-use district.",
    body: [
      "Lower Parel's transformation from mill district to business and lifestyle hub has made it one of the most dynamic residential markets in Mumbai.",
      "Residents live minutes from offices, dining and retail, with high-rise towers offering views over the sea and the racecourse.",
    ],
    landmarks: ["Phoenix Palladium", "Kamala Mills", "High Street Phoenix", "One Indiabulls Centre"],
  },
  {
    slug: "tardeo",
    name: "Tardeo",
    region: "South Bombay",
    // PLACEHOLDER: aerial Mumbai night skyline until a Tardeo photograph is added
    image: "https://ik.imagekit.io/BlueprintXRealty/blueprintx/site/hero-south-bombay-aerial-night.jpg",
    intro: "Between Malabar Hill and Mahalaxmi, with some of the city's tallest new towers.",
    body: [
      "Tardeo sits at the heart of South Bombay, between Malabar Hill, Mahalaxmi and Grant Road, and has become home to some of Mumbai's tallest residential towers, by Lodha, MICL and Shapoorji Pallonji.",
      "Breach Candy, Pedder Road and Altamount Road are minutes away, and the Coastal Road puts Worli and Bandra a short drive north.",
    ],
    landmarks: ["Haji Ali", "Breach Candy", "Tardeo AC Market", "Mahalaxmi Racecourse", "Coastal Road"],
  },
  {
    slug: "marine-lines",
    name: "Marine Lines",
    region: "South Bombay",
    // PLACEHOLDER: aerial Mumbai night skyline until a Marine Lines photograph is added
    image: "https://ik.imagekit.io/BlueprintXRealty/blueprintx/site/hero-south-bombay-aerial-night.jpg",
    intro: "Marine Drive's Queen's Necklace, steps from new towers in Marine Lines and Gamdevi.",
    body: [
      "Marine Lines and neighbouring Gamdevi sit just behind Marine Drive, the city's most famous promenade, with new towers rising among South Bombay's art deco buildings.",
      "Nariman Point, Fort and the Bombay Hospital are minutes away, and the Coastal Road links the area to Worli and Bandra.",
    ],
    landmarks: ["Marine Drive", "Girgaon Chowpatty", "Marine Lines Station", "Bombay Hospital", "Coastal Road"],
  },
  {
    slug: "mahim",
    name: "Mahim",
    region: "Central Mumbai",
    // PLACEHOLDER: aerial Mumbai night skyline until a Mahim photograph is added
    image: "https://ik.imagekit.io/BlueprintXRealty/blueprintx/site/hero-south-bombay-aerial-night.jpg",
    intro: "Mahim Bay views between Bandra and Dadar, with a new wave of sea-facing towers.",
    body: [
      "Mahim looks out over Mahim Bay towards Bandra, with new sea-facing towers by L&T Realty and Raymond joining its old residential lanes.",
      "The Bandra Worli Sea Link, Shivaji Park and Dadar are minutes away, and both the Western and Central railway lines are close by.",
    ],
    landmarks: ["Mahim Bay", "Mahim Fort", "Shivaji Park", "Bandra Worli Sea Link", "Mahim Station"],
  },
  {
    slug: "bandra-west",
    name: "Bandra West",
    region: "Western Suburbs",
    // PLACEHOLDER: aerial Mumbai night skyline until a Bandra West photograph is added
    image: "https://ik.imagekit.io/BlueprintXRealty/blueprintx/site/hero-south-bombay-aerial-night.jpg",
    intro: "The queen of the suburbs: sea-facing towers on Carter Road, Pali Hill and Bandra Bay.",
    body: [
      "Bandra West is Mumbai's most sought-after suburban address, from the bungalows of Pali Hill to the sea-facing towers of Carter Road, Bandstand and the new Bandra Bay (Bandra Reclamation).",
      "The Bandra Worli Sea Link puts South Bombay minutes away, BKC is next door, and the Coastal Road extension connects it to Juhu and the western suburbs.",
    ],
    landmarks: ["Bandstand", "Carter Road", "Pali Hill", "Mount Mary", "Bandra Worli Sea Link"],
  },
  {
    slug: "bandra-east",
    name: "Bandra East",
    region: "Western Suburbs",
    // PLACEHOLDER: aerial Mumbai night skyline until a Bandra East photograph is added
    image: "https://ik.imagekit.io/BlueprintXRealty/blueprintx/site/hero-south-bombay-aerial-night.jpg",
    intro: "Homes next to BKC, Mumbai's business district.",
    body: [
      "Bandra East sits right beside Bandra Kurla Complex (BKC), Mumbai's main business district, with new towers by Raymond, Rustomjee and Adani in Kala Nagar and the BKC Annexe.",
      "Bandra station, the Western Express Highway and the upcoming metro lines make it one of the best-connected neighbourhoods in the city.",
    ],
    landmarks: ["BKC", "Kala Nagar", "Bandra Station", "Western Express Highway", "Jio World Centre"],
  },
  {
    slug: "juhu",
    name: "Juhu",
    region: "Western Suburbs",
    // PLACEHOLDER: aerial Mumbai night skyline until a Juhu photograph is added
    image: "https://ik.imagekit.io/BlueprintXRealty/blueprintx/site/hero-south-bombay-aerial-night.jpg",
    intro: "Juhu Beach, film-star bungalows and a handful of rare new towers.",
    body: [
      "Juhu is one of Mumbai's most exclusive residential addresses, known for its beach, its film-industry bungalows and very few new developments.",
      "The airport is minutes away, and the Coastal Road and Western Express Highway connect Juhu to Bandra, BKC and South Bombay.",
    ],
    landmarks: ["Juhu Beach", "JVPD Scheme", "Juhu Tara Road", "Mumbai Airport", "Prithvi Theatre"],
  },
  {
    slug: "parel",
    name: "Parel",
    region: "Central Mumbai",
    // PLACEHOLDER: aerial Mumbai night skyline until a Parel photograph is added
    image: "https://ik.imagekit.io/BlueprintXRealty/blueprintx/site/hero-south-bombay-aerial-night.jpg",
    intro: "Mill-land towers in the heart of the city, minutes from Lower Parel and the Eastern Freeway.",
    body: [
      "Parel has turned its old textile mill lands into some of central Mumbai's tallest residential towers, by developers such as L&T Realty, Lodha, Runwal, Kalpataru and Bhoomi.",
      "It sits between Lower Parel's offices and the Eastern Freeway, with the Tata Memorial and KEM hospitals, Parel and Elphinstone stations and the Atal Setu approach close by.",
    ],
    landmarks: ["Tata Memorial Hospital", "KEM Hospital", "Parel Station", "Eastern Freeway", "Lalbaug"],
  },
  {
    slug: "sewri",
    name: "Sewri",
    region: "Central Mumbai",
    // PLACEHOLDER: aerial Mumbai night skyline until a Sewri photograph is added
    image: "https://ik.imagekit.io/BlueprintXRealty/blueprintx/site/hero-south-bombay-aerial-night.jpg",
    intro: "Harbour views and the Atal Setu at the doorstep, between Parel and the Eastern Freeway.",
    body: [
      "Sewri looks out over the harbour and the mudflats famous for their winter flamingos, with new towers by Lodha and Rustomjee joining established Peninsula and Dosti addresses.",
      "The Atal Setu (Mumbai Trans Harbour Link) starts here, putting Navi Mumbai minutes away, and the Eastern Freeway connects Sewri to South Bombay.",
    ],
    landmarks: ["Atal Setu", "Sewri Flamingo Point", "Sewri Fort", "Eastern Freeway", "Parel"],
  },
  {
    slug: "matunga",
    name: "Matunga",
    region: "Central Mumbai",
    // PLACEHOLDER: aerial Mumbai night skyline until a Matunga photograph is added
    image: "https://ik.imagekit.io/BlueprintXRealty/blueprintx/site/hero-south-bombay-aerial-night.jpg",
    intro: "Five Gardens, old Bombay charm and a new generation of premium towers.",
    body: [
      "Matunga is one of Mumbai's most loved residential neighbourhoods, built around the Five Gardens, King's Circle and a famous food and temple culture.",
      "New towers by Godrej and Rustomjee bring larger, modern homes to its tree-lined streets, with Dadar, Sion and BKC all close by and both Central and Western line stations on hand.",
    ],
    landmarks: ["Five Gardens", "King's Circle", "Matunga Station", "Ruia and Podar colleges", "Dadar"],
  },
  {
    slug: "dadar",
    name: "Dadar",
    region: "Central Mumbai",
    // PLACEHOLDER: aerial Mumbai night skyline until a Dadar photograph is added
    image: "https://ik.imagekit.io/BlueprintXRealty/blueprintx/site/hero-south-bombay-aerial-night.jpg",
    intro: "The city's most central address, with new towers on its former mill lands.",
    body: [
      "Dadar is the geographic heart of Mumbai, with Shivaji Park, the Dadar flower market and two railway lines meeting at one of the city's busiest stations.",
      "On the eastern side, Bombay Realty's Island City Center has brought large three to five bedroom residences to the former Bombay Dyeing mill land, minutes from the Eastern Freeway.",
    ],
    landmarks: ["Dadar Station", "Shivaji Park", "Hindmata", "Eastern Freeway", "Naigaon"],
  },
  {
    slug: "byculla",
    name: "Byculla",
    region: "South Mumbai",
    // PLACEHOLDER: aerial Mumbai night skyline until a Byculla photograph is added
    image: "https://ik.imagekit.io/BlueprintXRealty/blueprintx/site/hero-south-bombay-aerial-night.jpg",
    intro: "Heritage, the Rani Baug gardens and new high-rises at the edge of South Bombay.",
    body: [
      "Byculla mixes old Bombay heritage, from the Bhau Daji Lad Museum to the Rani Baug gardens, with tall new towers by Piramal Realty and Peninsula Land.",
      "It sits at the northern edge of South Bombay, with Mahalaxmi, Parel and Fort a short drive away and the Eastern Freeway close by.",
    ],
    landmarks: ["Rani Baug (Jijamata Udyan)", "Bhau Daji Lad Museum", "Byculla Station", "Mahalaxmi", "Eastern Freeway"],
  },
  {
    slug: "wadala",
    name: "Wadala",
    region: "Central Mumbai",
    // PLACEHOLDER: aerial Mumbai night skyline until a Wadala photograph is added
    image: "https://ik.imagekit.io/BlueprintXRealty/blueprintx/site/hero-south-bombay-aerial-night.jpg",
    intro: "Central Mumbai's new skyline: large gated towers with the Eastern Freeway at the gate.",
    body: [
      "Wadala has grown into one of central Mumbai's most active residential markets, with large gated communities by Lodha, Godrej, Raymond, Dosti and Ajmera rising around the Eastern Freeway and Bhakti Park.",
      "The Eastern Freeway puts South Bombay a short drive away, BKC and Sion are minutes away, and the monorail and upcoming metro lines connect Wadala to the rest of the city.",
    ],
    landmarks: ["Eastern Freeway", "Bhakti Park", "IMAX Wadala", "Wadala Monorail", "Antop Hill"],
  },
  {
    slug: "sion",
    name: "Sion",
    region: "Central Mumbai",
    image: photo("1480714378408-67cf0d13bc1b"),
    intro: "Well-connected central Mumbai, with premium towers close to the Eastern Freeway and BKC.",
    body: [
      "Sion's central location gives quick access to both South Bombay and the suburbs, with the Eastern Freeway and BKC close by.",
      "Recent premium launches have brought larger homes and resort-style amenities to the neighbourhood.",
    ],
    landmarks: ["Eastern Freeway", "Sion Fort", "BKC", "King's Circle"],
  },
  {
    slug: "chembur",
    name: "Chembur",
    region: "Eastern Suburbs",
    // PLACEHOLDER: aerial Mumbai night skyline until a Chembur photograph is added
    image: "https://ik.imagekit.io/BlueprintXRealty/blueprintx/site/hero-south-bombay-aerial-night.jpg",
    intro: "Leafy, established and quickly rising: golf-course views with the Eastern Freeway on the doorstep.",
    body: [
      "Chembur pairs an old, tree-lined residential character with some of the most anticipated new launches in the eastern suburbs. The Bombay Presidency Golf Club, Diamond Garden and Deonar Farm Road give it a calm, green core.",
      "The Eastern Freeway puts South Bombay within easy reach, while the Santacruz-Chembur Link Road, Sion-Panvel Highway and the monorail connect it to BKC, the airport and Navi Mumbai.",
    ],
    landmarks: ["Bombay Presidency Golf Club", "Diamond Garden", "Eastern Freeway", "RK Studios", "Chembur Monorail"],
  },
];

/* ----------------------------------- Projects ----------------------------------- */

const commonAmenities = [
  "Concierge & valet",
  "Temperature-controlled pool",
  "Fully equipped gymnasium",
  "Residents' lounge",
  "Landscaped podium",
  "Multi-tier security",
];

export const projects: Project[] = [
  {
    slug: "trump-tower-mumbai",
    name: "Trump Tower Mumbai",
    developer: "lodha",
    location: "worli",
    address: "Worli, Mumbai",
    status: "Ready to Move",
    configurations: "4 BHK Residences",
    carpet: "3,000 to 4,000 sq. ft.",
    possession: "Ready",
    price: "On request",
    rera: "P519000XXXXX",
    tagline: "A landmark residence on the Worli skyline.",
    summary: "Branded residences with sweeping views of the Arabian Sea and the city.",
    description: [
      "Rising over Worli, Trump Tower Mumbai offers large residences finished to an international standard, with a design language defined by glass, light and height.",
      "Every home is planned to capture the sea and the city, with spacious living areas, private elevator lobbies and a full suite of resident services.",
    ],
    highlights: ["Sea and city views", "Private elevator lobbies", "Branded residence services", "Central Worli address"],
    amenities: commonAmenities,
    image: photo("1496568816309-51d7c20e3b21"),
    gallery: [photo("1503174971373-b1f69850bded"), photo("1616594039964-ae9021a400a0"), photo("1600607687920-4e2a09cf159d")],
    featured: true,
  },
  {
    slug: "godrej-trilogy",
    name: "Godrej Trilogy",
    developer: "godrej-properties",
    location: "worli",
    address: "Worli, Mumbai",
    status: "Under Construction",
    configurations: "3 & 4 BHK Residences",
    carpet: "1,800 to 3,600 sq. ft.",
    possession: "2028 (est.)",
    price: "On request",
    rera: "P519000XXXXX",
    tagline: "Three towers, one seafront address.",
    summary: "A trio of towers in the heart of Worli with expansive sea-facing residences.",
    description: [
      "Godrej Trilogy brings three residential towers to one of Worli's best-connected plots. The homes are designed around light and openness, with wide decks facing the sea.",
      "Residents share an extensive amenity level with landscaped gardens, wellness spaces and a clubhouse.",
    ],
    highlights: ["Three-tower development", "Sea-facing decks", "Clubhouse & wellness floor", "Minutes from the Sea Link"],
    amenities: commonAmenities,
    image: photo("1582407947304-fd86f028f716"),
    gallery: [photo("1600210492486-724fe5c67fb0"), photo("1600607687939-ce8a6c25118c"), photo("1600585152220-90363fe7e115")],
    ribbon: "New launch",
    featured: true,
  },
  {
    slug: "beaumonte",
    name: "Beaumonte",
    developer: "ashwin-sheth-group",
    location: "sion",
    address: "Sion, Mumbai",
    status: "Under Construction",
    configurations: "3 & 4 BHK Residences",
    carpet: "1,600 to 2,800 sq. ft.",
    possession: "2027 (est.)",
    price: "On request",
    rera: "P519000XXXXX",
    tagline: "Generous homes with a resort at their foot.",
    summary: "Premium towers in central Mumbai with large layouts and resort-style amenities.",
    description: [
      "Beaumonte pairs large, well-planned residences with an amenity offering usually found only in resort developments.",
      "Its central location gives residents quick access to South Bombay, BKC and the Eastern Freeway.",
    ],
    highlights: ["Large layouts", "Resort-style amenities", "Central connectivity", "Landscaped open spaces"],
    amenities: commonAmenities,
    image: photo("1597047084897-51e81819a499"),
    gallery: [photo("1600566753086-00f18fb6b3ea"), photo("1618221195710-dd6b41faaea6"), photo("1617806118233-18e1de247200")],
    featured: true,
  },
  {
    slug: "lodha-malabar",
    name: "Lodha Malabar",
    developer: "lodha",
    location: "malabar-hill",
    address: "Walkeshwar, Malabar Hill",
    status: "Under Construction",
    configurations: "4 & 5 BHK Residences",
    carpet: "3,500 to 6,000 sq. ft.",
    possession: "2027 (est.)",
    price: "On request",
    rera: "P519000XXXXX",
    tagline: "Malabar Hill, above the Queen's Necklace.",
    summary: "Rare new residences on Mumbai's most prestigious hill, overlooking the sea.",
    description: [
      "Set on Walkeshwar Road, Lodha Malabar is one of very few new residential developments on Malabar Hill.",
      "Residences are large and few in number, with views over the Arabian Sea and the curve of Marine Drive.",
    ],
    highlights: ["Malabar Hill address", "Views over Marine Drive", "Limited residences", "Large-format homes"],
    amenities: commonAmenities,
    image: photo("1503174971373-b1f69850bded"),
    gallery: [photo("1600573472550-8090b5e0745e"), photo("1631679706909-1844bbd07221"), photo("1616594039964-ae9021a400a0")],
    ribbon: "Limited residences",
    featured: true,
  },
  {
    slug: "three-sixty-west",
    name: "Three Sixty West",
    developer: "oberoi-realty",
    location: "worli",
    address: "Worli, Mumbai",
    status: "Ready to Move",
    configurations: "4 & 5 BHK Residences",
    carpet: "5,000 to 7,000 sq. ft.",
    possession: "Ready",
    price: "On request",
    rera: "P519000XXXXX",
    tagline: "Among the tallest residences in the city.",
    summary: "Ultra-luxury residences in one of Worli's defining twin towers.",
    description: [
      "Three Sixty West is a twin-tower development on Worli's Annie Besant Road, combining private residences with hospitality.",
      "The residences are among the largest in the city, with panoramic views and hotel-grade services.",
    ],
    highlights: ["Panoramic views", "Hospitality services", "Very large layouts", "Iconic twin towers"],
    amenities: commonAmenities,
    image: photo("1486406146926-c627a92ad1ab"),
    gallery: [photo("1600121848594-d8644e57abab"), photo("1600566752355-35792bedcfea"), photo("1600607687920-4e2a09cf159d")],
    featured: true,
  },
  {
    slug: "raheja-vivarea",
    name: "Raheja Vivarea",
    developer: "k-raheja-corp",
    location: "mahalaxmi",
    address: "Mahalaxmi, Mumbai",
    status: "Ready to Move",
    configurations: "3, 4 & 5 BHK Residences",
    carpet: "2,000 to 4,500 sq. ft.",
    possession: "Ready",
    price: "On request",
    rera: "P519000XXXXX",
    tagline: "Racecourse and sea, from every room.",
    summary: "Established luxury towers overlooking the Mahalaxmi Racecourse and the sea.",
    description: [
      "Raheja Vivarea offers spacious residences with open views across the Mahalaxmi Racecourse and the Arabian Sea.",
      "Set within landscaped grounds, it is one of the area's most established luxury addresses.",
    ],
    highlights: ["Racecourse views", "Landscaped grounds", "Established address", "Central location"],
    amenities: commonAmenities,
    image: photo("1600573472550-8090b5e0745e"),
    gallery: [photo("1560448204-e02f11c3d0e2"), photo("1600607687939-ce8a6c25118c"), photo("1618221195710-dd6b41faaea6")],
    featured: true,
  },
  {
    slug: "piramal-mahalaxmi",
    name: "Piramal Mahalaxmi",
    developer: "piramal-realty",
    location: "mahalaxmi",
    address: "Mahalaxmi, Mumbai",
    status: "Under Construction",
    configurations: "2, 3 & 4 BHK Residences",
    carpet: "1,000 to 2,800 sq. ft.",
    possession: "2028 (est.)",
    price: "On request",
    rera: "P519000XXXXX",
    tagline: "Sea and racecourse views in central Mumbai.",
    summary: "Tall residential towers with views across the racecourse and the sea.",
    description: [
      "Piramal Mahalaxmi brings tall residential towers to the centre of the island city, with views stretching over the racecourse to the sea.",
      "The development places an emphasis on open space, with an elevated amenity deck and landscaped gardens.",
    ],
    highlights: ["Racecourse and sea views", "Elevated amenity deck", "Central location", "Range of configurations"],
    amenities: commonAmenities,
    image: photo("1449157291145-7efd050a4d0e"),
    gallery: [photo("1600210492486-724fe5c67fb0"), photo("1617806118233-18e1de247200"), photo("1631679706909-1844bbd07221")],
  },
  {
    slug: "rustomjee-crown",
    name: "Rustomjee Crown",
    developer: "rustomjee",
    location: "prabhadevi",
    address: "Prabhadevi, Mumbai",
    status: "Under Construction",
    configurations: "3 & 4 BHK Residences",
    carpet: "1,500 to 3,200 sq. ft.",
    possession: "2026 (est.)",
    price: "On request",
    rera: "P519000XXXXX",
    tagline: "Three towers on the Prabhadevi coast.",
    summary: "Sea-view residences close to Worli and Dadar, with an extensive clubhouse.",
    description: [
      "Rustomjee Crown is a three-tower development in Prabhadevi, a short drive from Worli and Lower Parel.",
      "Residences are oriented to the sea, with a large clubhouse and recreational spaces for residents.",
    ],
    highlights: ["Sea-facing towers", "Large clubhouse", "Close to Worli", "Three-tower development"],
    amenities: commonAmenities,
    image: photo("1448630360428-65456885c650"),
    gallery: [photo("1600566753086-00f18fb6b3ea"), photo("1600585152220-90363fe7e115"), photo("1616594039964-ae9021a400a0")],
  },
  {
    slug: "birla-niyaara",
    name: "Birla Niyaara",
    developer: "birla-estates",
    location: "worli",
    address: "Worli, Mumbai",
    status: "Under Construction",
    configurations: "3 & 4 BHK Residences",
    carpet: "1,800 to 3,800 sq. ft.",
    possession: "2029 (est.)",
    price: "On request",
    rera: "P519000XXXXX",
    tagline: "A new flagship for central Worli.",
    summary: "Sea- and racecourse-facing residences in the Aditya Birla Group's Worli flagship.",
    description: [
      "Birla Niyaara is a multi-tower development in central Worli, close to the sea and the racecourse.",
      "Homes are designed for light and long views, supported by a wide range of amenities across several levels.",
    ],
    highlights: ["Central Worli", "Sea and racecourse views", "Multi-level amenities", "Flagship development"],
    amenities: commonAmenities,
    image: photo("1477959858617-67f85cf4f1df"),
    gallery: [photo("1600121848594-d8644e57abab"), photo("1560448204-e02f11c3d0e2"), photo("1600607687939-ce8a6c25118c")],
  },
];

/* ------------------------------ Resale & rental listings ------------------------------ */
/* PLACEHOLDER listings: replace with live inventory. */

export type Listing = {
  slug: string;
  title: string;
  area: string;
  city: "Mumbai" | "Navi Mumbai";
  type: "Resale" | "Rent";
  configuration: string;
  size: string;
  price: string;
  image: string;
};

export const listings: Listing[] = [
  { slug: "worli-sea-view-4bhk", title: "Sea-view residence", area: "Worli", city: "Mumbai", type: "Resale", configuration: "4 BHK", size: "2,850 sq. ft.", price: "₹ 14.5 Cr", image: photo("1600121848594-d8644e57abab") },
  { slug: "bandra-west-3bhk", title: "Pali Hill apartment", area: "Bandra West", city: "Mumbai", type: "Rent", configuration: "3 BHK", size: "1,900 sq. ft.", price: "₹ 4.2 L / month", image: photo("1560448204-e02f11c3d0e2") },
  { slug: "lower-parel-3bhk", title: "High-floor city home", area: "Lower Parel", city: "Mumbai", type: "Resale", configuration: "3 BHK", size: "1,650 sq. ft.", price: "₹ 7.8 Cr", image: photo("1617806118233-18e1de247200") },
  { slug: "juhu-4bhk", title: "Furnished family home", area: "Juhu", city: "Mumbai", type: "Rent", configuration: "4 BHK", size: "2,400 sq. ft.", price: "₹ 6.5 L / month", image: photo("1631679706909-1844bbd07221") },
  { slug: "powai-2bhk", title: "Lakeside apartment", area: "Powai", city: "Mumbai", type: "Resale", configuration: "2 BHK", size: "1,050 sq. ft.", price: "₹ 2.6 Cr", image: photo("1618221195710-dd6b41faaea6") },
  { slug: "vashi-3bhk", title: "Bay-view residence", area: "Vashi", city: "Navi Mumbai", type: "Rent", configuration: "3 BHK", size: "1,500 sq. ft.", price: "₹ 1.1 L / month", image: photo("1600585152220-90363fe7e115") },
];

/* PLACEHOLDER details for each listing page. */
export type ListingDetails = {
  description: string;
  floor: string;
  furnishing: string;
  parking: string;
  facing: string;
  highlights: string[];
  gallery: string[];
};

export const listingDetails: Record<string, ListingDetails> = {
  "worli-sea-view-4bhk": {
    description: "A generous four-bedroom residence on a high floor, with an uninterrupted view of the Arabian Sea from the living room and the master bedroom.",
    floor: "32nd of 45",
    furnishing: "Semi-furnished",
    parking: "2 covered",
    facing: "West, sea-facing",
    highlights: ["Full sea view", "Private lift lobby", "Clubhouse and pool", "Close to the Sea Link"],
    gallery: [photo("1600121848594-d8644e57abab"), photo("1616594039964-ae9021a400a0"), photo("1600585152220-90363fe7e115")],
  },
  "bandra-west-3bhk": {
    description: "A light-filled three-bedroom home on a quiet Pali Hill lane, minutes from Bandra's cafés and promenade.",
    floor: "6th of 12",
    furnishing: "Fully furnished",
    parking: "1 covered",
    facing: "North-east",
    highlights: ["Quiet residential lane", "Fully furnished", "Balcony off the living room", "Pet friendly"],
    gallery: [photo("1560448204-e02f11c3d0e2"), photo("1631679706909-1844bbd07221"), photo("1600566752355-35792bedcfea")],
  },
  "lower-parel-3bhk": {
    description: "A three-bedroom home in a modern tower, close to Lower Parel's offices, restaurants and retail.",
    floor: "24th of 60",
    furnishing: "Unfurnished",
    parking: "2 covered",
    facing: "South, city view",
    highlights: ["High floor city view", "Walk to offices", "Full amenity floor", "Concierge"],
    gallery: [photo("1617806118233-18e1de247200"), photo("1600607687939-ce8a6c25118c"), photo("1600585152220-90363fe7e115")],
  },
  "juhu-4bhk": {
    description: "A spacious, fully furnished family home a short walk from Juhu Beach, in a well-run society with good security.",
    floor: "4th of 8",
    furnishing: "Fully furnished",
    parking: "2 covered",
    facing: "West",
    highlights: ["Near Juhu Beach", "Fully furnished", "Large living and dining", "Family-friendly society"],
    gallery: [photo("1631679706909-1844bbd07221"), photo("1618221195710-dd6b41faaea6"), photo("1616594039964-ae9021a400a0")],
  },
  "powai-2bhk": {
    description: "A well-planned two-bedroom apartment overlooking Powai Lake, in a complex with gardens and a clubhouse.",
    floor: "11th of 20",
    furnishing: "Semi-furnished",
    parking: "1 covered",
    facing: "East, lake view",
    highlights: ["Lake view", "Gated complex", "Clubhouse and gym", "Near Hiranandani Gardens"],
    gallery: [photo("1618221195710-dd6b41faaea6"), photo("1600566753086-00f18fb6b3ea"), photo("1600585152220-90363fe7e115")],
  },
  "vashi-3bhk": {
    description: "A bright three-bedroom residence with views over the bay, well connected to the Sion Panvel Highway and the Vashi bridge.",
    floor: "14th of 22",
    furnishing: "Semi-furnished",
    parking: "1 covered",
    facing: "West, bay view",
    highlights: ["Bay view", "Close to Vashi station", "Clubhouse and pool", "Good road connectivity"],
    gallery: [photo("1600585152220-90363fe7e115"), photo("1560448204-e02f11c3d0e2"), photo("1600607687939-ce8a6c25118c")],
  },
};

export const getListing = (slug: string) => listings.find((l) => l.slug === slug);

/* ------------------------------ Location & map data ------------------------------ */
/* PLACEHOLDER: approximate drive times (off-peak) and approximate pin positions. Verify before launch. */

export const connectivity: Record<string, { place: string; time: string }[]> = {
  worli: [
    { place: "Bandra Worli Sea Link", time: "5 min" },
    { place: "Lower Parel", time: "10 min" },
    { place: "BKC", time: "15 min" },
    { place: "Nariman Point", time: "25 min" },
    { place: "Mumbai Airport", time: "35 min" },
  ],
  "malabar-hill": [
    { place: "Marine Drive", time: "5 min" },
    { place: "Nariman Point", time: "12 min" },
    { place: "Coastal Road", time: "8 min" },
    { place: "BKC", time: "30 min" },
    { place: "Mumbai Airport", time: "45 min" },
  ],
  mahalaxmi: [
    { place: "Haji Ali", time: "5 min" },
    { place: "Lower Parel", time: "8 min" },
    { place: "Worli", time: "10 min" },
    { place: "BKC", time: "20 min" },
    { place: "Mumbai Airport", time: "40 min" },
  ],
  prabhadevi: [
    { place: "Worli Sea Face", time: "5 min" },
    { place: "Dadar", time: "8 min" },
    { place: "Lower Parel", time: "10 min" },
    { place: "BKC", time: "15 min" },
    { place: "Mumbai Airport", time: "35 min" },
  ],
  "lower-parel": [
    { place: "Worli", time: "8 min" },
    { place: "Mahalaxmi", time: "8 min" },
    { place: "BKC", time: "20 min" },
    { place: "Nariman Point", time: "25 min" },
    { place: "Mumbai Airport", time: "40 min" },
  ],
  chembur: [
    { place: "Eastern Freeway", time: "5 min" },
    { place: "BKC", time: "20 min" },
    { place: "Navi Mumbai", time: "25 min" },
    { place: "Mumbai Airport", time: "30 min" },
    { place: "Nariman Point", time: "35 min" },
  ],
  "tardeo": [
    { place: "Mahalaxmi", time: "5 min" },
    { place: "Malabar Hill", time: "8 min" },
    { place: "Coastal Road", time: "5 min" },
    { place: "Worli", time: "15 min" },
    { place: "Nariman Point", time: "15 min" },
  ],
  "marine-lines": [
    { place: "Marine Drive", time: "2 min" },
    { place: "Nariman Point", time: "8 min" },
    { place: "Fort", time: "10 min" },
    { place: "Coastal Road", time: "5 min" },
    { place: "Worli", time: "20 min" },
  ],
  "mahim": [
    { place: "Bandra Worli Sea Link", time: "5 min" },
    { place: "Bandra", time: "8 min" },
    { place: "Dadar", time: "8 min" },
    { place: "BKC", time: "15 min" },
    { place: "Nariman Point", time: "30 min" },
  ],
  "bandra-west": [
    { place: "Bandra Worli Sea Link", time: "5 min" },
    { place: "BKC", time: "10 min" },
    { place: "Juhu", time: "20 min" },
    { place: "Mumbai Airport", time: "25 min" },
    { place: "Nariman Point", time: "30 min" },
  ],
  "bandra-east": [
    { place: "BKC", time: "3 min" },
    { place: "Bandra Station", time: "5 min" },
    { place: "Western Express Highway", time: "5 min" },
    { place: "Mumbai Airport", time: "20 min" },
    { place: "Nariman Point", time: "35 min" },
  ],
  "juhu": [
    { place: "Mumbai Airport", time: "15 min" },
    { place: "Bandra", time: "20 min" },
    { place: "BKC", time: "25 min" },
    { place: "Andheri", time: "15 min" },
    { place: "Nariman Point", time: "45 min" },
  ],
  parel: [
    { place: "Lower Parel", time: "5 min" },
    { place: "Eastern Freeway", time: "5 min" },
    { place: "Worli", time: "12 min" },
    { place: "BKC", time: "20 min" },
    { place: "Nariman Point", time: "25 min" },
  ],
  sewri: [
    { place: "Atal Setu", time: "2 min" },
    { place: "Eastern Freeway", time: "3 min" },
    { place: "Parel", time: "8 min" },
    { place: "Nariman Point", time: "20 min" },
    { place: "Navi Mumbai", time: "25 min" },
  ],
  matunga: [
    { place: "Dadar", time: "5 min" },
    { place: "Sion", time: "8 min" },
    { place: "BKC", time: "15 min" },
    { place: "Bandra Worli Sea Link", time: "15 min" },
    { place: "Nariman Point", time: "30 min" },
  ],
  dadar: [
    { place: "Dadar Station", time: "5 min" },
    { place: "Eastern Freeway", time: "5 min" },
    { place: "Worli", time: "15 min" },
    { place: "BKC", time: "18 min" },
    { place: "Nariman Point", time: "25 min" },
  ],
  byculla: [
    { place: "Eastern Freeway", time: "5 min" },
    { place: "Mahalaxmi", time: "8 min" },
    { place: "Parel", time: "10 min" },
    { place: "Fort", time: "15 min" },
    { place: "Nariman Point", time: "20 min" },
  ],
  wadala: [
    { place: "Eastern Freeway", time: "3 min" },
    { place: "BKC", time: "15 min" },
    { place: "Dadar", time: "12 min" },
    { place: "Nariman Point", time: "25 min" },
    { place: "Mumbai Airport", time: "30 min" },
  ],
  sion: [
    { place: "Eastern Freeway", time: "5 min" },
    { place: "BKC", time: "12 min" },
    { place: "Dadar", time: "10 min" },
    { place: "Navi Mumbai", time: "30 min" },
    { place: "Mumbai Airport", time: "25 min" },
  ],
};

/** [latitude, longitude], approximate. */
export const projectCoords: Record<string, [number, number]> = {
  "trump-tower-mumbai": [19.008, 72.817],
  "godrej-trilogy": [19.012, 72.818],
  beaumonte: [19.041, 72.864],
  "lodha-malabar": [18.948, 72.798],
  "three-sixty-west": [19.001, 72.816],
  "raheja-vivarea": [18.981, 72.823],
  "piramal-mahalaxmi": [18.984, 72.826],
  "rustomjee-crown": [19.015, 72.827],
  "birla-niyaara": [19.006, 72.82],
};

/** Bedroom counts in a configuration string, e.g. "2, 3 & 4 BHK Residences" → [2, 3, 4]. */
export const bhkTypes = (configurations: string) =>
  (configurations.match(/\d+/g) ?? []).map(Number).filter((n) => n > 0 && n < 10);

/* ------------------------------ Drop-in media overrides ------------------------------ */
/* Real photos placed in /public/projects/<slug>/ or /public/listings/<slug>/ replace
   the placeholder photography above (see scripts/scan-media.mjs). */

type MediaSet = { hero: string | null; gallery: string[] };
const projectMedia = media.projects as Record<string, MediaSet>;
const listingMedia = media.listings as Record<string, MediaSet>;

for (const p of projects) {
  const m = projectMedia[p.slug];
  if (m?.hero) p.image = m.hero;
  if (m?.gallery.length) p.gallery = m.gallery;
}
for (const l of listings) {
  const m = listingMedia[l.slug];
  if (m?.hero) l.image = m.hero;
  if (m?.gallery.length && listingDetails[l.slug]) listingDetails[l.slug].gallery = m.gallery;
}

export const developerLogos = media.developers as Record<string, string>;
export const brochures = media.brochures as Record<string, string>;
// Hero films are served from ImageKit (lib/hero-videos.json), which compresses them for each device
// and lets browsers cache them; files in public/video are only a fallback.
export const heroVideos = (heroVideoUrls.length ? heroVideoUrls : (media.heroVideos ?? [])) as string[];
export const heroVideo = (heroVideos[0] ?? null) as string | null;

/* ------------------------------------ Helpers ------------------------------------ */

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const getDeveloper = (slug: string) => developers.find((d) => d.slug === slug);
export const getLocation = (slug: string) => locations.find((l) => l.slug === slug);
export const projectsByDeveloper = (slug: string) => projects.filter((p) => p.developer === slug);
export const projectsByLocation = (slug: string) => projects.filter((p) => p.location === slug);

export const faqs = [
  {
    q: "Do you charge buyers for primary (new launch) purchases?",
    a: "For most primary purchases our advisory is paid by the developer, so there is no additional brokerage for the buyer. We confirm the terms for each project before you commit.",
  },
  {
    q: "Which areas do you specialise in?",
    a: "Our focus is South Bombay: Worli, Malabar Hill, Mahalaxmi, Prabhadevi, Lower Parel, Cuffe Parade and neighbouring areas. We also handle resale and rental mandates across Mumbai and Navi Mumbai.",
  },
  {
    q: "Can you arrange private site visits?",
    a: "Yes. We arrange accompanied visits to sample residences and show flats at a time that suits you, including weekends.",
  },
  {
    q: "Do you assist NRI buyers?",
    a: "We regularly advise NRI clients, including remote shortlisting, video walkthroughs, documentation and coordination with banks and legal advisors.",
  },
  {
    q: "Can I get early access to new launches?",
    a: "Through our developer associations we are often able to share pre-launch information and inventory before public launch. Register your interest and we will contact you.",
  },
];

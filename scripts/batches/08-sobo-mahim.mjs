/**
 * Batch 8: Tardeo, Marine Lines, Malabar Hill and Mahim. Researched Dec 2026; figures are indicative.
 * Lodha Malabar (existing sample) keeps its photos and sort. Lodha Waterview is Lodha Malabar's second tower, as its own page.
 * "Island Cuffe" = L&T Island Cove. "Raymond Mahim" = Raymond Invictus by GS, Mahim West.
 * Not included: "Avadha Mahim" (unclear; closest match "Avhad Mahim" is unverified), "180 Bayview" (already in batch 5, Matunga).
 * Build the SQL with:  node scripts/batches/build.mjs 08-sobo-mahim
 */
import { ik, mk, UC } from "./_helpers.mjs";

const rows = [
  /* ------------------------------ South Bombay ------------------------------ */
  mk({
    slug: "lodha-marq", name: "Lodha Marq", developer: "lodha", location: "tardeo",
    address: "Tardeo, Mumbai 400034", status: UC,
    configurations: "3 & 4 BHK Residences", carpet: "1,446 to 2,239 sq. ft.", possession: "On request", price: "₹ 10.7 Cr onwards",
    rera: "P51900046132",
    tagline: "Lodha's tower at Tardeo, between Mahalaxmi and Malabar Hill.",
    summary: "Three and four bedroom residences by Lodha in Tardeo.",
    description: [
      "Lodha Marq is a Lodha residential tower in Tardeo, at the heart of South Bombay between Mahalaxmi, Breach Candy and Malabar Hill.",
      "It offers three and four bedroom residences with views over the racecourse and the sea from the upper floors.",
    ],
    highlights: ["3 and 4 BHK layouts", "From Lodha", "Tardeo, South Bombay", "Racecourse and sea views"],
    amenities: ["Clubhouse", "Infinity pool", "Gymnasium", "Spa", "Concierge"],
    units: [["3 BHK", "About 1,446 sq. ft.", "₹ 10.7 Cr onwards"], ["4 BHK", "About 2,239 sq. ft.", "₹ 13 Cr onwards"]],
    facts: [["Developer", "Lodha Group"]],
  }),
  mk({
    slug: "micl-aaradhya-avaan", name: "MICL Aaradhya Avaan", developer: "man-infraconstruction", location: "tardeo",
    address: "Tardeo, Mumbai 400034", status: UC,
    configurations: "3, 4 & 5 BHK Residences", carpet: "1,250 to 3,300 sq. ft.", possession: "December 2030 (RERA)", price: "₹ 9.75 Cr onwards",
    rera: "P51900048675",
    tagline: "A tall new tower at Tardeo by MICL.",
    summary: "Three, four and five bedroom residences by Man Infraconstruction (MICL) in Tardeo.",
    description: [
      "Aaradhya Avaan is MICL's luxury residential tower in Tardeo, with three, four and five bedroom homes and open views over South Bombay and the sea.",
      "It is close to Mahalaxmi, Breach Candy and the Coastal Road, with RERA possession set for December 2030.",
    ],
    highlights: ["3, 4 and 5 BHK layouts", "Up to 3,300 sq. ft.", "Tardeo, South Bombay", "RERA possession December 2030"],
    amenities: ["Clubhouse", "Infinity pool", "Gymnasium", "Spa", "Sky lounge", "Concierge"],
    units: [["3 BHK", "1,250 sq. ft. onwards", "₹ 9.75 Cr onwards"], ["4 BHK", "On request", "₹ 20.6 Cr onwards"], ["5 BHK", "Up to 3,300 sq. ft.", "₹ 25.6 Cr onwards"]],
    facts: [["Developer", "Man Infraconstruction (MICL)"], ["Possession", "December 2030 (RERA)"]],
  }),
  mk({
    slug: "one-marina", name: "One Marina", developer: "ym-infra", location: "marine-lines",
    address: "Marine Lines, Mumbai 400002", status: UC,
    configurations: "2, 3.5 & 4 BHK Residences", carpet: "868 to 2,528 sq. ft.", possession: "December 2029 (estimated)", price: "₹ 6 Cr onwards",
    rera: "P51900019619",
    tagline: "New residences a short walk from Marine Drive.",
    summary: "Two, three-and-a-half and four bedroom residences by YM Infra and Sheth Creators at Marine Lines.",
    description: [
      "One Marina is a residential tower at Marine Lines by YM Infra and Sheth Creators, a short walk from Marine Drive and the Queen's Necklace.",
      "It offers two, three-and-a-half and four bedroom homes, close to Nariman Point, Fort and the Coastal Road.",
    ],
    highlights: ["Near Marine Drive", "2, 3.5 and 4 BHK layouts", "Marine Lines, South Bombay", "Possession around 2029"],
    amenities: ["Clubhouse", "Swimming pool", "Gymnasium", "Sky lounge", "Concierge"],
    units: [["2 BHK", "868 to 902 sq. ft.", "₹ 6 Cr onwards"], ["3.5 BHK", "On request", "₹ 9 Cr onwards"], ["4 BHK", "Up to 2,528 sq. ft.", "₹ 18 Cr onwards"]],
    facts: [["Developer", "YM Infra and Sheth Creators"], ["Possession", "Around December 2029"]],
  }),
  mk({
    slug: "shapoorji-the-odyssey", name: "The Odyssey", developer: "shapoorji-pallonji", location: "marine-lines",
    address: "Harishchandra Goregaonkar Road, Gamdevi, off Marine Drive, Mumbai 400007", status: UC,
    configurations: "3 & 4 BHK Residences", carpet: "1,533 sq. ft. onwards", possession: "On request", price: "₹ 14.5 Cr onwards",
    tagline: "Shapoorji Pallonji's residences off Marine Drive.",
    summary: "Three and four bedroom residences by Shapoorji Pallonji at Gamdevi, off Marine Drive.",
    description: [
      "The Odyssey is Shapoorji Pallonji's luxury tower at Gamdevi, just off Marine Drive, with homes looking towards the Queen's Necklace and the Arabian Sea.",
      "It offers three and four bedroom residences from about 1,530 sq. ft., close to Girgaon Chowpatty, Malabar Hill and Nariman Point.",
    ],
    highlights: ["Off Marine Drive", "3 and 4 BHK layouts", "From Shapoorji Pallonji", "Sea views"],
    amenities: ["Clubhouse", "Infinity pool", "Gymnasium", "Spa", "Concierge", "Valet parking"],
    units: [["3 BHK", "1,533 sq. ft. onwards", "₹ 14.5 Cr onwards"], ["4 BHK", "On request", "On request"]],
    facts: [["Developer", "Shapoorji Pallonji Real Estate"]],
  }),
  mk({
    slug: "seven-dhuleva", name: "Seven Dhuleva", developer: "dhuleva-group", location: "malabar-hill",
    address: "Malabar Hill, Mumbai 400006", status: UC,
    configurations: "2, 3 & 4 BHK Residences", carpet: "1,097 to 2,445 sq. ft.", possession: "December 2027 (estimated)", price: "On request",
    tagline: "Boutique new residences in Malabar Hill.",
    summary: "Two, three and four bedroom residences by Dhuleva Group in Malabar Hill.",
    description: [
      "Seven Dhuleva is a boutique residential development by Dhuleva Group in Malabar Hill, one of Mumbai's most prestigious neighbourhoods.",
      "It offers two, three and four bedroom homes, with possession expected around December 2027.",
    ],
    highlights: ["Malabar Hill", "2, 3 and 4 BHK layouts", "Boutique development", "Possession around 2027"],
    amenities: ["Gymnasium", "Terrace garden", "Concierge", "Valet parking"],
    units: [["2 BHK", "1,097 sq. ft. onwards", "On request"], ["3 BHK", "On request", "On request"], ["4 BHK", "Up to 2,445 sq. ft.", "On request"]],
    facts: [["Developer", "Dhuleva Group"], ["Possession", "Around December 2027"]],
  }),
  mk({
    slug: "lodha-malabar", name: "Lodha Malabar", developer: "lodha", location: "malabar-hill",
    address: "Krishnaraj Society, Walkeshwar, Malabar Hill, Mumbai 400006", status: UC,
    configurations: "4 & 5 BHK Residences and Duplexes", carpet: "3,607 to 6,271 sq. ft.", possession: "June 2027 (RERA)", price: "₹ 54 Cr onwards",
    rera: "P51900034949",
    tagline: "Sea-facing residences on Walkeshwar.",
    summary: "Four and five bedroom sea-facing residences and duplexes by Lodha at Walkeshwar, Malabar Hill.",
    description: [
      "Lodha Malabar is Lodha's ultra-luxury development on Walkeshwar, Malabar Hill, facing the Arabian Sea and the Queen's Necklace.",
      "Its four and five bedroom residences and duplexes start at about 3,600 sq. ft., with RERA possession set for June 2027.",
    ],
    highlights: ["Sea-facing, Walkeshwar", "4 and 5 BHK and duplexes", "From 3,607 sq. ft.", "RERA possession June 2027"],
    amenities: ["Private lift lobby", "Infinity pool", "Gymnasium", "Spa", "Concierge", "Valet parking"],
    units: [["4 BHK", "3,607 to 4,054 sq. ft.", "₹ 54 Cr onwards"], ["5 BHK", "6,271 sq. ft. onwards", "On request"], ["Duplex", "On request", "On request"]],
    facts: [["Developer", "Lodha Group"], ["Possession", "June 2027 (RERA)"]],
    images: [ik("lodha-malabar", 1, "BBbX5amptA"), ik("lodha-malabar", 2, "-WGxoYWmYn"), ik("lodha-malabar", 3, "pFw6KzrzP"), ik("lodha-malabar", 4, "hU2-jtAfT")],
    sort: 3,
  }),
  mk({
    slug: "lodha-waterview", name: "Lodha Waterview", developer: "lodha", location: "malabar-hill",
    address: "Krishnaraj Society, Walkeshwar, Malabar Hill, Mumbai 400006", status: UC,
    configurations: "4 & 5 BHK Residences", carpet: "3,843 to 6,271 sq. ft.", possession: "June 2028 (RERA)", price: "₹ 54 Cr onwards",
    rera: "P51900055626",
    tagline: "Only eleven sea-facing residences on Walkeshwar.",
    summary: "Eleven four and five bedroom sea-facing residences by Lodha at Walkeshwar, Malabar Hill.",
    description: [
      "Waterview is the second tower at Lodha Malabar on Walkeshwar, with only eleven residences, each facing the Arabian Sea.",
      "Its four and five bedroom homes range from about 3,800 to 6,300 sq. ft., with RERA possession set for June 2028.",
    ],
    highlights: ["Only 11 residences", "Sea-facing, Walkeshwar", "4 and 5 BHK, from 3,843 sq. ft.", "RERA possession June 2028"],
    amenities: ["Private lift lobby", "Infinity pool", "Gymnasium", "Spa", "Concierge", "Valet parking"],
    units: [["4 BHK", "3,843 sq. ft. onwards", "₹ 54 Cr onwards"], ["5 BHK", "Up to 6,271 sq. ft.", "Up to ₹ 65 Cr"]],
    facts: [["Developer", "Lodha Group"], ["Residences", "11"], ["Possession", "June 2028 (RERA)"]],
  }),
  mk({
    slug: "runwal-malabar", name: "Runwal Malabar", developer: "runwal", location: "malabar-hill",
    address: "Malabar Hill, Mumbai 400006", status: UC,
    configurations: "3 & 5 BHK Residences", carpet: "2,400 sq. ft. onwards", possession: "June 2032 (estimated)", price: "₹ 26.5 Cr onwards",
    rera: "PR1170002502441",
    tagline: "Runwal's new address on Malabar Hill.",
    summary: "Three and five bedroom residences by Runwal on Malabar Hill.",
    description: [
      "Runwal Malabar is Runwal's new ultra-luxury residential tower on Malabar Hill, with large three and five bedroom homes and views over the Arabian Sea.",
      "It is under construction, with possession expected around June 2032.",
    ],
    highlights: ["Malabar Hill", "3 and 5 BHK, from 2,400 sq. ft.", "Sea views", "From Runwal"],
    amenities: ["Private lift lobby", "Infinity pool", "Gymnasium", "Spa", "Concierge", "Valet parking"],
    units: [["3 BHK", "About 2,400 sq. ft.", "₹ 26.5 Cr onwards"], ["5 BHK", "On request", "On request"]],
    facts: [["Developer", "Runwal"], ["Possession", "Around June 2032"]],
  }),

  /* ---------------------------------- Mahim ---------------------------------- */
  mk({
    slug: "raymond-invictus-mahim", name: "Raymond Invictus by GS, Mahim", developer: "raymond-realty", location: "mahim",
    address: "Mahim West, Mumbai 400016", status: UC,
    configurations: "3 & 4 BHK Residences", carpet: "1,180 to 2,200 sq. ft.", possession: "March 2031 (estimated)", price: "₹ 8.5 Cr onwards",
    tagline: "Raymond's new launch in Mahim West.",
    summary: "Three and four bedroom residences by Raymond Realty in Mahim West.",
    description: [
      "Invictus by GS is Raymond Realty's new luxury development in Mahim West, with three and four bedroom homes close to Mahim Bay, Shivaji Park and the Sea Link.",
      "It is a new launch, with possession expected around March 2031.",
    ],
    highlights: ["New launch", "3 and 4 BHK layouts", "From Raymond Realty", "Mahim West"],
    amenities: ["Clubhouse", "Swimming pool", "Gymnasium", "Sky lounge", "Children's play area", "Concierge"],
    units: [["3 BHK", "1,180 to 1,400 sq. ft.", "₹ 8.5 Cr onwards"], ["4 BHK", "2,100 to 2,200 sq. ft.", "₹ 15.2 Cr onwards"]],
    facts: [["Developer", "Raymond Realty"], ["Possession", "Around March 2031"]],
  }),
  mk({
    slug: "lt-island-cove", name: "L&T Island Cove", developer: "lt-realty", location: "mahim",
    address: "Mahim West, Mumbai 400016", status: UC,
    configurations: "2 & 3 BHK Residences", carpet: "680 to 1,400 sq. ft.", possession: "December 2028 (RERA)", price: "₹ 2.9 Cr onwards",
    rera: "P51900046369",
    tagline: "Sea-view homes by L&T Realty in Mahim.",
    summary: "Two and three bedroom sea-view residences by L&T Realty in Mahim West.",
    description: [
      "Island Cove is L&T Realty's residential development in Mahim West, with two and three bedroom homes looking over Mahim Bay towards Bandra.",
      "It is close to the Sea Link, Shivaji Park and Mahim station, with RERA possession set for December 2028.",
    ],
    highlights: ["Mahim Bay views", "2 and 3 BHK layouts", "From L&T Realty", "RERA possession December 2028"],
    amenities: ["Clubhouse", "Swimming pool", "Gymnasium", "Landscaped podium", "Children's play area"],
    units: [["2 BHK", "680 to 880 sq. ft.", "₹ 2.9 Cr onwards"], ["3 BHK", "1,040 to 1,400 sq. ft.", "₹ 4.5 Cr onwards"]],
    facts: [["Developer", "L&T Realty"], ["RERA (Tower 4)", "PR1170002500784"], ["Possession", "December 2028 (RERA)"]],
  }),
  mk({
    slug: "prescon-midtown-bay", name: "Prescon Midtown Bay", developer: "prescon-group", location: "mahim",
    address: "Mahim West, Mumbai 400016", status: UC,
    configurations: "1, 2, 3 & 4 BHK Residences", carpet: "365 to 1,180 sq. ft.", possession: "On request", price: "₹ 2 Cr onwards",
    rera: "P51900030390",
    tagline: "Homes of every size near Mahim Bay.",
    summary: "One to four bedroom residences by Prescon Group in Mahim West.",
    description: [
      "Midtown Bay is Prescon Group's residential tower in Mahim West, with homes from compact one bedroom apartments to four bedroom residences.",
      "It is close to Mahim Bay, Shivaji Park, Mahim station and the Sea Link.",
    ],
    highlights: ["1 to 4 BHK layouts", "Mahim West", "Near Mahim Bay", "Close to the Sea Link"],
    amenities: ["Clubhouse", "Swimming pool", "Gymnasium", "Children's play area"],
    units: [["1 BHK", "About 365 sq. ft.", "₹ 2 Cr onwards"], ["2 BHK", "560 to 580 sq. ft.", "₹ 3 Cr onwards"], ["3 BHK", "1,140 to 1,180 sq. ft.", "₹ 6.9 Cr onwards"], ["4 BHK", "On request", "On request"]],
    facts: [["Developer", "Prescon Group"]],
  }),
];

export default rows.map((r, i) => ({ ...r, sort: r.sort ?? 240 + i }));

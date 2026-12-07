// City banner photos for the university pages.
//
// Each banner is the one Wikivoyage uses at the top of its guide to that city:
// wide, curated, and hosted on Wikimedia Commons under a free licence (mostly
// CC BY-SA). The page shows the photo with a credit link to its Commons file
// page, where the author and the exact licence are listed, as the licence
// requires. Collected on 7 December 2026.
//
// Keyed by the first part of University.city ("Leiden / The Hague" → "Leiden").
// A city that is missing simply gets the coloured banner without a photo.

export type CityBanner = {
  file: string;     // file name on Wikimedia Commons
  caption: string;  // what the photo shows; "" when it is just the city
};

export const cityBanners: Record<string, CityBanner> = {
  "Aachen": { file: "Aachen_Banner.jpg", caption: "" },
  "Aarhus": { file: "2011-05-29_046b_Wikivoyage_banner_image_of_Your_rainbow_panorama_-_Aarhus,_Denmark.jpg", caption: "ARoS (Aarhus Art Museum)" },
  "Amsterdam": { file: "Amsterdam_Canal_Banner.jpg", caption: "" },
  "Barcelona": { file: "Dona_i_Ocell_fragment.jpg", caption: "Dona i Ocell sculpture" },
  "Basel": { file: "Basel_banner.jpg", caption: "Mittlere Brücke" },
  "Bath": { file: "Royal_Crescent_in_Bath,_England_-_July_2006.jpg", caption: "" },
  "Belfast": { file: "Belfast_Wikivoyage_Banner.png", caption: "" },
  "Berlin": { file: "Berlin_banner.jpg", caption: "The Reichstag building" },
  "Bern": { file: "Bern_Wikivoyage_banner.png", caption: "" },
  "Birmingham": { file: "Birmingham_Wikivoyage_Banner.png", caption: "Selfridges at the Bullring" },
  "Bochum": { file: "Bochum_Westpark_banner.jpg", caption: "Jahrhunderthalle in the Westpark with the beginning of the Erzbahn on the right, a former railway line" },
  "Bologna": { file: "Bologna_Wikivoyage_Banner.png", caption: "" },
  "Bonn": { file: "Bonn_banner_Panorama_ove_central_city.jpg", caption: "" },
  "Bristol": { file: "Bristol_Wikivoyage_Banner.png", caption: "Clifton Suspension Bridge" },
  "Brussels": { file: "Brussels_banner.jpg", caption: "" },
  "Budapest": { file: "Budapest_banner.jpg", caption: "" },
  "Cambridge": { file: "Cmglee_St_Johns_New_Court_pagebanner.jpg", caption: "St John's College New Court, Cambridge" },
  "Cardiff": { file: "Cardiff_Wikivoyage_Banner.jpg", caption: "The Wales Millennium Centre" },
  "Cologne": { file: "Cologne_-_Panoramic_Image_of_the_old_town_at_dusk.jpg", caption: "Cologne old town at dusk" },
  "Copenhagen": { file: "Copenhagen_banner_Nyhavn_canal.jpg", caption: "" },
  "Cork": { file: "Cork_banner.jpg", caption: "" },
  "Coventry": { file: "Wikivoyage_Coventry_banner.png", caption: "The skyline of Coventry" },
  "Delft": { file: "Delft_Wikivoyage_Banner_(5).jpg", caption: "A delftware shop in Delft" },
  "Dresden": { file: "Dresden_Wikivoyage_banner.png", caption: "The Brühl Terrace and the Elbe at night" },
  "Dublin": { file: "Dublin_banner_The_Custom_House_(60731334).jpeg", caption: "Custom House" },
  "Durham": { file: "Durham_banner_Cathedral.jpg", caption: "" },
  "Edinburgh": { file: "Edinburgh_Night_Panorama_from_Calton_Hill_banner.jpg", caption: "Edinburgh skyline at night" },
  "Eindhoven": { file: "Eindhoven_Wikivoyage_banner.png", caption: "" },
  "Enschede": { file: "Enschede_banner.jpg", caption: "" },
  "Erlangen": { file: "Erlangen_Wikivoyage_banner_3.jpg", caption: "" },
  "Esch-sur-Alzette": { file: "Land_of_the_Red_Rocks_Wikivoyage_Banner.jpeg", caption: "Land of the Red Rocks" },
  "Espoo": { file: "Espoon_kulttuurikeskus_night_banner.jpg", caption: "Espoo Cultural Centre" },
  "Exeter": { file: "Exeter_banner_Cathedral_Church_of_Saint_Peter.jpg", caption: "Cathedral Church of Saint Peter" },
  "Freiburg": { file: "Freiburg_banner.jpg", caption: "" },
  "Geneva": { file: "Geneva_panorama_banner.jpg", caption: "Geneva panorama with the Jet d'eau" },
  "Ghent": { file: "Ghent_banner_1.jpg", caption: "" },
  "Glasgow": { file: "Clyde_Auditorium_Glasgow_banner.jpg", caption: "Clyde Auditorium" },
  "Gothenburg": { file: "Gothenburg_banner.jpg", caption: "" },
  "Groningen": { file: "Groningen_banner.jpg", caption: "Ossenmarkt" },
  "Guildford": { file: "Guildford_banner_Cathedral.jpg", caption: "Guildford Cathedral" },
  "Göttingen": { file: "Goe_UniNordbereich_Physik_banner.jpg", caption: "University, Department of Physics" },
  "Hamburg": { file: "Hambourg_banner.jpg", caption: "Binnenalster" },
  "Heidelberg": { file: "Heidelberg_banner_castle.jpg", caption: "" },
  "Helsinki": { file: "Helsinki_skyline_banner.jpg", caption: "Helsinki skyline" },
  "Karlsruhe": { file: "Karlsruhe_banner.jpg", caption: "" },
  "Kongens Lyngby": { file: "Northern_suburbs_of_Copenhagen_Wikivoyage_banner.jpg", caption: "Northern suburbs of Copenhagen" },
  "Lancaster": { file: "Lancaster_banner_Priory_and_Castle.jpg", caption: "Lancaster Priory and Castle" },
  "Lausanne": { file: "Lausanne_Wikivoyage_Banner.png", caption: "" },
  "Leeds": { file: "Leeds_Wikivoyage_Banner.png", caption: "County Arcade, Leeds" },
  "Leiden": { file: "Leiden_Wikivoyage_Banner.png", caption: "" },
  "Leipzig": { file: "Leipzig_Wikivoyage_Banner.png", caption: "The Reichsgericht building in Leipzig" },
  "Leuven": { file: "Leuven_Wikivoyage_banner.png", caption: "Gothic buildings on Pieter De Somerplein, Leuven" },
  "Lisbon": { file: "Lisbon_Wikivoyage_Banner.png", caption: "Fragment of the imposing frontage of Praca do Commercio including the Arco Triunfal da Rua Augusta in the very centre of Lisbon" },
  "Liverpool": { file: "Liverpool_Wikivoyage_Banner.png", caption: "Liverpool's skyline across the river Mersey" },
  "London": { file: "London_Thames_Sunset_panorama_-_Feb_2008_banner.jpg", caption: "Tower Bridge at sunset" },
  "Loughborough": { file: "Loughborough_banner_Temple_of_Venus_Garendon_Park.jpg", caption: "Temple of Venus, Garendon Park" },
  "Louvain-la-Neuve": { file: "Louvain-la-Neuve_banner.jpg", caption: "" },
  "Lund": { file: "Lund_banner_Palaestra.jpg", caption: "" },
  "Lyon": { file: "Banner_Lyon_Saint_Jean.jpg", caption: "" },
  "Maastricht": { file: "Maastrichtpano.JPG", caption: "" },
  "Madrid": { file: "Madrid_Palacio_Real_Wikivoyage_Banner.jpg", caption: "" },
  "Mainz": { file: "Mainz-banner02.jpg", caption: "" },
  "Manchester": { file: "Manchester_banner_Panorama.jpg", caption: "The skyline of central Manchester with the clock tower of the Town Hall visible." },
  "Milan": { file: "Galleria_Vittorio_Emanuele_Ii_In_Milan_Italy_(180289449)_(cropped1).jpeg", caption: "Galleria Vittorio Emanuele II, one of the main tourist attractions of Milan" },
  "Munich": { file: "Munich_Panorama_(cropped_for_Wikivoyage).jpg", caption: "A panorama of Munich with the Frauenkirche against the backdrop of the Alps" },
  "Münster": { file: "Muenster_banner_Schlossplatz.jpg", caption: "" },
  "Newcastle upon Tyne": { file: "Newcastle_Wikivoyage_banner.png", caption: "Corner of Westgate Road and Collingwood Street near Central Station" },
  "Nijmegen": { file: "Nijmegen_Wikivoyage_Banner.png", caption: "" },
  "Nottingham": { file: "Nottingham_Wikivoyage_Banner_2.png", caption: "" },
  "Orsay": { file: "Paris_banner.jpg", caption: "Paris, near the Paris-Saclay campus" },
  "Oslo": { file: "Oslo_banner_Opera_by_night.jpg", caption: "Oslo Opera by night" },
  "Oxford": { file: "Oxford_banner_River_Thames.jpg", caption: "River Thames from Folly Bridge" },
  "Padua": { file: "WV_banner_Padova_Palazzo_Ragione_interior.jpg", caption: "" },
  "Palaiseau": { file: "Paris_banner.jpg", caption: "Paris, near the Paris-Saclay campus" },
  "Paris": { file: "Paris_banner.jpg", caption: "" },
  "Porto": { file: "Porto_banner.jpg", caption: "" },
  "Prague": { file: "Prague_banner.jpg", caption: "" },
  "Reading": { file: "A_view_of_Reading_banner.jpg", caption: "" },
  "Rome": { file: "Rome_banner_cropped_to_dimensions.jpg", caption: "Forum Romanum" },
  "Rotterdam": { file: "Rotterdam_Banner_4.jpg", caption: "" },
  "Sheffield": { file: "Sheffield_Wikivoyage_Banner_2.png", caption: "Millennium Square and the Winter Gardens" },
  "Southampton": { file: "Southhampton_Wikivoyage_banner.jpg", caption: "" },
  "St Andrews": { file: "St_Andrews_banner_view_from_the_West_Sands.jpg", caption: "View from West sands" },
  "Stockholm": { file: "Stockholm_banner.jpg", caption: "" },
  "Tartu": { file: "Tartu_banner.jpg", caption: "" },
  "Tilburg": { file: "Tilburg_Wikivoyage_Banner.png", caption: "" },
  "Turin": { file: "Torino_banner.jpg", caption: "" },
  "Tübingen": { file: "TübingenBanner.jpg", caption: "" },
  "Uppsala": { file: "Uppsala_banner_Cathedral_ceiling.JPG", caption: "Ceiling of Uppsala Cathedral" },
  "Utrecht": { file: "Utrecht_Wikivoyage_Banner.png", caption: "" },
  "Vienna": { file: "Vienna_Wikivoyage_banner.png", caption: "Looking over the rooftops of Vienna" },
  "Wageningen": { file: "Wageningen_banner.jpg", caption: "" },
  "Würzburg": { file: "Würzburg_banner_Figurine_fountain.jpg", caption: "" },
  "York": { file: "York_banner.jpg", caption: "York Minster in the morning" },
  "Zurich": { file: "Zurich_banner.jpg", caption: "View across Zurich from Grossmünster" },
};

export function bannerForCity(city: string): (CityBanner & { src: string; credit: string }) | null {
  const b = cityBanners[city.split(" / ")[0]];
  if (!b) return null;
  const name = encodeURIComponent(b.file);
  return {
    ...b,
    // Special:FilePath serves a resized copy, so phones do not download the
    // multi-megabyte original.
    src: `https://commons.wikimedia.org/wiki/Special:FilePath/${name}?width=1600`,
    credit: `https://commons.wikimedia.org/wiki/File:${name}`,
  };
}

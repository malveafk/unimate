// Local guidance services shown on a university page, by country.
// One entry per country: the university page looks up uni.country here and,
// when there is a match, shows a contact box under the description.
// Facts about each service come from its own website (checkedOn).

export type CountryGuide = {
  name: string;
  tagline: string;
  services: string[];
  website: string;
  whatsapp?: string; // wa.me link, as the service publishes it
  checkedOn: string;
};

export const countryGuides: Record<string, CountryGuide> = {
  Netherlands: {
    name: "Goingdutch",
    tagline:
      "Questions about studying in the Netherlands? Goingdutch is a team of Italians and Dutch who help students choose a university, apply and settle in. The first consultation is free.",
    services: ["Choosing a programme", "Application support", "Scholarships and study finance", "Housing search"],
    website: "https://www.goingdutch.it/en/services",
    whatsapp: "https://wa.me/393780826923",
    checkedOn: "2026-12-10",
  },
};

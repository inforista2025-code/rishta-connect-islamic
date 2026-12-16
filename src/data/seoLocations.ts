export interface SeoLandingConfig {
  slug: string;
  path: string;
  kind: "city" | "category";
  cityName?: string;
  genderFilter?: "Female" | "Male";
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  communityContext: string;
  highlights: string[];
  ctaProfilesPath: string;
  ctaProfilesLabel: string;
}

export const SEO_LANDING_PAGES: SeoLandingConfig[] = [
  {
    slug: "muslim-brides",
    path: "/muslim-brides",
    kind: "category",
    genderFilter: "Female",
    title: "Muslim Brides in India | Verified Muslim Matrimony — Rishta Matrimony",
    metaDescription:
      "Find verified Muslim brides in India on Rishta Matrimony. Browse authentic, privacy-protected Muslim matrimonial profiles from educated and practicing families.",
    h1: "Verified Muslim Brides in India",
    subtitle:
      "Connect with modest, educated, and family-oriented Muslim brides across India through our trusted Halal Muslim Marriage Bureau.",
    communityContext:
      "Rishta Matrimony helps families find compatible Muslim brides across Delhi, Mumbai, Hyderabad, Lucknow, Patna, Bangalore, and beyond—with blurred photos for privacy and manual verification for every profile.",
    highlights: [
      "100% manually verified Muslim bride profiles with family details",
      "Photos remain blurred for visitors to protect modesty and privacy",
      "Filter by city, education, profession, age, and maslak",
      "Free Muslim matrimony registration with WhatsApp community support",
    ],
    ctaProfilesPath: "/profiles?gender=Female",
    ctaProfilesLabel: "Browse Muslim Bride Profiles",
  },
  {
    slug: "muslim-grooms",
    path: "/muslim-grooms",
    kind: "category",
    genderFilter: "Male",
    title: "Muslim Grooms in India | Verified Muslim Matrimony — Rishta Matrimony",
    metaDescription:
      "Find verified Muslim grooms in India on Rishta Matrimony. Explore authentic Muslim marriage profiles of practicing engineers, doctors, business owners, and scholars.",
    h1: "Verified Muslim Grooms in India",
    subtitle:
      "Discover responsible, practicing, and well-settled Muslim grooms across India on our Halal Islamic Matrimony platform.",
    communityContext:
      "Families searching for a righteous life partner can browse verified Muslim groom biodatas with education, profession, and family background details, backed by strict privacy controls.",
    highlights: [
      "Verified Muslim grooms from India and NRI families",
      "Clear profession, qualification, and family background details",
      "Direct family-first communication without middleman commission",
      "Free Muslim matrimony registration for brides and families",
    ],
    ctaProfilesPath: "/profiles?gender=Male",
    ctaProfilesLabel: "Browse Muslim Groom Profiles",
  },
  {
    slug: "muslim-matrimony-delhi",
    path: "/muslim-matrimony-delhi",
    kind: "city",
    cityName: "Delhi",
    title: "Muslim Matrimony in Delhi | Verified Delhi NCR Muslim Rishta — Rishta Matrimony",
    metaDescription:
      "Looking for Muslim Matrimony in Delhi? Connect with verified Muslim brides and grooms across South Delhi, Jamia Nagar, Old Delhi, Noida, and Gurgaon.",
    h1: "Muslim Matrimony in Delhi",
    subtitle:
      "Trusted Halal Muslim Marriage Bureau & Online Muslim Matrimony for families across Delhi NCR.",
    communityContext:
      "From Jamia Nagar, Okhla, and Old Delhi to Noida, Faridabad, and Gurgaon, Delhi NCR is home to diverse, well-educated Muslim families seeking compatible nikah proposals with dignity and privacy.",
    highlights: [
      "Verified Muslim brides and grooms in Delhi, Noida, and Gurgaon",
      "Doctor, engineer, corporate, and business family rishta profiles",
      "Privacy-protected photos and family-first matchmaking",
    ],
    ctaProfilesPath: "/profiles?location=Delhi",
    ctaProfilesLabel: "View Delhi Muslim Profiles",
  },
  {
    slug: "muslim-matrimony-mumbai",
    path: "/muslim-matrimony-mumbai",
    kind: "city",
    cityName: "Mumbai",
    title: "Muslim Matrimony in Mumbai | Verified Mumbai Muslim Rishta — Rishta Matrimony",
    metaDescription:
      "Explore Muslim Matrimony in Mumbai on Rishta Matrimony. Find verified Muslim brides and grooms across Mumbai, Navi Mumbai, Thane, and Maharashtra.",
    h1: "Muslim Matrimony in Mumbai",
    subtitle:
      "Connect with verified Muslim matrimonial profiles across Mumbai, Navi Mumbai, and Thane.",
    communityContext:
      "Mumbai's vibrant Muslim community spans Bandra, Andheri, South Mumbai, Mira Road, Navi Mumbai, and Thane. Rishta Matrimony helps busy professionals and traditional families find authentic Muslim rishta online.",
    highlights: [
      "Verified Muslim marriage profiles across Mumbai & Thane",
      "Modest, privacy-first photo protection for every member",
      "Free Muslim matrimony registration and WhatsApp assistance",
    ],
    ctaProfilesPath: "/profiles?location=Mumbai",
    ctaProfilesLabel: "View Mumbai Muslim Profiles",
  },
  {
    slug: "muslim-matrimony-kolkata",
    path: "/muslim-matrimony-kolkata",
    kind: "city",
    cityName: "Kolkata",
    title: "Muslim Matrimony in Kolkata | Verified West Bengal Rishta — Rishta Matrimony",
    metaDescription:
      "Trusted Muslim Matrimony in Kolkata & West Bengal. Browse verified Muslim brides and grooms from Park Circus, Howrah, Salt Lake, and across Kolkata.",
    h1: "Muslim Matrimony in Kolkata",
    subtitle:
      "Halal Islamic Matrimony & Muslim Rishta services for Bengali and Urdu-speaking families in Kolkata.",
    communityContext:
      "Serving families across Park Circus, Topsia, Howrah, Salt Lake, and greater West Bengal, Rishta Matrimony brings verified Muslim matrimonial profiles together with complete family involvement.",
    highlights: [
      "Verified Muslim brides and grooms across Kolkata & West Bengal",
      "Culturally respectful, family-centered matchmaking process",
      "Simple online biodata submission with zero registration fee",
    ],
    ctaProfilesPath: "/profiles?location=Kolkata",
    ctaProfilesLabel: "View Kolkata Muslim Profiles",
  },
  {
    slug: "muslim-matrimony-hyderabad",
    path: "/muslim-matrimony-hyderabad",
    kind: "city",
    cityName: "Hyderabad",
    title: "Muslim Matrimony in Hyderabad | Verified Deccani Muslim Rishta — Rishta Matrimony",
    metaDescription:
      "Find Muslim Matrimony in Hyderabad on Rishta Matrimony. Connect with verified Muslim brides and grooms from Hyderabad, Secunderabad, and Telangana.",
    h1: "Muslim Matrimony in Hyderabad",
    subtitle:
      "Authentic Muslim Marriage Bureau & Online Muslim Matrimony for Hyderabad and Telangana families.",
    communityContext:
      "Hyderabad's rich Islamic heritage and thriving IT and medical sectors bring together educated, practicing families across Tolichowki, Banjara Hills, Mehdipatnam, Old City, and HITEC City.",
    highlights: [
      "Verified Hyderabad Muslim brides and grooms including IT & medical professionals",
      "Privacy-protected biodatas and blurred photos until unlocked",
      "Dedicated support for Deccani and pan-India Muslim rishtas",
    ],
    ctaProfilesPath: "/profiles?location=Hyderabad",
    ctaProfilesLabel: "View Hyderabad Muslim Profiles",
  },
  {
    slug: "muslim-matrimony-lucknow",
    path: "/muslim-matrimony-lucknow",
    kind: "city",
    cityName: "Lucknow",
    title: "Muslim Matrimony in Lucknow | Verified UP Muslim Rishta — Rishta Matrimony",
    metaDescription:
      "Search Muslim Matrimony in Lucknow & Uttar Pradesh. Browse verified Muslim brides and grooms from Gomti Nagar, Aliganj, Chowk, and across Lucknow.",
    h1: "Muslim Matrimony in Lucknow",
    subtitle:
      "Trusted Islamic Matrimony & Muslim Rishta network for Lucknow and Uttar Pradesh families.",
    communityContext:
      "Known for tehzeeb, scholarship, and strong family values, Lucknow families trust Rishta Matrimony to connect with verified Muslim brides and grooms across Gomti Nagar, Hazratganj, Aliganj, and nearby UP cities.",
    highlights: [
      "Verified Lucknow & UP Muslim matrimonial profiles",
      "Respectful, family-involved Halal matchmaking",
      "Free registration and direct WhatsApp community updates",
    ],
    ctaProfilesPath: "/profiles?location=Lucknow",
    ctaProfilesLabel: "View Lucknow Muslim Profiles",
  },
  {
    slug: "muslim-matrimony-patna",
    path: "/muslim-matrimony-patna",
    kind: "city",
    cityName: "Patna",
    title: "Muslim Matrimony in Patna | Verified Bihar Muslim Rishta — Rishta Matrimony",
    metaDescription:
      "Trusted Muslim Matrimony in Patna & Bihar. Connect with verified Muslim brides and grooms from Phulwari Sharif, Sabzibagh, Kankarbagh, and across Bihar.",
    h1: "Muslim Matrimony in Patna",
    subtitle:
      "Connecting respected Muslim families across Patna and Bihar for Halal Nikah proposals.",
    communityContext:
      "From Phulwari Sharif, Bailey Road, and Sabzibagh to Gaya, Bhagalpur, and Darbhanga, Rishta Matrimony serves Bihar's Muslim community with verified biodatas and trustworthy family-first matchmaking.",
    highlights: [
      "Verified Muslim brides and grooms across Patna and Bihar",
      "Manual verification to prevent fake profiles",
      "Free Muslim matrimony registration with WhatsApp support",
    ],
    ctaProfilesPath: "/profiles?location=Patna",
    ctaProfilesLabel: "View Patna Muslim Profiles",
  },
  {
    slug: "muslim-matrimony-ranchi",
    path: "/muslim-matrimony-ranchi",
    kind: "city",
    cityName: "Ranchi",
    title: "Muslim Matrimony in Ranchi | Verified Jharkhand Muslim Rishta — Rishta Matrimony",
    metaDescription:
      "Find Muslim Matrimony in Ranchi & Jharkhand on Rishta Matrimony. Browse verified Muslim brides and grooms from Hindpiri, Doranda, Bariatu, and Ranchi.",
    h1: "Muslim Matrimony in Ranchi",
    subtitle:
      "Halal Online Muslim Matrimony & Marriage Bureau for Ranchi and Jharkhand families.",
    communityContext:
      "Families in Hindpiri, Doranda, Bariatu, and Kanke can easily connect with verified Muslim marriage profiles from Ranchi and across Jharkhand without sharing private phone numbers publicly.",
    highlights: [
      "Verified Muslim rishta profiles in Ranchi & Jharkhand",
      "Strict privacy protection for photos and contact details",
      "Easy free registration for brides, grooms, and parents",
    ],
    ctaProfilesPath: "/profiles?location=Ranchi",
    ctaProfilesLabel: "View Ranchi Muslim Profiles",
  },
  {
    slug: "muslim-matrimony-dhanbad",
    path: "/muslim-matrimony-dhanbad",
    kind: "city",
    cityName: "Dhanbad",
    title: "Muslim Matrimony in Dhanbad | Verified Jharkhand Rishta — Rishta Matrimony",
    metaDescription:
      "Looking for Muslim Matrimony in Dhanbad? Connect with verified Muslim brides and grooms from Wasseypur, Bank More, Jharia, and across Dhanbad.",
    h1: "Muslim Matrimony in Dhanbad",
    subtitle:
      "Verified Muslim Matrimonial Profiles and Halal Matchmaking for Dhanbad families.",
    communityContext:
      "Serving Muslim families in Dhanbad, Bank More, Jharia, and Bokaro, Rishta Matrimony provides a safe, modest platform to discover compatible marriage proposals with verified credentials.",
    highlights: [
      "Verified Muslim brides and grooms from Dhanbad & nearby Jharkhand towns",
      "Modest photo privacy and verified family details",
      "100% free basic registration and community alerts",
    ],
    ctaProfilesPath: "/profiles?location=Dhanbad",
    ctaProfilesLabel: "View Dhanbad Muslim Profiles",
  },
  {
    slug: "muslim-matrimony-bangalore",
    path: "/muslim-matrimony-bangalore",
    kind: "city",
    cityName: "Bangalore",
    title: "Muslim Matrimony in Bangalore | Verified Bengaluru Rishta — Rishta Matrimony",
    metaDescription:
      "Explore Muslim Matrimony in Bangalore on Rishta Matrimony. Connect with verified Muslim brides and grooms across Bengaluru, Shivajinagar, and Karnataka.",
    h1: "Muslim Matrimony in Bangalore",
    subtitle:
      "Online Muslim Matrimony for IT professionals, doctors, and settled families in Bengaluru.",
    communityContext:
      "Bangalore's growing community of Muslim tech professionals, educators, and business families across Shivajinagar, Koramangala, Frazer Town, Whitefield, and BTM Layout uses Rishta Matrimony for trusted halal matches.",
    highlights: [
      "Verified Bangalore Muslim brides and grooms in tech & healthcare",
      "Privacy-first biodata sharing for working professionals and parents",
      "Pan-India and Karnataka match discovery",
    ],
    ctaProfilesPath: "/profiles?location=Bangalore",
    ctaProfilesLabel: "View Bangalore Muslim Profiles",
  },
  {
    slug: "muslim-matrimony-chennai",
    path: "/muslim-matrimony-chennai",
    kind: "city",
    cityName: "Chennai",
    title: "Muslim Matrimony in Chennai | Verified Tamil Nadu Rishta — Rishta Matrimony",
    metaDescription:
      "Trusted Muslim Matrimony in Chennai & Tamil Nadu. Browse verified Muslim brides and grooms from Royapettah, Triplicane, Anna Nagar, and across Chennai.",
    h1: "Muslim Matrimony in Chennai",
    subtitle:
      "Respectful Halal Islamic Matrimony & Muslim Rishta platform for Chennai and Tamil Nadu.",
    communityContext:
      "Serving respected Muslim families across Royapettah, Triplicane, Anna Nagar, Adyar, and Tamil Nadu, Rishta Matrimony offers verified profiles with family involvement and complete privacy.",
    highlights: [
      "Verified Muslim marriage profiles in Chennai & Tamil Nadu",
      "Family-oriented, modest, and halal matchmaking process",
      "Free Muslim matrimony registration with dedicated support",
    ],
    ctaProfilesPath: "/profiles?location=Chennai",
    ctaProfilesLabel: "View Chennai Muslim Profiles",
  },
];

export const SEO_LANDING_MAP: Record<string, SeoLandingConfig> = Object.fromEntries(
  SEO_LANDING_PAGES.map((item) => [item.slug, item])
);

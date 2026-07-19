export type Property = {
  slug: string;
  price: number;
  address: string;
  city: string;
  state: string;
  beds: number;
  baths: number;
  garage: number;
  sqft: number;
  type: "Single Family" | "Condo" | "Penthouse" | "Estate" | "Ranch" | "New Construction";
  status: "For Sale" | "Pending" | "New Listing" | "Sold";
  hue: string; // placeholder art accent color, used until a real photo loads
  photo?: string | null; // populated server-side from the Unsplash API when a key is set
  description: string;
  amenities: string[];
  walkScore: number;
  schools: { name: string; rating: number; distanceMi: number }[];
  lat: number;
  lng: number;
};

/** Builds a targeted Unsplash search query for a property's card/hero image. */
export function propertyPhotoQuery(p: Pick<Property, "type" | "city" | "state">) {
  const typeTerm: Record<Property["type"], string> = {
    "Single Family": "luxury house exterior",
    Condo: "modern condo building exterior",
    Penthouse: "penthouse skyline view",
    Estate: "luxury mansion estate exterior",
    Ranch: "mountain ranch house exterior",
    "New Construction": "modern new construction home exterior",
  };
  return `${typeTerm[p.type]} ${p.city}`;
}

export const properties: Property[] = [
  {
    slug: "lake-austin-waterfront-estate",
    price: 4850000,
    address: "4210 Lake Shore Drive",
    city: "Austin",
    state: "TX",
    beds: 5,
    baths: 6,
    garage: 3,
    sqft: 6200,
    type: "Estate",
    status: "New Listing",
    hue: "#6b7f8c",
    description:
      "A private waterfront estate on Lake Austin with 140 feet of shoreline, a chef's kitchen opening to the terrace, and a detached guest casita. Floor-to-ceiling glass frames the water from nearly every room.",
    amenities: ["Private boat dock", "Wine cellar", "Home theater", "Infinity pool", "Guest casita", "Smart home system"],
    walkScore: 42,
    schools: [
      { name: "Eanes Elementary", rating: 9, distanceMi: 0.8 },
      { name: "Hill Country Middle", rating: 8, distanceMi: 1.4 },
      { name: "Westlake High School", rating: 9, distanceMi: 2.1 },
    ],
    lat: 30.319,
    lng: -97.822,
  },
  {
    slug: "turtle-creek-penthouse",
    price: 7200000,
    address: "3505 Turtle Creek Blvd, PH-2",
    city: "Dallas",
    state: "TX",
    beds: 4,
    baths: 5,
    garage: 2,
    sqft: 5100,
    type: "Penthouse",
    status: "For Sale",
    hue: "#3f4a52",
    description:
      "Full-floor penthouse above Turtle Creek Park with 270-degree skyline views, private elevator entry, and a wraparound terrace built for entertaining.",
    amenities: ["Private elevator", "Wraparound terrace", "Concierge", "Fitness center", "Wine storage", "EV charging"],
    walkScore: 88,
    schools: [
      { name: "Milam Elementary", rating: 7, distanceMi: 0.6 },
      { name: "Spence Middle School", rating: 6, distanceMi: 1.2 },
      { name: "North Dallas High", rating: 6, distanceMi: 1.9 },
    ],
    lat: 32.807,
    lng: -96.802,
  },
  {
    slug: "beverly-hills-modern-estate",
    price: 11400000,
    address: "912 Loma Vista Drive",
    city: "Beverly Hills",
    state: "CA",
    beds: 7,
    baths: 9,
    garage: 4,
    sqft: 10800,
    type: "Estate",
    status: "For Sale",
    hue: "#8c7a5b",
    description:
      "A newly built architectural estate above Sunset Boulevard with disappearing glass walls, a 60-foot infinity pool, and a motor court for eight vehicles.",
    amenities: ["60-ft infinity pool", "Home spa", "Motor court", "Chef's kitchen + catering kitchen", "Screening room", "Guest house"],
    walkScore: 31,
    schools: [
      { name: "Beverly Vista Elementary", rating: 9, distanceMi: 1.1 },
      { name: "Horace Mann Middle", rating: 8, distanceMi: 1.6 },
      { name: "Beverly Hills High", rating: 8, distanceMi: 2.0 },
    ],
    lat: 34.096,
    lng: -118.42,
  },
  {
    slug: "sea-island-new-construction",
    price: 3275000,
    address: "118 Sea Island Drive",
    city: "Sea Island",
    state: "GA",
    beds: 4,
    baths: 4,
    garage: 2,
    sqft: 4400,
    type: "New Construction",
    status: "New Listing",
    hue: "#7d8f7a",
    description:
      "A coastal-modern new build three blocks from the beach club, with shiplap ceilings, a covered outdoor kitchen, and hurricane-rated impact glass throughout.",
    amenities: ["Covered outdoor kitchen", "Impact glass", "Golf cart garage", "Outdoor shower", "Elevator-ready"],
    walkScore: 55,
    schools: [
      { name: "Frederica Academy", rating: 9, distanceMi: 3.2 },
      { name: "Glynn Academy", rating: 6, distanceMi: 8.4 },
    ],
    lat: 31.185,
    lng: -81.34,
  },
  {
    slug: "jackson-hole-mountain-ranch",
    price: 5600000,
    address: "88 Spring Gulch Road",
    city: "Jackson",
    state: "WY",
    beds: 6,
    baths: 7,
    garage: 3,
    sqft: 8900,
    type: "Ranch",
    status: "For Sale",
    hue: "#5c6b5e",
    description:
      "A timber-and-stone mountain retreat on 12 acres with Teton views from every principal room, a working barn, and direct access to national forest trails.",
    amenities: ["12 acres", "Barn + stable", "Trout stream access", "Mudroom + gear room", "Radiant floor heat"],
    walkScore: 12,
    schools: [
      { name: "Jackson Hole Elementary", rating: 8, distanceMi: 6.1 },
      { name: "Jackson Hole High School", rating: 8, distanceMi: 6.8 },
    ],
    lat: 43.48,
    lng: -110.76,
  },
  {
    slug: "highland-park-tudor",
    price: 3950000,
    address: "4517 Beverly Drive",
    city: "Highland Park",
    state: "TX",
    beds: 5,
    baths: 5,
    garage: 2,
    sqft: 5600,
    type: "Single Family",
    status: "Pending",
    hue: "#8a5a45",
    description:
      "A meticulously restored 1930s Tudor on one of Highland Park's most sought-after streets, with a rebuilt kitchen, original leaded glass, and a pool-sized lot.",
    amenities: ["Restored original details", "Pool-sized lot", "Wine room", "Slate roof", "Circular drive"],
    walkScore: 61,
    schools: [
      { name: "Armstrong Elementary", rating: 10, distanceMi: 0.4 },
      { name: "Highland Park High School", rating: 10, distanceMi: 1.0 },
    ],
    lat: 32.828,
    lng: -96.803,
  },
  {
    slug: "miami-brickell-sky-residence",
    price: 2890000,
    address: "1000 Brickell Plaza, #4102",
    city: "Miami",
    state: "FL",
    beds: 3,
    baths: 3,
    garage: 2,
    sqft: 2400,
    type: "Condo",
    status: "For Sale",
    hue: "#3f6b73",
    description:
      "A sky residence in the heart of Brickell with floor-to-ceiling glass, direct bay views, and five-star building amenities including a private marina.",
    amenities: ["Private marina", "Rooftop pool", "24-hr concierge", "Spa + fitness", "Private storage"],
    walkScore: 94,
    schools: [
      { name: "Southside Elementary", rating: 7, distanceMi: 0.5 },
      { name: "Miami Senior High", rating: 5, distanceMi: 2.3 },
    ],
    lat: 25.765,
    lng: -80.191,
  },
  {
    slug: "plano-family-estate",
    price: 1875000,
    address: "6209 Preserve Trail",
    city: "Plano",
    state: "TX",
    beds: 5,
    baths: 4,
    garage: 3,
    sqft: 4800,
    type: "Single Family",
    status: "New Listing",
    hue: "#7a6b4f",
    description:
      "A quiet cul-de-sac estate in West Plano with an oversized backyard, media room, and a floor plan built for multigenerational living.",
    amenities: ["Media room", "In-law suite", "Oversized backyard", "3-car garage", "Study with built-ins"],
    walkScore: 38,
    schools: [
      { name: "Mathews Elementary", rating: 9, distanceMi: 0.7 },
      { name: "Frankford Middle", rating: 9, distanceMi: 1.3 },
      { name: "Plano West Senior High", rating: 9, distanceMi: 2.4 },
    ],
    lat: 33.05,
    lng: -96.78,
  },
];

export const agents = [
  {
    name: "Caroline Albert",
    role: "Founder & Principal Broker",
    initials: "CA",
    phone: "(214) 555-0148",
    email: "caroline@dallasalbert.com",
    homesSold: 412,
    rating: 4.9,
    years: 20,
    bio: "Caroline founded Dallas Albert after a decade advising ultra-high-net-worth clients across the Southwest and California coast. She leads the firm's most complex transactions personally.",
  },
  {
    name: "Marcus Reyes",
    role: "Senior Advisor, Investment",
    initials: "MR",
    phone: "(214) 555-0161",
    email: "marcus@dallasalbert.com",
    homesSold: 268,
    rating: 4.8,
    years: 12,
    bio: "Marcus focuses on multi-family and commercial acquisitions for private equity groups and family offices, with a specialty in 1031 exchange timing.",
  },
  {
    name: "Julia Whitfield",
    role: "Senior Advisor, Residential",
    initials: "JW",
    phone: "(214) 555-0179",
    email: "julia@dallasalbert.com",
    homesSold: 331,
    rating: 5.0,
    years: 15,
    bio: "Julia specializes in waterfront and estate properties across the Eastern Seaboard, with deep relationships in Sea Island and the Georgia coast.",
  },
  {
    name: "Daniel Kim",
    role: "Director of New Development",
    initials: "DK",
    phone: "(214) 555-0193",
    email: "daniel@dallasalbert.com",
    homesSold: 190,
    rating: 4.9,
    years: 9,
    bio: "Daniel leads pre-construction sales for the firm's flagship condominium partnerships, from initial pricing strategy through final closing.",
  },
];

export const testimonials = [
  { name: "R. Whitman", location: "Buyer · Dallas, TX", property: "Highland Park Tudor", rating: 5, source: "Google", quote: "Dallas Albert found us a property that never hit the open market. The entire process felt effortless from first tour to closing table." },
  { name: "S. Marcotte", location: "Seller · Austin, TX", property: "Lake Austin Estate", rating: 5, source: "Zillow", quote: "We sold above asking in eleven days. Their pricing strategy and staging recommendations were exactly right for our neighborhood." },
  { name: "A. Patel", location: "Investor · Miami, FL", property: "Brickell Sky Residence", rating: 5, source: "Google", quote: "As an out-of-state investor I needed a team I could trust completely. They delivered on every closing, on schedule, every time." },
  { name: "K. Nguyen", location: "Buyer · Los Angeles, CA", property: "Beverly Hills Estate", rating: 5, source: "Zillow", quote: "The most professional real estate experience my family has ever had, start to finish. Communication was constant and clear." },
];

export const communities = [
  { name: "Downtown Dallas", avgPrice: 685000, hue: "#3f4a52", blurb: "High-rise living steps from the Arts District.", photo: null as string | null },
  { name: "Highland Park", avgPrice: 3250000, hue: "#8a5a45", blurb: "Old-money estates and the state's top-rated schools.", photo: null as string | null },
  { name: "University Park", avgPrice: 2480000, hue: "#7a6b4f", blurb: "Tree-lined streets minutes from SMU.", photo: null as string | null },
  { name: "Preston Hollow", avgPrice: 2890000, hue: "#5c6b5e", blurb: "Dallas's most private, wooded residential enclave.", photo: null as string | null },
  { name: "Frisco", avgPrice: 745000, hue: "#6b7f8c", blurb: "New construction and top-ranked family neighborhoods.", photo: null as string | null },
  { name: "Plano", avgPrice: 612000, hue: "#7d8f7a", blurb: "Established family communities with mature landscaping.", photo: null as string | null },
];

export function communityPhotoQuery(name: string) {
  return `${name} Texas neighborhood street`;
}

export const marketStats = [
  { label: "Median Home Price", value: "$742,000", trend: "+4.2%" },
  { label: "Avg. Days on Market", value: "21", trend: "-6 days" },
  { label: "Appreciation Rate (YoY)", value: "5.8%", trend: "+0.9%" },
  { label: "Homes Closed This Year", value: "512", trend: "+11%" },
];

export const priceHistory = [
  { month: "Jan", price: 690 },
  { month: "Feb", price: 698 },
  { month: "Mar", price: 705 },
  { month: "Apr", price: 712 },
  { month: "May", price: 724 },
  { month: "Jun", price: 731 },
  { month: "Jul", price: 742 },
];

export const blogPosts = [
  { title: "A Buyer's Guide to Competitive Markets in 2026", category: "Buying Guide", read: "6 min read", hue: "#6b7f8c", query: "house keys handshake real estate", photo: null as string | null },
  { title: "Five Staging Choices That Actually Raise Your Sale Price", category: "Selling Tips", read: "4 min read", hue: "#8a5a45", query: "modern staged living room interior", photo: null as string | null },
  { title: "Where Luxury Buyers Are Moving This Year", category: "Market Update", read: "7 min read", hue: "#5c6b5e", query: "luxury neighborhood aerial view", photo: null as string | null },
];

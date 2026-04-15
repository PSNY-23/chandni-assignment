import { BarChart3, Headphones, Leaf } from "lucide-react";

export const popularAirports = [
  {
    icao: "VIDP",
    iata: "DEL",
    name: "Indira Gandhi International Airport",
    city: "Delhi",
    state: "Delhi",
    country: "India",
    elevation: 777,
    lat: 28.5562,
    lon: 77.1,
    tz: "Asia/Kolkata",
  },
  {
    icao: "VABB",
    iata: "BOM",
    name: "Chhatrapati Shivaji Maharaj International Airport",
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
    elevation: 36,
    lat: 19.0886,
    lon: 72.8656,
    tz: "Asia/Kolkata",
  },
  {
    icao: "VOBL",
    iata: "BLR",
    name: "Kempegowda International Airport",
    city: "Bengaluru",
    state: "Karnataka",
    country: "India",
    elevation: 3,
    lat: 13.1986,
    lon: 77.7066,
    tz: "Asia/Kolkata",
  },
  {
    icao: "OMDB",
    iata: "DXB",
    name: "Dubai International Airport",
    city: "Dubai",
    state: "Dubai",
    country: "United Arab Emirates",
    elevation: 62,
    lat: 25.2532,
    lon: 55.3657,
    tz: "Asia/Dubai",
  },
  {
    icao: "EGLL",
    iata: "LHR",
    name: "London Heathrow Airport",
    city: "London",
    state: "England",
    country: "United Kingdom",
    elevation: 83,
    lat: 51.47,
    lon: -0.4543,
    tz: "Europe/London",
  },
];

export const airlines = [
  { code: "6E", name: "IndiGo" },
  { code: "AI", name: "Air India" },
  { code: "UK", name: "Vistara" },
  { code: "SG", name: "SpiceJet" },
  { code: "QP", name: "Akasa Air" },
  { code: "IX", name: "Air India Express" },
];

export const deals = [
  {
    airline: "Qatar Airways",
    class: "Business Class Special",
    from: "LHR",
    fromCity: "London",
    to: "SIN",
    toCity: "Singapore",
    duration: "14h 20m",
    price: "₹35,240",
    tag: "Top Rated",
    tagVariant: "secondary" as const,
    featured: false,
  },
  {
    airline: "Emirates",
    class: "A380 Experience",
    from: "DXB",
    fromCity: "Dubai",
    to: "CDG",
    toCity: "Paris",
    duration: "7h 15m",
    price: "₹44,890",
    tag: "Editor's Pick",
    tagVariant: "default" as const,
    featured: true,
  },
  {
    airline: "Finnair",
    class: "Nordic Comfort",
    from: "HEL",
    fromCity: "Helsinki",
    to: "BER",
    toCity: "Berlin",
    duration: "3h 10m",
    price: "₹99,156",
    tag: "Value",
    tagVariant: "outline" as const,
    featured: false,
  },
];

export const features = [
  {
    icon: BarChart3,
    title: "Aerodynamic Pricing",
    desc: "Our proprietary algorithm finds flight routes that maximize both your time and budget without compromising on quality.",
  },
  {
    icon: Headphones,
    title: "24/7 Concierge",
    desc: "Human-led support that stays with you from the moment of booking until you've successfully reached your hotel.",
  },
  {
    icon: Leaf,
    title: "Sustainable Travel",
    desc: "We automatically calculate and offer carbon offset credits for every mile you fly, partnering with reforestation projects globally.",
  },
];

export const tripTypes = [
  { label: "Oneway", value: "O" },
  { label: "Round Trip", value: "R" },
];

export const specialFares = [
  { id: "Regular", title: "Regular", desc: "Regular fares" },
  { id: "Student", title: "Student", desc: "Extra discounts/baggage" },
  { id: "Armed", title: "Armed Forces", desc: "Up to ₹ 600 off" },
  { id: "Senior", title: "Senior Citizen", desc: "Up to ₹ 600 off" },
  { id: "Doctor", title: "Doctor and Nurses", desc: "Up to ₹ 600 off" },
];

export const stories = [
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDXx2pcc3BGwA9D9hrGcFpjCA6_1a0E6DlALYJ5_QyxH85ICdjyO_lckEKIp6suzdEJq4cyV3WVHJVpM0wsOXBco9333xi9ljss9xsfvzQxaJc21G7HhcG9lEjk1u8ELhu03DlEwTB4PyWaD5-2PyMrYtm5XXd28v4PRhcLrTJnzLBToTspczso27JHZKFuvwRzL3ibZ5cEF2UHp7ddWYt-t4VmzXj2OzfX89mEpIYmxNROms9MwWvjxDr8HNbeR2wes9uo5lPpHbMF",
    tag: "Travel Guide",
    title: "The Best Kept Secrets of Bali",
    desc: "Discover hidden waterfalls and remote mountain villages that tourist maps often miss in the heart of Indonesia.",
  },
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCQyE8s_n-BMux4ekVGlYLpp7mmgGRADR7pVu4KCihSCTy9ztB06GlWg_5I8_wlfSUNr6tUbK0xC7pLsVMKkxauD0mZ3FXaCFMCCV-Wlnd5CKPrdVmzwgOfdQRDAV2CedZj4rFB7aPSZRM9iGuBIUbJGwA6VKyagKezUToxiXP5bB6frdwEObI-NQtGi3NFVZuRZgvMsj9KcfgbKqEYxx9hB_bKSqhRH05uvQoIaViIww8HXvkpob-Ivk0C8OBHR8gZQMKkJBGT4sp5",
    tag: "Editor's Note",
    title: "Coastal Living: The Amalfi Coast",
    desc: "A photographic journey through Italy's most dramatic coastline and the culinary delights it holds.",
  },
];

export const partners = [
  { name: "Emirates", iata: "EK" },
  { name: "Lufthansa", iata: "LH" },
  { name: "Qatar Airways", iata: "QR" },
  { name: "Singapore Airlines", iata: "SQ" },
  { name: "Etihad Airways", iata: "EY" },
  { name: "Cathay Pacific", iata: "CX" },
  { name: "Air France", iata: "AF" },
  { name: "Swiss International", iata: "LX" },
  { name: "EVA Air", iata: "BR" },
  { name: "ANA", iata: "NH" },
  { name: "Finnair", iata: "AY" },
  { name: "Qantas", iata: "QF" },
  { name: "Turkish Airlines", iata: "TK" },
  { name: "KLM", iata: "KL" },
  { name: "United Airlines", iata: "UA" },
];

export const footerData = [
  {
    title: "Exploration",
    links: [
      "Destinations",
      "Flight Search",
      "Luxury Hotels",
      "Private Charters",
      "Travel Stories",
    ],
  },
  {
    title: "Organization",
    links: [
      "About AeroEdit",
      "Careers",
      "Sustainability",
      "Press Relations",
      "Contact Support",
    ],
  },
];

export const navbarData = {
  navLinks: [
    { name: "Destinations", href: "#" },
    { name: "Flights", href: "/flights" },
    { name: "Hotels", href: "#" },
    { name: "Stories", href: "#" },
  ],
};

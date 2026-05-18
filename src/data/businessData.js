export const business = {
  name: "Restaurant la signature du parc",
  shortLabel: "Upmarket Restaurant & Private Dining",
  type: "Upmarket restaurant",

  location: {
    address: "Le Joyau du Parc, Bd Mohamed Zerktouni, Mohammedia 28800, Morocco",
    city: "Mohammedia",
    country: "Morocco",
    latitude: 33.707361,
    longitude: -7.3967207,
    plusCode: "PJ43+W8 Mohammedia, Morocco",
  },

  contact: {
    phone: "+212 5 23 31 23 90",
    phoneLink: "tel:+212523312390",
    instagram: "https://instagram.com/la_signature_du_parc?igshid=MjEwN2IyYWYwYw==",
    instagramHandle: "@la_signature_du_parc",
    googleMaps:
      "https://www.google.com/maps/place/Restaurant+la+signature+du+parc/data=!4m7!3m6!1s0xda7b7c8a80386d7:0x2b8b499c455783e5!8m2!3d33.707361!4d-7.3967207!16s%2Fg%2F11tg3vcj1f!19sChIJ14YDqMi3pw0R5YNXRZxJiys?authuser=0&hl=en&rclk=1",
  },

  hours: {
    schedule: "12 PM – 12 AM, daily",
    timezone: "Africa/Casablanca",
    days: [
      { day: "Monday", open: "12 PM", close: "12 AM" },
      { day: "Tuesday", open: "12 PM", close: "12 AM" },
      { day: "Wednesday", open: "12 PM", close: "12 AM" },
      { day: "Thursday", open: "12 PM", close: "12 AM" },
      { day: "Friday", open: "12 PM", close: "12 AM" },
      { day: "Saturday", open: "12 PM", close: "12 AM" },
      { day: "Sunday", open: "12 PM", close: "12 AM" },
    ],
  },

  reviews: {
    rating: 4.4,
    total: 164,
    breakdown: {
      5: 111,
      4: 26,
      3: 13,
      2: 4,
      1: 10,
    },
  },

  peakTimes: [
    { day: "Sunday", time: "4 PM", score: 100, label: "Peak" },
    { day: "Sunday", time: "5 PM", score: 95, label: "Very Busy" },
    { day: "Sunday", time: "3 PM", score: 93, label: "Very Busy" },
    { day: "Saturday", time: "4 PM", score: 89, label: "Very Busy" },
    { day: "Saturday", time: "3 PM", score: 86, label: "Busy" },
    { day: "Saturday", time: "9 PM", score: 83, label: "Busy" },
    { day: "Saturday", time: "10 PM", score: 80, label: "Busy" },
  ],

  features: [
    "Dine-in",
    "Takeaway",
    "Outdoor seating",
    "Lunch",
    "Dinner",
    "Solo dining",
    "Catering",
    "Dessert",
    "Table service",
    "Accepts reservations",
    "Private dining room",
    "Bar on site",
    "Great cocktails",
    "Great coffee",
    "Great dessert",
    "Great tea selection",
    "Great wine list",
    "Halal food",
    "Happy-hour drinks",
    "Late-night food",
    "Small plates",
    "Vegan options",
    "Vegetarian options",
    "Kids' menu",
    "High chairs",
    "Changing tables",
    "Family friendly",
    "Wheelchair-accessible entrance",
    "Wheelchair-accessible seating",
    "Wheelchair-accessible toilet",
    "Credit cards accepted",
    "Debit cards accepted",
    "NFC mobile payments accepted",
    "Free parking lot",
    "Paid street parking",
  ],

  atmosphere: [
    "Upmarket",
    "Romantic",
    "Trendy",
    "Cosy",
    "Quiet",
    "Casual",
    "Bar on site",
  ],

  accessibility: [
    { label: "Wheelchair-accessible entrance", icon: "DoorOpen" },
    { label: "Wheelchair-accessible seating", icon: "Armchair" },
    { label: "Wheelchair-accessible toilet", icon: "Accessibility" },
    { label: "High chairs", icon: "Baby" },
    { label: "Changing tables", icon: "Baby" },
    { label: "Kids' menu", icon: "UtensilsCrossed" },
  ],

  payments: [
    "Credit cards",
    "Debit cards",
    "NFC mobile payments",
  ],

  parking: [
    "Free parking lot",
    "Paid street parking",
  ],
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Experience", href: "#experience" },
  { label: "Menu", href: "#menu" },
  { label: "Reservations", href: "#reservations" },
  { label: "Private Dining", href: "#private-dining" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];

export const heroContent = {
  headline: "Upmarket Dining, Cocktails & Private Moments in Mohammedia",
  subheadline:
    "Reserve lunch, dinner, outdoor seating, or private dining at Restaurant la signature du parc — open daily from 12 PM to midnight.",
};

export const trustBadges = [
  { text: "4.4★ on Google", icon: "Star" },
  { text: "164 Reviews", icon: "MessageSquare" },
  { text: "Reservations Accepted", icon: "CalendarCheck" },
  { text: "Private Dining Room", icon: "DoorClosed" },
  { text: "Outdoor Seating", icon: "TreePine" },
  { text: "Weekend Peak Demand", icon: "TrendingUp" },
];

export const demoMenuCategories = [
  {
    title: "Lunch Plates",
    icon: "Sun",
    image: "lunch-plates.jpg",
    items: ["Grilled Mediterranean Sea Bass", "Herb-Crusted Lamb Chops", "Roasted Vegetable Tagine"],
  },
  {
    title: "Dinner Experience",
    icon: "Moon",
    image: "dinner-experience.jpg",
    items: ["Pan-Seared Duck Breast", "Filet Mignon with Truffle Jus", "Lobster Risotto"],
  },
  {
    title: "Cocktails & Spirits",
    icon: "Wine",
    image: "cocktails.jpg",
    items: ["Signature Gold Martini", "Moroccan Sunset Spritz", "Aged Whisky Old Fashioned"],
  },
  {
    title: "Wine Selection",
    icon: "GlassWater",
    image: "wine-selection.jpg",
    items: ["Château Roslane Rouge", "Domaine de la Zouina Blanc", "Médaillon Gris Rosé"],
  },
  {
    title: "Coffee & Tea",
    icon: "Coffee",
    image: "coffee-tea.jpg",
    items: ["Signature Espresso", "Moroccan Mint Tea", "Lavender Latte"],
  },
  {
    title: "Desserts",
    icon: "Cake",
    image: "dessert.jpg",
    items: ["Crème Brûlée", "Chocolate Fondant", "Seasonal Fruit Tart"],
  },
  {
    title: "Vegan & Vegetarian",
    icon: "Leaf",
    image: "vegan-vegetarian.jpg",
    items: ["Wild Mushroom Pasta", "Stuffed Bell Peppers", "Quinoa Buddha Bowl"],
  },
  {
    title: "Small Plates",
    icon: "UtensilsCrossed",
    image: "small-plates.jpg",
    items: ["Truffle Fries", "Burrata with Heirloom Tomatoes", "Tuna Tartare"],
  },
];

export const demoReviews = [
  {
    name: "Demo Reviewer A",
    rating: 5,
    text: "Beautiful ambiance and the private dining room was perfect for our celebration. The cocktails were exceptional.",
    note: "This is a demo review-style card, not a real customer quote.",
  },
  {
    name: "Demo Reviewer B",
    rating: 5,
    text: "Loved the outdoor seating area. Great for a relaxing weekend lunch. The wine list impressed us.",
    note: "This is a demo review-style card, not a real customer quote.",
  },
  {
    name: "Demo Reviewer C",
    rating: 4,
    text: "Wonderful dinner experience with family-friendly service. The desserts were a highlight. Will definitely return.",
    note: "This is a demo review-style card, not a real customer quote.",
  },
];

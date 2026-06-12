// ============================================================
// Golden Hands Bakery — Site Data
// Edit business info, hours, menu, and prices here.
// No developer needed to update this file.
// ============================================================

const BAKERY = {
  name: "Golden Hands Bakery",
  tagline: "Donuts & Pastries — Freshly Baked",
  taglineSub: "Made Fresh Daily · Never Frozen",
  address: {
    street: "6016 Wooster Pike",
    city: "Cincinnati",
    state: "OH",
    zip: "45227",
    neighborhood: "Fairfax",
    full: "6016 Wooster Pike, Cincinnati, OH 45227",
    mapsUrl: "https://maps.app.goo.gl/LLUJgXRrwyYWadvW8",
  },
  phone: "(513) 272-2000",
  phoneTel: "+15132722000",
  socials: {
    facebook: "https://www.facebook.com/profile.php?id=100075963113660",
    instagram: "https://www.instagram.com/golden_hands_bakery_/",
    facebookHandle: "Golden Hands Bakery",
    instagramHandle: "@golden_hands_bakery_",
  },
  // TODO: confirm prices with the business before publishing
  dozenPrice: "$10", // TODO: verify current price
  // Hours — format: [open, close] in 24h, or null for closed
  hours: [
    { day: "Monday",    short: "Mon", open: "5:00 AM", close: "2:00 PM" },
    { day: "Tuesday",   short: "Tue", open: "5:00 AM", close: "2:00 PM" },
    { day: "Wednesday", short: "Wed", open: "5:00 AM", close: "2:00 PM" },
    { day: "Thursday",  short: "Thu", open: "5:00 AM", close: "2:00 PM" },
    { day: "Friday",    short: "Fri", open: "5:00 AM", close: "4:00 PM" },
    { day: "Saturday",  short: "Sat", open: "5:00 AM", close: "4:00 PM" },
    { day: "Sunday",    short: "Sun", open: "5:00 AM", close: "3:00 PM" },
  ],
  // Open/close in minutes-since-midnight for JS comparison
  hoursMinutes: [
    { open: 300, close: 840 },  // Mon
    { open: 300, close: 840 },  // Tue
    { open: 300, close: 840 },  // Wed
    { open: 300, close: 840 },  // Thu
    { open: 300, close: 960 },  // Fri
    { open: 300, close: 960 },  // Sat
    { open: 300, close: 900 },  // Sun
  ],
};

const MENU = [
  {
    category: "Yeast Donuts",
    icon: "🍩",
    note: "Selection varies daily — get here early, favorites sell out!",
    items: [
      { name: "Glazed", description: "Classic light & airy glaze — the OG", price: null },
      { name: "Chocolate Frosted", description: "Rich chocolate with a pillowy yeast base", price: null },
      { name: "Strawberry Frosted", description: "Bright strawberry icing, fresh & fruity", price: null },
      { name: "Lemon-Filled", description: "Tangy lemon cream hidden inside", price: null },
      { name: "Boston Cream", description: "Custard-filled with chocolate ganache", price: null },
      { name: "Maple Bar", description: "Long john with sweet maple glaze", price: null },
      { name: "Jelly-Filled", description: "Jam-stuffed, sugar-dusted perfection", price: null },
    ],
  },
  {
    category: "Cake Donuts",
    icon: "🎂",
    note: null,
    items: [
      { name: "Old-Fashioned Glazed", description: "Dense, cake-style with a crackle glaze", price: null },
      { name: "Sour Cream", description: "Tender, tangy, melt-in-your-mouth", price: null },
      { name: "Blueberry Cake", description: "Real blueberries in every bite", price: null },
      { name: "Chocolate Cake", description: "Double chocolate, no apologies", price: null },
    ],
  },
  {
    category: "Specialty Items",
    icon: "⭐",
    note: "Crowd favorites — arrive early or call ahead",
    items: [
      { name: "Apple Fritter", description: "Chunky apple, cinnamon, irregular & gorgeous — a best-seller", price: null },
      { name: "Apple Crunch Donut", description: "Cinnamon apple crumble topping on a yeast base", price: null },
      { name: "Elephant Ear", description: "Hand-stretched, cinnamon-sugar-dusted flat pastry", price: null },
      { name: "Cinnamon Roll", description: "Soft, warm, cream-cheese-glazed swirl", price: null },
      { name: "Sugar Pillows", description: "Light, cloud-like, dusted in sugar — a Golden Hands original", price: null },
    ],
  },
  {
    category: "Pastries & Breads",
    icon: "🥐",
    note: null,
    items: [
      { name: "Sourdough Bread", description: "Crusty, tangy, freshly baked daily", price: null },
      { name: "Seeded Bread", description: "Hearty, nutty, loaded with seeds", price: null },
      { name: "Pretzels", description: "Soft, chewy, warm from the oven", price: null },
      { name: "Lemon Poppy Seed Muffin", description: "Bright citrus with a delicate crunch", price: null },
      { name: "Chocolate Chip Cookie", description: "Crisp edge, gooey center — house-baked", price: null },
    ],
  },
  {
    category: "Breakfast Sandwiches",
    icon: "🥪",
    note: "TODO: confirm current sandwich options & prices",
    items: [
      { name: "Breakfast Sandwich", description: "Ask your baker for today's selection", price: null },
    ],
  },
  {
    category: "By the Dozen",
    icon: "📦",
    note: "Mix & match any donuts. Call ahead for large orders.",
    items: [
      { name: "Assorted Dozen", description: "You pick 'em — mix any 12 donuts", price: "$10" }, // TODO: verify
      { name: "Half-Dozen", description: "Any 6 donuts", price: null }, // TODO: confirm price
      { name: "Catering Dozen (bulk)", description: "10+ dozens — call for pricing", price: "Call us" },
    ],
  },
];

const REVIEWS = [
  {
    author: "Sarah M.",
    source: "Google",
    stars: 5,
    text: "Absolutely the best donuts in Cincinnati. The apple fritter is life-changing. I drive 20 minutes just for these — worth every mile.",
  },
  {
    author: "James T.",
    source: "Yelp",
    stars: 5,
    text: "Found this gem through Nextdoor and now I'm a regular. Family-owned, incredibly friendly staff, and the donuts are fresh every single morning. Never going back to a chain.",
  },
  {
    author: "Maria L.",
    source: "Google",
    stars: 5,
    text: "As a mom with a peanut-allergic kid, I LOVE that Golden Hands is nut-free. We don't have to worry — and the donuts are amazing. Cinnamon rolls are our Saturday tradition.",
  },
  {
    author: "David K.",
    source: "Yelp",
    stars: 5,
    text: "Ordered 10 dozen for our office. They had everything ready at 7 AM, still warm, and the team was blown away. Best catering decision we've made.",
  },
  {
    author: "Rebecca O.",
    source: "Google",
    stars: 5,
    text: "The sugar pillows are something else. I've never seen them anywhere else in the city. Golden Hands is a Cincinnati treasure.",
  },
];

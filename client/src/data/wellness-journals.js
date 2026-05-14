// wellness-journals.js

// ===== ALL TITLES (FROM YOUR DATA) =====
const titles = [
  "Serenity",
  "Resolve",
  "Cold",
  "Oasis",
  "Ivy",
  "Flowerbed",
  "Delight",
  "Wonder",
  "Jardin",
  "It's Happening",
  "Lavender Lane",
  "Leafy",
  "Tropical Dream",
  "Fields of Bloom",
  "Initials | A",
  "Best Is Yet To Come",
  "Flower Town",
  "The Stripes",
  "Good Times",
  "Magic",
  "Abstract Symphony",
  "Lucy",
  "Color Maze",
  "Dear Diary",
  "Aurora",
  "The Ideas",
  "Wild",
  "Into The Wild",
  "Promise",
  "Daily Self-care",
  "Mosaic",
  "Maze",
  "Artisan's Palette",
  "Petunia",
  "Feels Like Summer",
  "Bloom",
  "Aqua",
  "Mylo",
  "Spring Fling",
  "Muse",
  "Midnight Mirage",
  "Keep Flying",
  "Cordelia",
  "Bright Days"
];

// ===== COLOR POOL (FROM YOUR HEX + COLOR NAMES) =====
const colorPool = [
  { id: "blue", hex: "#3859a8" },
  { id: "lightpink", hex: "#d4b2d5" },
  { id: "coral", hex: "#ea4e49" },
  { id: "peach", hex: "#F5B1CF" },
  { id: "cream", hex: "#F5E9CA" },
  { id: "turquoise", hex: "#84aedc" },
  { id: "dark", hex: "#122434" },
  { id: "olive", hex: "#6B8E23" },
  { id: "gold", hex: "#DAA520" },
  { id: "red", hex: "#FF4500" },
];

// simple color picker (efficient + predictable)
const pickColors = (index) => {
  const first = colorPool[index % colorPool.length];
  const second = colorPool[(index + 3) % colorPool.length];

  return {
    colors: [first, second],
    defaultColorId: first.id,
  };
};

// ===== FINAL PRODUCTS (50 IMAGES) =====
export const products = Array.from({ length: 50 }).map((_, index) => {
  const title = titles[index % titles.length];
  const colorData = pickColors(index);

  return {
    id: index + 1,
    title,
    category: "Wellness Journal",
    price: 1599,
    oldPrice: 1799,
    img: `/Images/wellness/i${index + 1}.webp`,
    productType: "journal",
    inStock: true,

    slug: title
      .toLowerCase()
      .replace(/[^\w\s]/g, "")
      .replace(/\s+/g, "-"),

    ...colorData,
  };
});

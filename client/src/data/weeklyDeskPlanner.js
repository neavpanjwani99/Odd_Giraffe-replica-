// weeklyDeskPlanner.js

const titles = [
  "Jardin",
  "Classic",
  "Botany",
  "Good Times",
  "Floral Maze",
  "Groove",
  "It's Happening",
  "Artisan's Palette",
  "Color Wave",
  "Abstract Symphony",
  "Flower Town",
  "Evermore",
  "Fresh Harvest",
  "Midnight Mirage",
  "Begonia",
  "Vintage Dreams",
  "Rosy Red",
  "Mesmerize",
  "Cherry Maze",
  "Verbena",
  "Infinite Possibilities",
  "Victoria",
  "Blooming Fields",
  "Winter Winds",
  "Blossom",
  "Ivy",
  "Floral Field",
  "Blue Maze"
];

export const products = titles.map((title, index) => ({
  id: index + 1,
  title,
  category: "Weekly Desk Planner",
  price: 799,
  oldPrice: null,
  img: `/Images/Planner/Weekly-Desk-Planner/img${index + 1}.webp`,
  inStock: false,
  productType: "planner",
}));

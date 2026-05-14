// listNotepads.js

const titles = [
  "Color Wave",
  "Floral Dreams",
  "Blossom",
  "Classic",
  "Abstract Symphony",
  "Verbena",
  "Maze",
  "The Antique",
  "Good Times",
  "Vintage Dreams",
];

export const products = titles.map((title, index) => ({
  id: index + 1,
  title: title,
  category: "List Notepads",
  price: 699,
  oldPrice: null,
  img: `/Images/List-Notepads/${index + 1}.webp`,
  inStock: false, 
  productType: "notepad",
}));

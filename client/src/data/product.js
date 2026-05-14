// products.js

const imageCount = 20;

export const products = Array.from({ length: imageCount }).map((_, index) => ({
  id: index + 1,
  title: "Bridal Planner",
  category: "Bridal Planner",
  price: 2499,
  oldPrice: 2699,
  img: `/Images/Bridal/Bridal-Planner/${index + 1}.webp`,
  inStock: false,
  productType: "photobook",
}));

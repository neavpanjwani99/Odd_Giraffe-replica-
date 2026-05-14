// products.js — FINAL

// ===== IMAGES (your existing imports stay SAME) =====
import littlejoy from "../assets/spb-photobooks/little-joys.webp";
import sparks from "../assets/spb-photobooks/Sparks.webp";
import picturepostcard from "../assets/spb-photobooks/picture-postcards.webp";
import valentines from "../assets/spb-photobooks/Valentine-Day.webp";
import timeless from "../assets/spb-photobooks/little-joys.webp";
import polaroids from "../assets/spb-photobooks/polaroids.webp";
import littlejoy1 from "../assets/spb-photobooks/little-joys-dog.webp";
import polaroids1 from "../assets/spb-photobooks/Polaroids-pink.webp";
import familytimeless from "../assets/spb-photobooks/timeless-family.webp";
import oldtimeless from "../assets/spb-photobooks/timeless-old.webp";
import polaroids2 from "../assets/spb-photobooks/1.webp";
import magic from "../assets/spb-photobooks/2.webp";
import polaroids3 from "../assets/spb-photobooks/3.webp";
import Bestdad from "../assets/spb-photobooks/4.webp";
import timeless1 from "../assets/spb-photobooks/5.webp";
import celebrations from "../assets/spb-photobooks/6.webp";
import bestmum from "../assets/spb-photobooks/7.webp";
import timeless2 from "../assets/spb-photobooks/8.webp";
import polaroids4 from "../assets/spb-photobooks/9.webp";
import BigLittleMoments from "../assets/spb-photobooks/10.webp";

// rest 30 links

import p1 from "../assets/spb-photobooks/11.webp";
import p2 from "../assets/spb-photobooks/12.webp";
import p3 from "../assets/spb-photobooks/13.webp";
import p4 from "../assets/spb-photobooks/14.webp";
import p5 from "../assets/spb-photobooks/15.webp";
import p6 from "../assets/spb-photobooks/16.webp";
import p7 from "../assets/spb-photobooks/17.webp";
import p8 from "../assets/spb-photobooks/18.webp";
import p9 from "../assets/spb-photobooks/19.webp";
import p10 from "../assets/spb-photobooks/20.webp";
import p11 from "../assets/spb-photobooks/21.webp";
import p12 from "../assets/spb-photobooks/22.webp";
import p13 from "../assets/spb-photobooks/23.webp";
import p14 from "../assets/spb-photobooks/24.webp";
import p15 from "../assets/spb-photobooks/25.webp";
import p16 from "../assets/spb-photobooks/26.webp";
import p17 from "../assets/spb-photobooks/27.webp";
import p18 from "../assets/spb-photobooks/28.webp";
import p19 from "../assets/spb-photobooks/29.webp";
import p20 from "../assets/spb-photobooks/30.webp";
import p21 from "../assets/spb-photobooks/31.webp";
import p22 from "../assets/spb-photobooks/32.webp";
import p23 from "../assets/spb-photobooks/33.webp";
import p24 from "../assets/spb-photobooks/34.webp";
import p25 from "../assets/spb-photobooks/35.webp";
import p26 from "../assets/spb-photobooks/36.webp";
import p27 from "../assets/spb-photobooks/37.webp";
import p28 from "../assets/spb-photobooks/38.webp";
import p29 from "../assets/spb-photobooks/39.webp";
import p30 from "../assets/spb-photobooks/40.webp";
import p31 from "../assets/spb-photobooks/41.webp";
import p32 from "../assets/spb-photobooks/42.webp";
import p33 from "../assets/spb-photobooks/43.webp";
import p34 from "../assets/spb-photobooks/44.webp";
import p35 from "../assets/spb-photobooks/45.webp";
import p36 from "../assets/spb-photobooks/46.webp";
import p37 from "../assets/spb-photobooks/47.webp";
import p38 from "../assets/spb-photobooks/48.webp";
import p39 from "../assets/spb-photobooks/49.webp";
import p40 from "../assets/spb-photobooks/50.webp";
import p41 from "../assets/spb-photobooks/51.webp";
import p42 from "../assets/spb-photobooks/52.webp";
import p43 from "../assets/spb-photobooks/53.webp";
import p44 from "../assets/spb-photobooks/54.webp";
import p45 from "../assets/spb-photobooks/55.webp";
import p46 from "../assets/spb-photobooks/56.webp";
import p47 from "../assets/spb-photobooks/57.webp";
import p48 from "../assets/spb-photobooks/58.webp";
import p49 from "../assets/spb-photobooks/59.webp";
import p50 from "../assets/spb-photobooks/60.webp";

// ===== IMAGE POOL =====
const imagePool = [
  littlejoy,
  sparks,
  picturepostcard,
  valentines,
  timeless,
  polaroids,
  littlejoy1,
  polaroids1,
  familytimeless,
  oldtimeless,
  polaroids2,
  magic,
  polaroids3,
  Bestdad,
  timeless1,
  celebrations,
  bestmum,
  timeless2,
  polaroids4,
  BigLittleMoments,
  p1,
  p2,
  p3,
  p4,
  p5,
  p6,
  p7,
  p8,
  p9,
  p10,
  p11,
  p12,
  p13,
  p14,
  p15,
  p16,
  p17,
  p18,
  p19,
  p20,
  p21,
  p22,
  p23,
  p24,
  p25,
  p26,
  p27,
  p28,
  p29,
  p30,
  p31,
  p32,
  p33,
  p34,
  p35,
  p36,
  p37,
  p38,
  p39,
  p40,
  p41,
  p42,
  p43,
  p44,
  p45,
  p46,
  p47,
  p48,
  p49,
  p50,
];

// ===== TITLES (YOUR DATA, CLEANED) =====
const titles = [
  "Little Joys",
  "Sparks",
  "Picture Postcards",
  "Valentine's Day | Little Joys",
  "Timeless",
  "Polaroids",
  "Magic",
  "Best Dad | Little Joys",
  "Best Mum | Little Joys",
  "Big Little Moments",
  "Dear Moments",
  "Memories",
  "You & Me",
  "Celebrations",
  "Days Like These",
  "Retro Roll",
  "Best Moments",
  "Picture Perfect",
  "Framed",
];

// ===== COLOR POOL (FROM YOUR HEX DATA) =====
const colorPool = [
  { id: "cream", hex: "#fffaf2" },
  { id: "charcoal", hex: "#302e2f" },
  { id: "forest", hex: "#085346" },
  { id: "lavender", hex: "#d0ccde" },
  { id: "blush", hex: "#f5dbe1" },
  { id: "kraft", hex: "#e8d8c9" },
  { id: "mustard", hex: "#b87e20" },
  { id: "navy", hex: "#3664ac" },
  { id: "slate", hex: "#26454d" },
  { id: "soft-grey", hex: "#c8c6d6" },
];

// ===== HELPERS =====
const pickColors = () => {
  const count = Math.floor(Math.random() * 3) + 1;
  const shuffled = [...colorPool].sort(() => 0.5 - Math.random());
  const selected = shuffled.slice(0, count);

  return {
    colors: selected,
    availableColors: selected.map((c) => c.id),
    defaultColorId: selected[0].id,
  };
};

const categories = [
  "Travel & Holidays",
  "Couples & Wedding",
  "Baby & Early years",
  "Family Memories",
];

// ===== FINAL PRODUCTS (200) =====
export const products = Array.from({ length: 200 }).map((_, i) => {
  const colorData = pickColors();

  return {
    id: i + 1,
    title: titles[i % titles.length],
    slug: `${titles[i % titles.length]
      .toLowerCase()
      .replace(/\s+/g, "-")}-${i + 1}`,

    category:
      i % 5 === 0
        ? "Travel & Holidays"
        : i % 5 === 1
          ? "Travel & Holidays"
          : i % 5 === 2
            ? "Couples & Wedding"
            : i % 5 === 3
              ? "Baby & Early years"
              : "Family Memories",

    price: 1499,
    oldPrice: 1699,

    img: imagePool[i % imagePool.length],

    productType: i % 5 === 0 ? "spiralbook" : "photobook",
    size: "Mini",
    inStock: i % 7 !== 0, // ~15% out of stock

    ...colorData,
  };
});

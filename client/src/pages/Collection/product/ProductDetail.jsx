import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { products } from "../../../data/products";
import NavigationBar from "../../../components/navigationbar.jsx";
import Footer from "../../../components/Footer.jsx";
import OfferPopup from "../../../components/popup.jsx";
import { useCart } from "../../../context/CartContext";
import ReviewSection from "../../../components/ReviewSection";

import { testimonials } from "../../../data/testimonials";
import {
  Heart,
  Search,
  Home,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function ProductDetail() {
const [showPhotoPopup, setShowPhotoPopup] = useState(false);
const [uploadedImages, setUploadedImages] = useState([]);
const MIN_IMAGES = 5;const { addToCart } = useCart();
const [firstName, setFirstName] = useState("");
const [lastName, setLastName] = useState("");
const [nameError, setNameError] = useState("");
const handleImageUpload = (e) => {
  const files = Array.from(e.target.files);

  setUploadedImages((prev) => [...prev, ...files]);
};
    const { id } = useParams();
const product = products.find(
  (p) => String(p.id) === String(id)
);
if (!product) {
  return <div className="p-20">Product not found</div>;
}

// const handleImageUpload = (e) => {
//   const files = Array.from(e.target.files);
//   setUploadedImages(files);
// };

    const AUTO_SCROLL_TIME = 4000;
    const [binding, setBinding] = useState("classic");
    const [active, setActive] = useState(0);
    const PLANNER_VIEWS = {
        classic: [
            { id: 1, label: "Family & friends", img: "/Images/inside/classic/6.jpg" },
            { id: 2, label: "Special ones", img: "/Images/inside/classic/7.webp" },
            { id: 3, label: "Wedding day", img: "/Images/inside/classic/8.webp" },
            { id: 4, label: "Travel & adventure", img: "/Images/inside/classic/9.jpg" },
            { id: 5, label: "Memories", img: "/Images/inside/classic/10.webp" },
        ],
        
    }; const activePlannerViews = PLANNER_VIEWS[binding];
const [activeColor, setActiveColor] = useState("blue");
   
const COLOR_IMAGE_MAP = {
  green: [
    "/Images/product/new/10.webp",
        "/Images/product/new/2.webp",
        "/Images/product/new/3.webp",
        "/Images/product/new/4.webp",
        "/Images/product/new/5.webp",
        "/Images/product/new/6.webp",
        "/Images/product/new/7.webp",
        "/Images/product/new/8.webp",
        "/Images/product/new/9.webp",
  ],
  blue: [
    "/Images/product/new/1.webp",
        "/Images/product/new/2.webp",
        "/Images/product/new/3.webp",
        "/Images/product/new/4.webp",
        "/Images/product/new/5.webp",
        "/Images/product/new/6.webp",
        "/Images/product/new/7.webp",
        "/Images/product/new/8.webp",
        "/Images/product/new/9.webp",
  ],
  pink: [
    "/Images/product/new/13.webp",
        "/Images/product/new/2.webp",
        "/Images/product/new/3.webp",
        "/Images/product/new/4.webp",
        "/Images/product/new/5.webp",
        "/Images/product/new/6.webp",
        "/Images/product/new/7.webp",
        "/Images/product/new/8.webp",
        "/Images/product/new/9.webp",
  ],
  "cream-light": [
    "/Images/product/new/12.webp",
        "/Images/product/new/2.webp",
        "/Images/product/new/3.webp",
        "/Images/product/new/4.webp",
        "/Images/product/new/5.webp",
        "/Images/product/new/6.webp",
        "/Images/product/new/7.webp",
        "/Images/product/new/8.webp",
        "/Images/product/new/9.webp",
  ],
  "cream-dark": [
   "/Images/product/new/11.webp",
        "/Images/product/new/2.webp",
        "/Images/product/new/3.webp",
        "/Images/product/new/4.webp",
        "/Images/product/new/5.webp",
        "/Images/product/new/6.webp",
        "/Images/product/new/7.webp",
        "/Images/product/new/8.webp",
        "/Images/product/new/9.webp",
  ],
};

    const images = [
        "/Images/artists/1.jpg",
        "/Images/artists/2.jpg",
        "/Images/artists/3.webp",
    ];

    const moreToLove = [{ id: 1, title: "Fave Moments", category: "Photo Notebook", price: 799, oldPrice: 999, img: "/Images/Photos/1.webp", sale: false, }, { id: 2, title: "Daylight", category: "Notebook", price: 799, oldPrice: 999, img: "/Images/Photos/2.webp", sale: true, }, { id: 3, title: "All Hearts", category: "Photo Notebook", price: 799, oldPrice: 999, img: "/Images/Photos/3.webp", sale: false,}, { id: 4, title: "Daylight", category: "Daily Planner", price: 1599, oldPrice: 1799, img: "/Images/Photos/4.webp", sale: true, }, { id: 5, title: "Photo Reel", category: "Photo Notebook", price: 799, oldPrice: 999, img: "/Images/Photos/5.webp", sale: false}
    ];

    const HIDE_ADD_TO_BAG = [1, 2, 3, 4, 5];
    const ITEMS_PER_SLIDE = 5;
    const [index, setIndex] = useState(0);

    const maxIndex = Math.ceil(moreToLove.length / ITEMS_PER_SLIDE) - 1;
    const nextMoreToLove = () => {
        if (index < maxIndex) setIndex(index + 1);
    };

    const prevMoreToLove = () => {
        if (index > 0) setIndex(index - 1);
    };


    const activeImages = COLOR_IMAGE_MAP[activeColor];

    const [activeImage, setActiveImage] = useState(activeImages[0]);

    const startAutoSlide = () => {
        window.__moreToLoveTimer = setInterval(() => {
            setIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
        }, 4000);
    };

    useEffect(() => {
        startAutoSlide();
        return () => clearInterval(window.__moreToLoveTimer);
    }, []);

    const sliderRef = useRef(null);
    let startX = 0;

    const onTouchStart = (e) => {
        startX = e.touches[0].clientX;
    };

    const [testimonialIndex, setTestimonialIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setTestimonialIndex(
                (prev) => (prev + 1) % testimonials.length
            );
        }, AUTO_SCROLL_TIME);

        return () => clearInterval(timer);
    }, []);

    const prevTestimonial = () => {
        setTestimonialIndex(
            (testimonialIndex - 1 + testimonials.length) % testimonials.length
        );
    };

    const nextTestimonial = () => {
        setTestimonialIndex(
            (testimonialIndex + 1) % testimonials.length
        );
    };

    const wonderProducts = [
        {
            img: "/Images/extra/11.webp",
            title: "Little Joys",
            type: "Mini PhotoBook",
            price: "1,499",
            old: "1,699",
            sale: true,
            colors: [
               { id: "cream", hex: "#F3EDE4" },   // off-white / cream
  { id: "peach", hex: "#F1C9A8" },   // soft peach
  { id: "charcoal", hex: "#1F1F1F" }
            ],
        },
        {
            img: "/Images/extra/12.webp",
            title: "Extra pages - for Mini Photobook",
            type: "",
            price: "40",
            old: "",
            sale: true,
        },
        {
            img: "/Images/extra/13.webp",
             title: "Little Joys",
            type: "Mini PhotoBook",
            price: "1,499",
            old: "1,699",
            colors: [
                 { id: "peach", hex: "#F1C9A8" }, 
            ],
        },
        {
            img: "/Images/extra/14.webp",
            title: "Best Moments",
            type: "Mini PhotoBook",
            price: "1,499",
            old: "1,699",
            colors: [
                { id: "blue", hex: "#ede1c6" },
                { id: "cream", hex: "#F3EDE4" },   // off-white / cream
  { id: "peach", hex: "#F1C9A8" },  
            ],
        },
        {
            img: "/Images/extra/15.webp",
             title: "Little Joys",
            type: "Mini PhotoBook",
            price: "1,499",
            old: "1,699",
            colors: [
                { id: "cream", hex: "#F3EDE4" },   // off-white / cream
  { id: "peach", hex: "#F1C9A8" },   // soft peach
  { id: "charcoal", hex: "#1F1F1F" }
            ],
        },
        {
            img: "/Images/extra/16.webp",
            title: "Vintage Garden",
            type: "2026 Planner",
            price: "1,599",
            old: "1,799",
colors: [
                { id: "lavender", hex: "#C9C6E8" },
  { id: "coral", hex: "#F26B4F" },
  { id: "blush", hex: "#F6B7B3" }
            ],

        },
        {
            img: "/Images/extra/17.webp",
            title: "Maze",
            type: "2026 Planner",
            price: "1,599",
            old: "1,799",
            defaultColorId: "blue",
            colors: [
                 { id: "lavender", hex: "#C9C6E8" },
            ],
        },
        {
            img: "/Images/extra/18.webp",
            title: "Jardin",
            type: "2026 Spiral Planner",
            price: "1,699",
            old: "1,899",
            colors: [
                { id: "lavender", hex: "#C9C6E8" },
  { id: "coral", hex: "#F26B4F" },
  { id: "blush", hex: "#F6B7B3" },
                { id: "peach", hex: "#39428f" },
            ],
        },
        {
            img: "/Images/extra/19.webp",
            title: "Maze magic",
            type: "Notebook",
            price: "799",
            old: "999",
            colors: [
               { id: "lavender", hex: "#C9C6E8" },
  { id: "blush", hex: "#F6B7B3" }
            ],
        },
        {
            img: "/Images/extra/20.webp",
            title: "The Ideas",
            type: "2026 Planner",
            price: "1,599",
            old: "1,799",
            colors: [
                { id: "lavender", hex: "#C9C6E8" },
  { id: "coral", hex: "#F26B4F" },
  { id: "blush", hex: "#F6B7B3" }
            ],
        },
    ];

    const [wonderIndex, setWonderIndex] = useState(0);
    const WONDER_ITEMS_PER_SLIDE = 5;
    const WONDER_MAX =
        Math.ceil(wonderProducts.length / WONDER_ITEMS_PER_SLIDE) - 1;
   useEffect(() => {
  setActiveImage(COLOR_IMAGE_MAP[activeColor][0]);
}, [activeColor]);
    return (
        <div className="min-h-screen bg-white">
            <NavigationBar />
            <OfferPopup />

            <div className="max-w-[1400px] mx-auto px-20 mb-3">
                <section className="bg-[#fbe645]">
                    <div className="max-w-[1400px] mx-auto px-10 py-3">
                        <div className="text-center">
                            <p
                                className="text-base md:text-lg "
                                style={{
                                    fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), var(--text-font-family, "Apercu_Medium")',
                                    fontStyle: 'italic',
                                    fontSize: "20px",
                                }}
                            >
                                Get 20% Off the new 2026 Planners!
                            </p>

                            <p
                                className="text-sm md:text-base  mt-1"
                                style={{ fontFamily: "Sacramento", fontSize: "18px" }}
                            >
                                300+ designs to personalise • No code required.{" "}
                                <span className="underline font-medium cursor-pointer">
                                    Shop now!
                                </span>
                            </p>
                        </div>
                    </div>
                </section>
            </div>

            <section className="max-w-[1400px] mx-auto px-48 py-16 -mt-12">
                <div className="grid grid-cols-[460px_1fr] gap-24">

                    {/* LEFT – Sticky Gallery */}
                    <div className="sticky top-28 self-start">
                        <div className="flex gap-4">

                            {/* Thumbnails */}
                            <div className="h-[560px] overflow-y-auto pr-2 flex flex-col gap-3 scrollbar-hide">
                                {activeImages.map((img) => (
                                    <button
                                        key={img}
                                        onClick={() => setActiveImage(img)}
                                        className={`transition ring-1 ${activeImage === img ? "ring-black" : "ring-black/20"
                                            }`}
                                    >
                                        <img
                                            src={img}
                                            alt=""
                                            className="w-16 h-20 object-cover"
                                        />
                                    </button>
                                ))}
                            </div>

                            {/* Main Image */}
                            <div
                                className="relative w-[440px] h-[620px] bg-contain bg-center bg-no-repeat transition-all duration-300"
                                style={{ backgroundImage: `url(${activeImage})` }}
                            >

                                {/* Zoom */}
                                <div className="absolute top-20 right-3">
                                    <button className="w-8 h-8 rounded-full bg-white border border-black flex items-center justify-center">
                                        <Search size={14} strokeWidth={2} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT – DETAILS */}
<div className="max-w-[520px]">

  {/* Breadcrumb */}
  <p className="text-[12px] text-black/80 mb-2">
    Little Joys: A Photobook
  </p>

  {/* Title */}
  <h1
    className="text-[38px] leading-tight mb-1"
    style={{
      fontFamily:
        'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
      fontStyle: "italic",
      fontWeight: 200,
    }}
  >
    {product.title}
  </h1>

  <p className="text-[13px] text-black/60 mb-3">
    Mini PhotoBook
  </p>

  {/* Price */}
  <div className="flex items-center gap-3 mb-2">
    <span className="text-[20px] font-bold">Rs. 1,499</span>
    <span className="text-[13px] line-through bg-yellow-300 px-2">
      Rs. 1,699
    </span>
  </div>

  {/* Rating */}
  <p className="text-[13px] font-semibold text-black mb-5">
    ★★★★★ 923 reviews <br/>We're rated 4.8 out of 5 from over 1000+ reviews
  </p>

  {/* FORMAT */}
  <div className="mb-4">
    <p className="text-[13px] mb-1">Format</p>
    <select className="w-full border px-3 py-2 text-[14px]">
      <option>Square</option>
    </select>
  </div>

  {/* SIZE */}
  <div className="mb-4">
    <p className="text-[13px] mb-1">Size</p>
    <select className="w-full border px-3 py-2 text-[14px]">
      <option>Mini (6.25" x 6.25")</option>
      <option>Medium (9.0" x 9.0")</option>
    </select>
  </div>

  {/* COLOR */}
  <div className="mb-6">
    <p className="text-[13px] mb-2">Color</p>
   <div className="flex gap-3">
  {[
    { id: "green", hex: "#0f3d2e" },
  { id: "blue", hex: "#000000" },
  { id: "pink", hex: "#f0cbd5" },
  { id: "cream-light", hex: "#f5e9d9" },
  { id: "cream-dark", hex: "#e3d5c6" },
  ].map((c) => (
    <button
      key={c.id}
      onClick={() => setActiveColor(c.id)}
      className={`w-5 h-5 rounded-full border ${
        activeColor === c.id ? "ring-2 ring-black" : ""
      }`}
      style={{ backgroundColor: c.hex }}
    />
  ))}
</div>

  </div>

  {/* CTA */}
 <button
  onClick={() => setShowPhotoPopup(true)}
  className="w-full bg-black text-white py-4 text-[14px] font-semibold mb-6"
>
  Start Creating
</button>


  {/* DELIVERY */}
  <div className="text-[13px] mb-8">
    <p className="font-semibold mb-1 text-[18px]">Delivery</p>
    <p className="text-red-600 mb-1">
      Ships between Feb 22 and Feb 24
    </p>
    <p className="text-black/70 leading-relaxed">
     Our products are made to order and typically ship within 4 <br/>working days (excluding saturday-sunday). Due to the seasonal<br/> rush, orders may take up to 8-9 extra working days to dispatch.<br/> Delivery usually takes 2 to 3 working days after your order has <br/>been shipped
    </p>
  </div>

  {/* PRODUCT HIGHLIGHTS */}
  <div className="mb-6">
    <p className="font-semibold mb-2 text-[18px]">
      Product Highlights
    </p>
    <ul className="list-disc ml-4 space-y-1 text-[13px] text-black/80">
      <li>Fits 1–4 photos per page</li>
      <li>Comes with a minimum of 24 pages, add up to 72 to capture <br/>every memory</li>
      <li>Extra pages available in sets of 4 for ₹40 each</li>
      <li>A 3mm hardcover you’ll love to hold, finished in smooth silk <br/>(170gsm paper)</li>
      <li>Archival-quality 250gsm matte finish pages, crafted to make<br/> your photos feel timeless</li>
    </ul>
  </div>

   {/* ACCORDIONS */}
                        <div className="border-t text-[13px]">

                            {/* DETAILS */}
                            <details className="group border-b py-4">
                                <summary className="flex justify-between items-center cursor-pointer list-none font-medium" >
                                    The Details
                                    <span className="transition-transform duration-300 group-open:rotate-45 text-lg">
                                        +
                                    </span>
                                </summary>

                                <div className="mt-4 space-y-4 text-black/70 leading-relaxed">
                                    <h3 className="text-[38px] font-medium text-black" style={{
                                        fontFamily:
                                            'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                                        fontStyle: "italic",
                                        fontWeight: 200,
                                        lineHeight: "1.2",
                                    }}>
                                        Photo Book
                                    </h3>

                                    <p>
                                        Embrace your cherished memories or craft a heartfelt gift with Odd Giraffe’s Photo Books. With our user-friendly online editor, handpick a cover, import your photos, tailor layouts and captions to your liking. Every photo book is meticulously printed to ensure a tactile and visual delight you'll treasure. Create, reminisce, and make memories tangible with Odd Giraffe.
                                    </p>

                                    {/* <p>
                                        With natural shade, 100gsm smooth paper, a ribbon bookmark and a cover
                                        to personalise – make this your best year with your new favourite
                                        planner by your side.
                                    </p> */}
                                </div>
                            </details>

                            {/* DIMENSIONS */}
                            <details className="group border-b py-4">
                                <summary className="flex justify-between items-center cursor-pointer list-none font-medium">
                                    Dimensions & Paper Quality
                                    <span className="transition-transform duration-300 group-open:rotate-45 text-lg">
                                        +
                                    </span>
                                </summary>

                                <ul className="mt-4 ml-4 list-disc space-y-1 text-black/70">
                                    <li>Size: 6.25 x 6.25 inches</li>
                                    <li>Cover: 3mm hardback with a soft-touch silk finish</li>
                                    <li>Pages: 250gsm matte finish paper, designed to stay flat and last for years</li>
                                    <li>Page count: Minimum 24 pages, expandable in multiples of 4 (₹40 per page)</li>
                                </ul>
                            </details>

                            {/* WHATS INSIDE */}
                            {/* <details className="group border-b py-4">
                                <summary className="flex justify-between items-center cursor-pointer list-none font-medium">
                                    What’s Inside
                                    <span className="transition-transform duration-300 group-open:rotate-45 text-lg">
                                        +
                                    </span>
                                </summary>

                                <ul className="mt-4 ml-4 list-disc space-y-1 text-black/70">
                                    <li>Yearly, monthly and weekly planning</li>
                                    <li>Monthly goals, reflection and habit tracker</li>
                                    <li>Holiday list</li>
                                    <li>Cute compliments</li>
                                    <li>Monthly to-do reflection and habit tracker</li>
                                    <li>2026 & 2027 calendar</li>
                                    <li>Lots of pages for notes</li>
                                </ul>
                            </details> */}

                            {/* SHIPPING */}
                            <details className="group py-4">
                                <summary className="flex justify-between items-center cursor-pointer list-none font-medium">
                                    Shipping & Returns
                                    <span className="transition-transform duration-300 group-open:rotate-45 text-lg">
                                        +
                                    </span>
                                </summary>

                                <ul className="mt-4 ml-4 list-disc space-y-2 text-black/70 leading-relaxed">
                                    <li>
                                        We produce your pieces at Odd Giraffe only upon receiving your order
                                        (typically within 4 working days).
                                    </li>
                                    <li>
                                        Once printed and dispatched, they make their way to you via our
                                        shipping partners and the tracking details are shared with you via email.
                                    </li>
                                    <li>
                                        Due to the personalised nature of our products, we don’t typically
                                        accept returns.
                                    </li>
                                    <li>
                                        If you’re not happy with your order please let us know within 3 days of
                                        receipt of the parcel.
                                    </li>
                                    <li>
                                        To allow us to assist you, please email us
                                        support@oddgiraffe.in with clear photographs if applicable.
                                    </li>
                                    <li>
                                        Please refer to our Returns & Returns Policy on our Terms & Conditions
                                        for more details.
                                    </li>
                                </ul>
                            </details>

                        </div>
</div>

                </div>
            </section>


            <section className="max-w-[1250px] mx-auto px-18 py-20 overflow-hidden -mt-28">
                <h2
                    className="text-center text-[42px] mb-14"
                    style={{
                        fontFamily:
                            'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                        fontStyle: "italic",
                    }}
                >
                    Photo gifts for your favourites
                </h2>

                {/* SLIDER WRAPPER */}
                <div
                    className="relative"
                    onMouseEnter={() => clearInterval(window.__moreToLoveTimer)}
                    onMouseLeave={() => startAutoSlide()}
                    ref={sliderRef}
                    onTouchStart={onTouchStart}
                >
                    {/* SLIDER TRACK */}
                    <div
                        className="flex transition-transform duration-700 ease-in-out"
                        style={{
                            transform: `translateX(-${index * 100}%)`,
                        }}
                    >
                        {Array.from({ length: maxIndex + 1 }).map((_, slideIndex) => (
                            <div
                                key={slideIndex}
                                className="min-w-full grid grid-cols-5 gap-14"
                            >
                                {moreToLove
                                    .slice(
                                        slideIndex * ITEMS_PER_SLIDE,
                                        slideIndex * ITEMS_PER_SLIDE + ITEMS_PER_SLIDE
                                    )
                                    .map((item) => (
                                        <div
                                            key={item.id}
                                            className="text-center group cursor-pointer"
                                        >
                                            {/* IMAGE */}
                                            <div className="relative mb-6 overflow-hidden">
                                                {item.badge && (
                                                    <span className="absolute top-2 left-2 z-10 text-[11px] bg-[#6b6fa3] text-white px-2 py-[2px]">
                                                        {item.badge}
                                                    </span>
                                                )}

                                                <img
                                                    src={item.img}
                                                    alt={item.title}
                                                    className="
                      mx-auto h-[220px] object-contain
                      transition-transform duration-300
                      group-hover:scale-105
                    "
                                                />
                                            </div>

                                            {/* TITLE */}
                                            <h3 className="text-[15px] font-medium mb-1">
                                                {item.title}
                                            </h3>

                                            <p className="text-[12px] text-black/60 mb-2">
                                                {item.category}
                                            </p>

                                            {/* PRICE */}
                                            <div className="flex justify-center gap-2 text-[14px] mb-2">
                                                <span className="font-semibold">
                                                    Rs. {item.price}
                                                </span>
                                                {item.oldPrice && (
                                                    <span className="line-through bg-yellow-300 px-1">
                                                        Rs. {item.oldPrice}
                                                    </span>
                                                )}
                                            </div>

                                            {item.sale && (
                                                <p className="text-[12px] text-red-500 font-semibold mb-3">
                                                    Write Your Own Text
                                                </p>
                                            )}

                                            {!HIDE_ADD_TO_BAG.includes(item.id) && (
                                                <button
                                                    className="
      border border-black px-6 py-2 text-[12px] font-medium
      transition-all duration-300
      hover:bg-black hover:text-white
    "
                                                >
                                                    Add to Bag
                                                </button>
                                            )}

                                        </div>
                                    ))}
                            </div>
                        ))}
                    </div>

                    {/* ARROWS */}
                    <button
                        onClick={prevMoreToLove}
                        className="absolute left-0 top-1/2 -translate-y-1/2 bg-white p-2"
                    >
                        <ChevronLeft size={26} />
                    </button>

                    <button
                        onClick={nextMoreToLove}
                        className="absolute right-0 top-1/2 -translate-y-1/2 bg-white p-2"
                    >
                        <ChevronRight size={26} />
                    </button>
                </div>

                {/* DOTS */}
                <div className="flex justify-center gap-2 mt-10">
                    {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                        <span
                            key={i}
                            className={`w-2 h-2 rounded-full ${i === index ? "bg-black" : "bg-black/30"
                                }`}
                        />
                    ))}
                </div>
            </section>

           <section className="bg-[#eef4f4] py-24 -mt-8">
  {/* Heading */}
  <p className="text-center text-[11px] tracking-widest mb-2">
    Preserve precious memories with
  </p>

  <h2
    className="text-center text-[38px] mb-12"
    style={{
      fontFamily:
        'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
      fontStyle: "italic",
    }}
  >
    Mini Photobook
  </h2>

  {/* TOP NAV */}
  <div className="flex justify-center mb-12">
    <div className="relative w-full max-w-[1050px] px-6">

      {/* Dots */}
      <div className="absolute -top-1 left-0 right-0 flex justify-between px-6">
        {activePlannerViews.map((_, i) => (
          <span
            key={i}
            className={`w-2 h-2 rounded-full transition ${
              i === active ? "bg-black" : "bg-black/30"
            }`}
          />
        ))}
      </div>

      {/* Line */}
      <div className="h-[1px] bg-black/40" />

      {/* Labels */}
      <div className="flex justify-between mt-4 text-[12px]">
        {activePlannerViews.map((item, i) => (
          <button
            key={item.id}
            onClick={() => setActive(i)}
            className={`font-medium transition ${
              i === active ? "text-black" : "text-black/50"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  </div>

  {/* IMAGE */}
  <div className="flex justify-center">
    <div
      className="
        w-[880px]
        h-[500px]
        bg-[#687660]
        flex items-center justify-center
        transition-all duration-500
      "
    >
      <img
        key={activePlannerViews[active].img}
        src={activePlannerViews[active].img}
        alt=""
        className="
          w-[950px]
          h-full
          px-10 py-8
          transition-opacity duration-500
        "
      />
    </div>
  </div>
</section>


<section className="bg-[#EEE7FA] py-8 relative overflow-hidden">
                <div className="max-w-[1200px] mx-auto px-28 max-w-4xl relative text-center">
                    <h2 className="text-4xl md:text-5xl font-serif mb-3">
                        Here’s what our other <em>customers</em> have to say
                    </h2>

                    <a href="#" className="underline text-sm font-medium">
                        Read all of our reviews
                    </a>

                    <div className="mt-20 transition-all duration-500 ease-in-out">
                        <p className="text-2xl md:text-3xl font-serif italic leading-relaxed">
                            {testimonials[testimonialIndex].text}
                        </p>

                        <p className="mt-8 font-semibold tracking-wide">
                            -{testimonials[testimonialIndex].author}
                        </p>
                    </div>

                    {/* <button
                        onClick={prevTestimonial}
                        className="absolute left-8 top-1/2 -translate-y-1/2 text-3xl"
                    >
                        ‹
                    </button>

                    <button
                        onClick={nextTestimonial}
                        className="absolute right-8 top-1/2 -translate-y-1/2 text-3xl"
                    >
                        ›
                    </button> */}

                    <div className="flex justify-center gap-3 mt-16">
                        {testimonials.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setTestimonialIndex(i)}
                                className={`w-3 h-3 rounded-full border ${i === testimonialIndex ? "bg-black" : ""
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </section>

            <section className="max-w-[1400px] mx-auto px-20 mt-12 mb-20">

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Card 1 */}
                    <div>
                        <div className="overflow-hidden  mb-6">
                            <a href="#">
                                <img
                                    src="/Images/extra/5.webp"
                                    alt="collab"
                                    className="w-full h-[350px] object-cover"
                                />
                            </a>
                        </div>

                        <h3
                            className="text-[26px] mb-1 -mt-3 text-center"
                            style={{
                                fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                                fontStyle: 'italic',
                                fontWeight: 300,
                                letterSpacing: "0.015em",
                                lineHeight: "1.15",
                            }}
                        >
                            Thoughtful, personal, lasting
                        </h3>

                        <p
                            className="text-[13px] mt-4 text-center text-black/80"
                            style={{
                                //color: "#000000",
                                fontWeight: 500,
                                letterSpacing: "0.01em",
                                lineHeight: "1.5",
                            }}
                        >
                            Each journal is made with premium 100gsm paper with<br/>
highest quality 3mm thick hardback cover along with<br/>
170gsm silk-paper finish
                        </p>

                    </div>

                    {/* Card 2 */}
                    <div>
                        <div className="overflow-hidden  mb-6">
                            <a href="#">
                                <img
                                    src="/Images/extra/4.webp"
                                    alt="collab"
                                    className="w-full h-[350px] object-cover cursor-pointer"

                                />
                            </a>
                        </div>

                        <h3
                            className="text-[26px] mb-1 -mt-3 text-center"
                            style={{
                                fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                                fontStyle: 'italic',
                                fontWeight: 300,
                                letterSpacing: "0.015em",
                                lineHeight: "1.15",
                            }}
                        >
                           Sustainable products & delivery
                        </h3>
                        <p
                            className="text-[13px] mt-4 text-center text-black/80"
                            style={{
                                //color: "#000000",
                                fontWeight: 500,
                                letterSpacing: "0.01em",
                                lineHeight: "1.5",
                            }}
                        >
                            All our products & packaging materials are made specially
                            for you upon order to avoid wastage with wood-free or
                            FSC Certified paper
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div>
                        <div className="overflow-hidden  mb-6">
                            <a href="#">
                                <img
                                    src="/Images/extra/3.webp"
                                    alt="Collab"
                                    className="w-full h-[350px] object-cover"
                                />
                            </a>
                        </div>

                        <h3
                            className="text-[26px] mb-1 -mt-3 text-center"
                            style={{
                                fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                                fontStyle: 'italic',
                                fontWeight: 300,
                                letterSpacing: "0.015em",
                                lineHeight: "1.15",
                            }}
                        >
                            Perfect size
                        </h3>
                        <p
                            className="text-[13px] mt-1 text-center text-black/80"
                            style={{
                                //color: "#000000",
                                fontWeight: 500,
                                letterSpacing: "0.01em",
                                lineHeight: "1.2",
                            }}
                        >
                            Our planners are sized perfectly to be comfortable for
                            carrying around while having enough space for all your
                            plans and thoughts.
                        </p>
                    </div>
                </div>
            </section>


<hr className="border-t border-black/20" />
            <section className="max-w-[1400px] mx-auto px-20 py-24 -mt-20">
                <div className="grid grid-cols-[520px_1fr] gap-24 items-start">

                    {/* LEFT — SINGLE STATIC IMAGE */}
                    <div className="bg-[#F6E84E] h-[720px] flex items-center justify-center">
                        <img
                            src={images[1]}
                            alt=""
                            className="w-[500px] h-[560px] object-cover"
                        />
                    </div>

                    {/* RIGHT — CONTENT (UNCHANGED) */}
                    <div className="pt-12">
                        <h2
                            className="text-[42px] leading-tight mb-8"
                            style={{
                                fontFamily:
                                    'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                                fontStyle: "italic",
                            }}
                        >
                            Made for you by Designers & Artisans.
                        </h2>

                        <p className="text-[15px] text-black/80 leading-relaxed max-w-[520px] mb-10">
                            Designers and artisans are a big part of what we do at Odd Giraffe.
                            Each item is made upon receiving your order. This not only makes
                            them even more unique and special but also helps keep our earth
                            greener. Here’s how:
                        </p>

                        <div className="grid grid-cols-2 gap-x-12 gap-y-6 text-[14px]">
                            <div className="border-b pb-3">Made just for you = Less waste</div>
                            <div className="border-b pb-3">Only FSC or Wood-free paper</div>
                            <div className="border-b pb-3">Designs from artists around the world</div>
                            <div className="border-b pb-3">Sustainably sourced material</div>
                            <div className="border-b pb-3">Made with love by artisans</div>
                            <div className="border-b pb-3">Only personalised items = No dead stock</div>
                            <div className="border-b pb-3">Plastic-free packaging</div>
                            <div className="border-b pb-3">Conscious delivery</div>
                        </div>
                    </div>

                </div>
            </section>

            

            <section className="bg-[#FFAE6D] py-12 relative">
                <h2
                    className="text-center text-[42px] mb-10"
                    style={{
                        fontFamily:
                            'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                        fontStyle: "italic",
                    }}
                >
                    More wonderful things...
                </h2>

                {/* ARROWS */}
                <button
                    onClick={() =>
                        setWonderIndex((prev) => Math.max(prev - 1, 0))
                    }
                    className="absolute left-[12%] top-1/2 -translate-y-1/2 text-3xl z-10"
                >
                    ‹
                </button>

                <button
                    onClick={() =>
                        setWonderIndex((prev) =>
                            Math.min(prev + 1, WONDER_MAX)
                        )
                    }
                    className="absolute right-[12%] top-1/2 -translate-y-1/2 text-3xl z-10"
                >
                    ›
                </button>

                {/* SLIDER WRAPPER */}
                <div className="max-w-[1200px] mx-auto px-12">
                    <div className="overflow-hidden">
                        {/* SLIDER TRACK */}
                        <div
                            className="flex transition-transform duration-700 ease-in-out"
                            style={{
                                transform: `translateX(-${wonderIndex * 100}%)`,
                            }}
                        >
                            {Array.from({ length: WONDER_MAX + 1 }).map(
                                (_, slideIndex) => (
                                    <div
                                        key={slideIndex}
                                        className="min-w-full grid grid-cols-5 gap-8 text-center"
                                    >
                                        {wonderProducts
                                            .slice(
                                                slideIndex * WONDER_ITEMS_PER_SLIDE,
                                                slideIndex * WONDER_ITEMS_PER_SLIDE +
                                                WONDER_ITEMS_PER_SLIDE
                                            )
                                            .map((item, i) => (
                                                <div key={i}>
                                                    <img
                                                        src={item.img}
                                                        alt={item.title}
                                                        className="mx-auto h-[230px] object-contain mb-3"
                                                    />

                                                    <h3 className="font-semibold text-[15px]">
                                                        {item.title}
                                                    </h3>

                                                    <p className="text-[13px] text-black/70 mb-1">
                                                        {item.type}
                                                    </p>

                                                    <div className="flex justify-center gap-2 text-[14px]">
                                                        <span className="font-semibold">Rs. {item.price}</span>

                                                        {item.old && (
                                                            <span className="line-through bg-yellow-300 px-1">
                                                                Rs. {item.old}
                                                            </span>
                                                        )}
                                                    </div>

                                                    {item.sale && (
                                                        <p className="mt-2 text-[12px] font-semibold text-red-500 tracking-wide">
                                                            SALE
                                                        </p>
                                                    )}


                                                    {item.colors && (
                                                        <div className="flex justify-center gap-1 mt-2">
                                                            {item.colors.map((c) => (
                                                                <div
                                                                    key={c.id}
                                                                    className="relative cursor-pointer"
                                                                >
                                                                    <Heart
                                                                        size={18}
                                                                        className="fill-current"
                                                                        style={{ color: c.hex }}
                                                                    />
                                                                    {item.defaultColorId ===
                                                                        c.id && (
                                                                            <Heart
                                                                                size={20}
                                                                                className="absolute top-0 left-0 fill-transparent stroke-black stroke-[1.5px]"
                                                                            />
                                                                        )}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                    </div>
                                )
                            )}
                        </div>
                    </div>

                    {/* DOTS */}
                    <div className="flex justify-center gap-2 mt-6">
                        {Array.from({ length: WONDER_MAX + 1 }).map(
                            (_, i) => (
                                <span
                                    key={i}
                                    onClick={() => setWonderIndex(i)}
                                    className={`w-2 h-2 rounded-full cursor-pointer ${i === wonderIndex
                                            ? "bg-black"
                                            : "bg-black/40"
                                        }`}
                                />
                            )
                        )}
                    </div>
                </div>
            </section>

            {/* <section className="bg-white py-24">
                
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <h2
                        className="text-[42px] leading-tight mb-4"
                        style={{
                            fontFamily:
                                'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                            fontStyle: "italic",
                        }}
                    >
                        Inspiring quotes and inspired customer stories.
                    </h2>

                    <p className="text-[18px] text-black/80">
                        Use <span className="font-medium">#oddgiraffegang</span> for a chance to get featured.
                    </p>
                </div>

                <div className="max-w-[1400px] mx-auto px-20">
                    <div className="grid grid-cols-4 gap-6">
                        <img
                            src="/Images/inspire/1.jpg"
                            alt=""
                            className="w-full h-[300px] object-cover"
                        />

                        <img
                            src="/Images/inspire/2.jpg"
                            alt=""
                            className="w-full h-[300px] object-cover"
                        />

                        <img
                            src="/Images/inspire/3.jpg"
                            alt=""
                            className="w-full h-[300px] object-cover"
                        />

                        <img
                            src="/Images/inspire/4.webp"
                            alt=""
                            className="w-full h-[300px] object-cover"
                        />
                    </div>
                </div>
            </section> */}

            {/* <section className="max-w-[1200px] mx-auto px-10 py-16">
   
                <div className="bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] px-12 py-14">

             
                    <h2
                        className="text-center text-[28px] mb-10"
                        style={{
                            fontFamily:
                                'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                        }}
                    >
                        Customer Reviews
                    </h2>

              
                    <div className="grid grid-cols-[1fr_1.5fr_1fr] gap-10 items-center border-b pb-10 border-black/10">

              
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <div className="flex text-[18px]">
                                    {"★★★★★".split("").map((_, i) => (
                                        <span key={i}>★</span>
                                    ))}
                                </div>
                                <span className="font-medium text-[15px]">
                                    4.75 out of 5
                                </span>
                            </div>

                            <p className="text-[13px] text-black/70">
                                Based on 310 reviews
                            </p>
                        </div>

             
                        <div className="space-y-2">
                            {[
                                { stars: 5, count: 252, width: "85%" },
                                { stars: 4, count: 43, width: "40%" },
                                { stars: 3, count: 12, width: "18%" },
                                { stars: 2, count: 2, width: "6%" },
                                { stars: 1, count: 1, width: "4%" },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <div className="flex text-[13px] w-[70px]">
                                        {"★★★★★".slice(0, item.stars)}
                                        {"☆☆☆☆☆".slice(item.stars)}
                                    </div>

                                    <div className="flex-1 h-[10px] bg-black/10 rounded">
                                        <div
                                            className="h-full bg-black rounded"
                                            style={{ width: item.width }}
                                        />
                                    </div>

                                    <span className="text-[12px] w-[30px] text-right">
                                        {item.count}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-end">
                            <button className="bg-black text-white px-6 py-3 text-[13px] font-medium">
                                Write a review
                            </button>
                        </div>
                    </div>

                    <div className="py-8 border-b border-black/10">
                        <p className="text-[14px] font-medium mb-4 text-center">
                            Customer photos & videos
                        </p>

                        <div className="flex justify-center items-center gap-3">
                            {[
                                "/Images/reviews/1.avif",
                                "/Images/reviews/2.avif",
                                "/Images/reviews/3.avif",
                                "/Images/reviews/4.avif",
                                "/Images/reviews/5.avif",
                                "/Images/reviews/6.avif",
                                "/Images/reviews/7.avif",
                            ].map((img, i) => (
                                <img
                                    key={i}
                                    src={img}
                                    alt=""
                                    className="w-[52px] h-[52px] object-cover border rounded"
                                />
                            ))}

                            <a
                                href="#"
                                className="ml-4 text-[13px] underline font-medium"
                            >
                                See more
                            </a>
                        </div>
                    </div>

                   
                    <div className="pt-8 flex justify-center">
                        <div className="relative w-[420px]">
                            <input
                                type="text"
                                placeholder="Search"
                                className="w-full border px-4 py-3 text-[14px] pr-10"
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-black/40">
                                <Search size={16} strokeWidth={2} />
                            </span>
                        </div>
                    </div>

                </div>
            </section> */}

            <ReviewSection productId="garden-of-thoughts" />

{showPhotoPopup && (
  <div className="fixed inset-0 z-[999] bg-black/50 flex items-center justify-center">

    <div className="w-[520px] bg-white p-6 animate-fadeIn">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <p className="text-[14px] font-semibold tracking-widest">
          CUSTOMISE YOUR PHOTO BOOK
        </p>
        <button
          onClick={() => {
            setShowPhotoPopup(false);
            setUploadedImages([]);
          }}
          className="text-[12px] underline"
        >
          Close
        </button>
      </div>

      {/* FILE INPUT */}
      <label className="block text-[13px] font-medium mb-2">
        Upload minimum 5 photos
      </label>

      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleImageUpload}
        className="w-full border border-black px-3 py-2 text-[13px]"
      />

      {/* MESSAGE */}
      {uploadedImages.length > 0 && uploadedImages.length < MIN_IMAGES && (
        <p className="mt-2 text-[12px] text-red-600">
          {uploadedImages.length} images added.  
          Please upload at least {MIN_IMAGES} images.
        </p>
      )}

      {uploadedImages.length >= MIN_IMAGES && (
        <p className="mt-2 text-[12px] text-red-600 leading-relaxed">
          Your book will be updated accordingly and you will receive a
          customised photo book.
        </p>
      )}

      {/* CTA */}
     <button
  disabled={uploadedImages.length < MIN_IMAGES}
  onClick={() => {
    if (uploadedImages.length < MIN_IMAGES) return;

    addToCart({
      id: "mini-photobook",
      type: "photo",
      title: "Mini Photobook",
      price: 1499,
      images: uploadedImages,
    });

    setShowPhotoPopup(false);
    setUploadedImages([]);
  }}
  className={`w-full mt-6 py-4 text-[13px] tracking-widest font-bold transition
    ${
      uploadedImages.length >= MIN_IMAGES
        ? "bg-black text-white"
        : "bg-black/30 text-white cursor-not-allowed"
    }`}
>
  ADD TO CART
</button>

    </div>
  </div>
)}
            <Footer />
        </div >
    );
}

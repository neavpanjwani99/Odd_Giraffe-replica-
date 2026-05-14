import { useState, useEffect, useRef } from "react";
import NavigationBar from "../../components/navigationbar.jsx";
import Footer from "../../components/Footer.jsx";
import OfferPopup from "../../components/popup.jsx";
import { Home, Search, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "../../data/testimonials";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import ReviewSection from "../../components/ReviewSection";
import { useCart } from "../../context/CartContext";
export default function HomePage() {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);
const { addToCart } = useCart();
const [firstName, setFirstName] = useState("");
const [lastName, setLastName] = useState("");
const [nameError, setNameError] = useState("");
    const [showReviewModal, setShowReviewModal] = useState(false);
    const [showPersonalise, setShowPersonalise] = useState(false);
    const AUTO_SCROLL_TIME = 4000;
    const [binding, setBinding] = useState("classic");
    const [active, setActive] = useState(0);
    const PLANNER_VIEWS = {
        classic: [
            { id: 1, label: "Daily & Weekly Planning", img: "/Images/inside/classic/1.webp" },
            { id: 2, label: "Month View", img: "/Images/inside/classic/2.webp" },
            { id: 3, label: "Monthly Goals", img: "/Images/inside/classic/3.webp" },
            { id: 4, label: "Monthly Wellness Goals", img: "/Images/inside/classic/4.webp" },
            { id: 5, label: "Habit Tracker & Monthly Reflections", img: "/Images/inside/classic/5.webp" },
        ],
        spiral: [
            { id: 1, label: "Daily & Weekly Planning", img: "/Images/inside/spiral/1.webp" },
            { id: 2, label: "Month View", img: "/Images/inside/spiral/2.webp" },
            { id: 3, label: "Monthly Goals", img: "/Images/inside/spiral/3.webp" },
            { id: 4, label: "Monthly Wellness Goals", img: "/Images/inside/spiral/4.webp" },
            { id: 5, label: "Habit Tracker & Monthly Reflections", img: "/Images/inside/spiral/5.webp" },
        ],
    }; const activePlannerViews = PLANNER_VIEWS[binding];

    const IMAGES_CLASSIC = [
        "/Images/plan/11.webp",
        "/Images/product/2.webp",
        "/Images/product/3.webp",
        "/Images/product/4.webp",
        "/Images/product/5.webp",
        "/Images/product/6.webp",
        "/Images/product/7.webp",
        "/Images/product/8.webp",
        "/Images/product/9.webp",
        "/Images/product/10.webp",
        "/Images/product/11.webp",
        "/Images/product/12.webp",
        "/Images/product/13.webp",
        "/Images/product/14.webp",
        "/Images/product/15.webp",
        "/Images/product/16.webp",
        "/Images/product/17.webp",
        "/Images/product/18.webp",
        "/Images/product/19.webp",
        "/Images/product/20.webp",
        "/Images/product/21.webp",
    ];

    const IMAGES_SPIRAL = [
        "/Images/plan/12.webp",
        "/Images/product/23.webp",
        "/Images/product/24.webp",
        "/Images/product/25.webp",
        "/Images/product/26.webp",
        "/Images/product/27.webp",
        "/Images/product/28.webp",
        "/Images/product/29.webp",
        "/Images/product/30.webp",
        "/Images/product/31.webp",
        "/Images/product/32.webp",
        "/Images/product/33.webp",
        "/Images/product/34.webp",
        "/Images/product/35.webp",
        "/Images/product/36.webp",
        "/Images/product/37.webp",
        "/Images/product/38.webp",
    ];

    const images = [
        "/Images/artists/1.jpg",
        "/Images/artists/2.jpg",
        "/Images/artists/3.webp",
    ];

    const moreToLove = [{ id: 1, title: "DIY Bag Charm Kit | Created with Ananya Panday", category: "So + x Odd Giraffe", price: 1499, oldPrice: 1899, img: "/Images/more/1.webp", sale: true, }, { id: 2, title: "Plan It All | Sticker Set of 7", category: "Accessories", price: 399, oldPrice: 599, img: "/Images/more/2.webp", sale: true, }, { id: 3, title: "Daisy Pen Clip", category: "Accessories", price: 399, oldPrice: 499, img: "/Images/more/3.webp", sale: true, badge: "SOLD OUT", }, { id: 4, title: "Good Times | Sticker Set of 2", category: "Accessories", price: 249, oldPrice: 349, img: "/Images/more/4.webp", sale: true, }, { id: 5, title: "Charm Washi Tapes", category: "Accessories", price: 399, oldPrice: 499, img: "/Images/more/5.webp", sale: true, badge: "SOLD OUT", }, { id: 6, title: "Timeless Rollerball Pen", category: "Accessories", price: 499, oldPrice: 599, img: "/Images/more/6.webp", colors: ["#1f3d2b", "#2c295a", "#9bb27c"], sale: true, badge: "SOLD OUT", }, { id: 7, title: "Dream Bookmark", category: "Accessories", price: 299, oldPrice: 399, img: "/Images/more/7.webp", sale: true, badge: "SOLD OUT", }, { id: 8, title: "Timeless Rollerball Pen", category: "Accessories", price: 499, oldPrice: 599, img: "/Images/more/8.webp", colors: ["#2c295a", "#1f3d2b", "#9bb27c"], sale: true, badge: "SOLD OUT", }, { id: 9, title: "Shine Bright | Pocket Sticky Notes", category: "Accessories", price: 199, oldPrice: 299, img: "/Images/more/9.webp", sale: true, badge: "SOLD OUT", }, {
        id: 10, title: "Set of 2 Timeless Rollerball Pens", category: "Accessories", price: 799, oldPrice: 999, img: "/Images/more/10.webp", badge: "SOLD OUT",
    },];

    const HIDE_ADD_TO_BAG = [3, 5, 6, 7, 8, 9, 10];
    const ITEMS_PER_SLIDE = 5;
    const [index, setIndex] = useState(0);

    const maxIndex = Math.ceil(moreToLove.length / ITEMS_PER_SLIDE) - 1;
    const nextMoreToLove = () => {
        if (index < maxIndex) setIndex(index + 1);
    };

    const prevMoreToLove = () => {
        if (index > 0) setIndex(index - 1);
    };

    const activeImages =
        binding === "classic" ? IMAGES_CLASSIC : IMAGES_SPIRAL;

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
            img: "/Images/products/1.webp",
            title: "Plan It All | Sticker Set of 7",
            type: "Accessories",
            price: "399",
            old: "599",
            sale: true,
            slug: "/plan-it-all",
        },
        {
            img: "/Images/products/2.webp",
            title: "Garden of Thoughts",
            type: "2026 Spiral Planner",
            price: "1,699",
            old: "1,899",
            slug: "/garden-of-thoughts",
        },
        {
            img: "/Images/products/3.webp",
            title: "Serenity",
            type: "Wellness Journal",
            price: "1,599",
            old: "1,799",
        },
        {
            img: "/Images/products/4.webp",
            title: "Jardin",
            type: "2026 Planner",
            price: "1,599",
            old: "1,799",
        },
        {
            img: "/Images/products/5.webp",
            title: "Good Times | Sticker Set of 2",
            type: "Accessories",
            price: "249",
            old: "349",
            sale: true,
        },
        {
            img: "/Images/products/6.webp",
            title: "Vintage Garden",
            type: "2026 Planner",
            price: "1,599",
            old: "1,799",


        },
        {
            img: "/Images/products/7.webp",
            title: "Maze",
            type: "2026 Planner",
            price: "1,599",
            old: "1,799",
            defaultColorId: "blue",
            colors: [
                { id: "blue", hex: "#ede1c6" },
                { id: "peach", hex: "#39428f" },
            ],
            slug: "/maze-magic-2026",
        },
        {
            img: "/Images/products/8.webp",
            title: "Jardin",
            type: "2026 Spiral Planner",
            price: "1,699",
            old: "1,899",
        },
        {
            img: "/Images/products/9.webp",
            title: "Maze magic",
            type: "Notebook",
            price: "799",
            old: "999",
            slug: "/maze-magic-2026",
        },
        {
            img: "/Images/products/10.webp",
            title: "The Ideas",
            type: "2026 Planner",
            price: "1,599",
            old: "1,799",
        },
    ];

    const [wonderIndex, setWonderIndex] = useState(0);
    const WONDER_ITEMS_PER_SLIDE = 5;
    const WONDER_MAX =
        Math.ceil(wonderProducts.length / WONDER_ITEMS_PER_SLIDE) - 1;
    useEffect(() => {
        setActive(0);
    }, [binding]);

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
                                {/* Look inside */}
                                <div className="absolute top-20 left-3">
                                    <button className="flex items-center gap-2 border border-black text-[12px] px-3 py-1 bg-white">
                                        <span className="inline-block w-3 h-[1px] bg-black" />
                                        Look Inside
                                    </button>
                                </div>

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
                        <p className="flex items-center gap-2 text-[12px] text-black/80 mb-2">
                            <Home size={14} className="stroke-[3]" />
                            <span>/</span>
                            <span>Personalised 2026 Planners</span>
                        </p>

                        {/* Title */}
                        <h1
                            className="text-[38px] leading-tight mb-2"
                            style={{
                                fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                                fontStyle: "italic",
                                fontWeight: 200,
                            }}
                        >
                            Feathered
                        </h1>

                        <p className="text-[13px] text-black/60 mb-4">
                            {binding === "classic" ? "2026 Planner" : "2026 Spiral Planner"}
                        </p>

                        {/* Price */}
                        <div className="flex items-center gap-3 mb-3">
                            <span className="text-[22px] font-bold">
                                Rs. {binding === "classic" ? "1,599" : "1,699"}
                            </span>

                            <span className="text-[14px] font-bold line-through bg-yellow-300 px-2 py-[2px]">
                                Rs. {binding === "classic" ? "1,799" : "1,899"}
                            </span>
                        </div>

                        {/* Rating */}
                        <div className="flex items-center gap-3 mb-4">
                            <div className="flex gap-[3px]">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <span key={i} className="text-[18px]">★</span>
                                ))}
                            </div>
                            <span className="text-[14px] text-black/70">
                                305 reviews
                            </span>
                        </div>

                        {/* Offer */}
                        <div
                            className="inline-block px-2 py-1 text-[12px] font-medium mb-6"
                            style={{ backgroundColor: "#FCE653" }}
                        >
                            Launch offer: 20% off. Limited time only
                        </div>

                        {/* Binding Options */}
                        <div className="space-y-2 mb-8 text-[14px]">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="binding"
                                    checked={binding === "classic"}
                                    onChange={() => setBinding("classic")}
                                />
                                Classic hardcover
                            </label>

                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="binding"
                                    checked={binding === "spiral"}
                                    onChange={() => setBinding("spiral")}
                                />
                                Spiral bound hardcover
                            </label>
                        </div>
{/* Binding Thumbnails */}
<div className="flex gap-3 mt-3">
  
  {/* CLASSIC */}
  <button
    onClick={() => setBinding("classic")}
    className={`border p-1 transition
      ${binding === "classic" ? "border-black" : "border-transparent"}
    `}
  >
    <img
      src= "/Images/plan/11.webp"
      alt="Classic binding"
      className="w-16 h-20 object-cover"
    />
  </button>

  {/* SPIRAL */}
  <button
    onClick={() => setBinding("spiral")}
    className={`border p-1 transition
      ${binding === "spiral" ? "border-black" : "border-transparent"}
    `}
  >
    <img
      src= "/Images/plan/12.webp"
      alt="Spiral binding"
      className="w-16 h-20 object-cover"
    />
  </button>

</div>

                        {/* CTA / PERSONALISE INLINE */}
                        <div className="w-[460px] mb-6">

                            {/* BUTTON */}
                            {!showPersonalise && (
                                <button
                                    onClick={() => setShowPersonalise(true)}
                                    className="w-full bg-black text-white py-4 text-[13px] tracking-widest font-bold"
                                >
                                    PERSONALISE IT
                                </button>
                            )}

                            {/* EXPANDING PERSONALISE SECTION */}
                            {showPersonalise && (
                                <div className="animate-expand space-y-4">

                                    <input
  type="text"
  placeholder="First name"
  value={firstName}
  onChange={(e) => {
    setFirstName(e.target.value);
    setNameError("");
  }}
  className="w-full border border-black px-4 py-3 text-[13px] outline-none"
/>

<input
  type="text"
  placeholder="Last name"
  value={lastName}
  onChange={(e) => {
    setLastName(e.target.value);
    setNameError("");
  }}
  className="w-full border border-black px-4 py-3 text-[13px] outline-none"
/>


                                    <button
  onClick={() => {
    if (!firstName.trim() || !lastName.trim()) {
      setNameError("Please enter both first and last name");
      return;
    }

    addToCart({
      title: "Garden of Thoughts",
      price: binding === "classic" ? 1599 : 1699,
      binding,
      image: activeImage,
      firstName,
      lastName,
    });

    setShowPersonalise(false);
    setFirstName("");
    setLastName("");
  }}
  className="w-full bg-black text-white py-4 text-[13px] tracking-widest font-bold disabled:opacity-50"
>
  ADD TO BAG
</button>
{nameError && (
  <p className="text-red-500 text-[12px]">
    {nameError}
  </p>
)}

                                    <button
                                        onClick={() => setShowPersonalise(false)}
                                        className="text-[12px] underline text-left"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            )}

                        </div>

                        {/* Delivery */}
                        <div className="text-[13px] mb-6">
                            <p className="font-medium mb-1">Delivery</p>
                            <p className="" style={{ fontFamily: "Sacramento", fontSize: "16px", color: "#E72530" }}>
                                Ships between <span className="font-medium">Feb 20</span> and{" "}
                                <span className="font-medium">Feb 27</span>
                            </p>
                            <p className="text-black/80 mt-1 leading-relaxed">
                                Our products are made to order and typically ship within 4 <br></br>working days (excluding saturday-sunday). Due to the seasonal <br />rush, orders may take up to 8-9 extra working days to dispatch.<br /> Delivery usually takes 2 to 3 working days after your order has <br />been shipped.
                            </p>
                        </div>

                        {/* Product Highlights */}
                        <div className="mb-6">
                            <p className="font-medium mb-2 text-[13px]">
                                Product Highlights
                            </p>
                            <ul className="list-disc ml-4 space-y-1 text-[13px] text-black/80">
                                <li>Personalised planner with your name on the cover</li>
                                <li>12 months of daily planner from January 2026</li>
                                <li>248 pages of yearly, monthly and weekly planning</li>
                                <li>Monthly goals, reflections, wellness goals and habit trackers</li>
                                <li>Colour coded month tabs</li>
                                <li>3 sheets of fun and functional stickers</li>
                                <li>Tons of pages for notes</li>
                                <li>A5 size perfect to carry around</li>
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
                                        2026 Planner
                                    </h3>

                                    <p>
                                        Organise and plan your goals, dreams and to-dos for 2025 with our
                                        best-selling annual planners. You’ll find all the things that you need
                                        and love – year, month and weekly planning pages, fun and functional
                                        stickers, pages to track your habits, goals and reflections for each
                                        month and even some extra notes.
                                    </p>

                                    <p>
                                        With natural shade, 100gsm smooth paper, a ribbon bookmark and a cover
                                        to personalise – make this your best year with your new favourite
                                        planner by your side.
                                    </p>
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
                                    <li>5.8 x 8.4 inch perfect size to carry around</li>
                                    <li>248 sides/pages of lovely paper</li>
                                    <li>Inner pages: 100gsm</li>
                                    <li>Hardback cover: 3mm thick with a 170gsm art paper finish</li>
                                </ul>
                            </details>

                            {/* WHATS INSIDE */}
                            <details className="group border-b py-4">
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
                            </details>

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
                    More to love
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
                                                    SALE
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
                    inside THROUGH THE
                </p>

                <h2
                    className="text-center text-[38px] mb-12"
                    style={{
                        fontFamily:
                            'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                        fontStyle: "italic",
                    }}
                >
                    2026 Planners
                </h2>

                {/* TOP NAV */}
                <div className="flex justify-center mb-12">
                    <div className="relative w-full max-w-[1050px] px-6">

                        {/* Dots */}
                        <div className="absolute -top-1 left-0 right-0 flex justify-between px-6">
                            {activePlannerViews.map((_, i) => (
                                <span
                                    key={i}
                                    className={`w-2 h-2 rounded-full transition ${i === active ? "bg-black" : "bg-black/30"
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
                                    className={`font-medium transition ${i === active ? "text-black" : "text-black/50"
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
        h-[560px]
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

            <section className="max-w-[1400px] mx-auto px-20 mt-12">

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Card 1 */}
                    <div>
                        <div className="overflow-hidden  mb-6">
                            <a href="#">
                                <img
                                    src="/Images/extra/1.jpg"
                                    alt="collab"
                                    className="w-full h-[420px] object-cover"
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
                            Quality that you can feel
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
                            Each journal is made with premium 100gsm paper with
                            highest quality 3mm thick hardback cover along with
                            170gsm silk-paper finish.
                        </p>

                    </div>

                    {/* Card 2 */}
                    <div>
                        <div className="overflow-hidden  mb-6">
                            <a href="#">
                                <img
                                    src="/Images/extra/2.webp"
                                    alt="collab"
                                    className="w-full h-[420px] object-cover cursor-pointer"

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
                                    className="w-full h-[420px] object-cover"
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

            <section className="bg-[#EEE7FA] py-16 relative overflow-hidden mt-12">
                <div className="max-w-[1400px] mx-auto px-24 max-w-4xl relative text-center">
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

                    <button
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
                    </button>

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

            <section className="max-w-[1400px] mx-auto px-20 py-24">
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

            <hr className="border-t border-black/20 " />
            <section className="bg-white py-24">
                {/* HEADING */}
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

                {/* IMAGE GRID */}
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
                                                   <Link to={item.slug}>
  <img
    src={item.img}
    alt={item.title}
    className="mx-auto h-[230px] object-contain mb-3 cursor-pointer hover:scale-105 transition"
  />
</Link>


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
                            <button
                                onClick={() => setShowReviewModal(true)}
                                className="bg-black text-white px-6 py-3 text-[13px] font-medium"
                            >
                                Write a review
                            </button>
                        </div>

                    </div>
                    {showReviewModal && (
                        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50">

                            <div className="w-[500px] bg-white p-6 animate-fadeIn">

                                <div className="flex justify-between items-center mb-4">
                                    <p className="text-[14px] font-medium tracking-widest">
                                        WRITE A REVIEW
                                    </p>
                                    <button
                                        onClick={() => setShowReviewModal(false)}
                                        className="text-[12px] underline"
                                    >
                                        Close
                                    </button>
                                </div>
                                <div className="flex gap-1 mb-4">
                                    {Array.from({ length: 5 }).map((_, i) => {
                                        const starValue = i + 1;

                                        return (
                                            <span
                                                key={i}
                                                onClick={() => setRating(starValue)}
                                                onMouseEnter={() => setHover(starValue)}
                                                onMouseLeave={() => setHover(0)}
                                                className={`
          text-[26px] cursor-pointer transition-all duration-200
          ${starValue <= (hover || rating)
                                                        ? "text-yellow-400 scale-110"
                                                        : "text-black/30"}
        `}
                                            >
                                                ★
                                            </span>
                                        );
                                    })}
                                </div>
                                <input
                                    type="text"
                                    placeholder="Your name"
                                    className="w-full border border-black px-4 py-3 mb-3 text-[13px] outline-none"
                                />

                                <textarea
                                    placeholder="Write your review here..."
                                    rows={4}
                                    className="w-full border border-black px-4 py-3 mb-4 text-[13px] outline-none resize-none"
                                />

                                <button className="w-full bg-black text-white py-4 text-[13px] tracking-widest font-bold">
                                    SUBMIT REVIEW
                                </button>

                            </div>
                        </div>
                    )}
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

            <Footer />
        </div >
    );
}

import { useState, useEffect } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { ChevronRight, ChevronLeft, Star, Heart, ChevronDown } from "lucide-react";
import NavigationBar from "../../../components/navigationbar.jsx";
import Footer from "../../../components/Footer.jsx";
import OfferPopup from "../../../components/popup.jsx";
import nationalPrintImg from "../../../assets/national-print-award.webp";
import bazaarImg from "../../../assets/bazaar.webp";
import vogueImg from "../../../assets/vogue.webp";
import planner2026Img from "../../../assets/2026Planners.webp";
import junkJournalImg from "../../../assets/ananya.jpg";
import notebooksImg from "../../../assets/Notebooks.webp";
import photobooksImg from "../../../assets/photobooks.webp";
import undatedPlannerImg from "../../../assets/undateddailyplanners.webp";
import wellnessJournalImg from "../../../assets/WellnessJournals.webp";


export default function HomePage() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [sortBy, setSortBy] = useState("Featured");
    const [isSortOpen, setIsSortOpen] = useState(false);

    const products = [
        {
            id: 1,
            title: "Little Joys",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 2,
            title: "Sparks",
            category: "Couples & Wedding",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 3,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 4,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 5,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 6,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 7,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 8,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 9,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 10,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 11,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 12,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 13,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 14,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 15,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 16,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 17,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 18,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 19,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 20,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 21,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 22,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 23,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 24,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 25,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 26,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 27,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 28,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 29,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 30,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 31,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 32,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 33,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 34,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 35,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 36,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 37,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 38,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 39,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 40,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 41,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 42,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 43,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 44,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 45,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 46,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 47,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 48,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 49,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 50,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 51,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
        {
            id: 52,
            title: "Picture Postcards",
            category: "Travel & Holidays",
            price: 1499,
            img: wellnessJournalImg,
            defaultColorId: "cream",
            colors: [{ id: "cream", hex: "#fffaf2" }],
        },
    ];
    
    // const products = [
    //     {
    //          id: 1,
    //          title: "Picture Postcards",
    //          category: "Travel & Holidays",
    //          price: 1499,
    //          img: wellnessJournalImg,
    //          defaultColorId: "cream",
    //          colors: [{ id: "cream", hex: "#edf5a4" }],
    //      },
    // ];
    const [activeFilters, setActiveFilters] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);

    const PRODUCTS_PER_PAGE = 50;

    const filteredProducts =
        activeFilters.length === 0
            ? products
            : products.filter((p) => activeFilters.includes(p.category));



    const activeCount = activeFilters.length;
    const toggleFilter = (filter) => {
        setCurrentPage(1);

        setActiveFilters((prev) =>
            prev.includes(filter)
                ? prev.filter((f) => f !== filter)
                : [...prev, filter]
        );
    };
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        switch (sortBy) {
            case "Alphabetically, A–Z":
                return a.title.localeCompare(b.title);
            case "Alphabetically, Z–A":
                return b.title.localeCompare(a.title);
            case "Price, low to high":
                return a.price - b.price;
            case "Price, high to low":
                return b.price - a.price;
            default:
                return 0; // Featured
        }
    });

    // PAGINATION (ONLY ONCE)
    const totalPages = Math.ceil(
        sortedProducts.length / PRODUCTS_PER_PAGE
    );

    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

    const visibleProducts = sortedProducts.slice(
        startIndex,
        startIndex + PRODUCTS_PER_PAGE
    );




    return (
        <div className="min-h-screen bg-white">

            <NavigationBar />
            <OfferPopup />

            {/* promotional bar */}
            <div className="max-w-[1400px] mx-auto px-20 ">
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
                                {/* <span className="underline font-medium cursor-pointer">
                  Shop now!
                </span> */}
                            </p>
                        </div>
                    </div>
                </section>
            </div>


            <section className="max-w-[1400px] mx-auto px-20 py-12">
                <div className="grid grid-cols-[1.2fr_2fr] gap-24">

                    {/* LEFT */}
                    <div className="flex flex-col justify-center h-full">
                        <h2
                            className="text-[50px] leading-none mb-3"
                            style={{
                                fontFamily: 'var(--fontspringlight, serif)',
                                fontStyle: 'italic',
                                fontWeight: 200,
                            }}
                        >
                            Photobooks
                        </h2>

                        <p className="text-[13px] text-black/80 max-w-md">
                            Create in minutes. Personalised, premium, built to last.
                        </p>
                    </div>


                    {/* RIGHT */}
                    <div className="grid grid-cols-[1.4fr_auto] ">

                        {/* FEATURED + REVIEW */}
                        <div className="flex justify-end">
                            <div className="pl-5 border-l border-black/30 ml-auto max-w-[350px]">
                                <p className="text-[14px] mb-2" style={{ lineHeight: " 1.7" }}>
                                    As featured in:
                                </p>

                                <div className="flex items-center gap-5 mb-2">
                                    <img src={nationalPrintImg} alt="" className="h-14" />
                                    <img src={bazaarImg} alt="" className="h-6" />
                                    <img src={vogueImg} alt="" className="h-6" />
                                </div>

                                <p className="text-[18px] leading-snug mb-2">
                                    “Our travel photobook turned out beautiful – so easy to create, the perfect gift!”
                                </p>

                                <p className="text-[16px] font-semibold mb-2">
                                    — Meera, Verified Customer
                                </p>

                                <a href="#" className="underline text-[15px]">
                                    See customer reviews
                                </a>
                            </div>
                        </div>


                        {/* RATING */}
                        <div className="flex items-center justify-end gap-6">
                            {/* SHORT BORDER */}
                            <div className="h-[120px] border-l border-black/30"></div>

                            {/* RATING CONTENT */}
                            <div className="flex flex-col items-center text-center ">
                                <span
                                    className="text-[64px] leading-none font-medium italic"
                                    style={{
                                        fontFamily:
                                            'var(--fontspringlight, "tt_ramillas_trllight_it"), var(--text-font-family, "Apercu_Medium")',
                                    }}
                                >
                                    4.7/5
                                </span>

                                <div className="flex gap-[2px] text-[28px] leading-none mt-2">
                                    ★★★★★
                                </div>

                                <a href="#" className="underline text-[12px] mt-1">
                                    from over 1000+ reviews
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <section className="max-w-[1400px] mx-auto px-20">
                <div className="grid grid-cols-6 gap-8">

                    {/* 2026 Planners */}
                    <a href="/planners/2026" className="text-center group">
                        <div className="overflow-hidden">
                            <img
                                src={planner2026Img}
                                alt="2026 Planners"
                                className="w-full aspect-[4/4] object-cover "
                            />
                        </div>
                        <p className="mt-4 text-[15px] font-medium">
                            2026 Planners
                        </p>
                    </a>

                    {/* Junk Journaling Kit */}
                    <a href="/junk-journaling-kit" className="text-center group">
                        <div className="overflow-hidden">
                            <img
                                src={junkJournalImg}
                                alt="Junk Journaling Kit"
                                className="w-full aspect-[4/4] object-cover "
                            />
                        </div>
                        <p className="mt-4 text-[15px] font-medium">
                            Junk Journaling Kit
                        </p>
                    </a>

                    {/* Notebooks */}
                    <a href="/notebooks" className="text-center group">
                        <div className="overflow-hidden">
                            <img
                                src={notebooksImg}
                                alt="Notebooks"
                                className="w-full aspect-[4/4] object-cover "
                            />
                        </div>
                        <p className="mt-4 text-[15px] font-medium">
                            Notebooks
                        </p>
                    </a>

                    {/* Photobooks */}
                    <a href="/photobooks" className="text-center group">
                        <div className="overflow-hidden">
                            <img
                                src={photobooksImg}
                                alt="Photobooks"
                                className="w-full aspect-[4/4] object-cover "
                            />
                        </div>
                        <p className="mt-4 text-[15px] font-semibold">
                            Photobooks
                        </p>
                    </a>

                    {/* Undated Daily Planners */}
                    <a href="/undated-planners" className="text-center group">
                        <div className="overflow-hidden">
                            <img
                                src={undatedPlannerImg}
                                alt="Undated Daily Planners"
                                className="w-full aspect-[4/4] object-cover "
                            />
                        </div>
                        <p className="mt-4 text-[15px] font-medium">
                            Undated Daily Planners
                        </p>
                    </a>

                    {/* Wellness Journals */}
                    <a href="/wellness-journals" className="text-center group">
                        <div className="overflow-hidden">
                            <img
                                src={wellnessJournalImg}
                                alt="Wellness Journals"
                                className="w-full aspect-[4/4] object-cover "
                            />
                        </div>
                        <p className="mt-4 text-[16px] font-medium">
                            Wellness Journals
                        </p>
                    </a>

                </div>
            </section>

            <section className="max-w-[1400px] mx-auto px-20 py-16">
                {/* FILTERS */}
                <div className="flex items-start justify-between mb-10">

                    {/* LEFT SIDE */}
                    <div className="flex flex-col gap-2">

                        {/* FILTER CHIPS ROW */}
                        <div className="flex gap-3 items-center">

                            {/* ALL FILTERS */}
                            <button
                                onClick={() => {
                                    setActiveFilters([]);
                                    setCurrentPage(1);
                                }}
                                className="flex items-center gap-2 px-4 py-2 rounded-md text-sm bg-[#eef3f3]"
                            >
                                <SlidersHorizontal size={16} />
                                <span>All filters</span>

                                {activeCount > 0 && (
                                    <span className="ml-1 flex items-center justify-center w-5 h-5 text-xs rounded-full bg-black text-white">
                                        {activeCount}
                                    </span>
                                )}
                            </button>

                            {/* CATEGORY FILTERS */}
                            {[
                                "Travel & Holidays",
                                "Couples & Wedding",
                                "Baby & Early years",
                                "Family Memories",
                            ].map((filter) => {
                                const isActive = activeFilters.includes(filter);

                                return (
                                    <button
                                        key={filter}
                                        onClick={() => toggleFilter(filter)}
                                        className="flex items-center gap-2 px-4 py-2 rounded-md text-sm bg-[#eef3f3]"
                                    >
                                        <span>{filter}</span>

                                        {isActive && (
                                            <span
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    toggleFilter(filter);
                                                }}
                                                className="flex items-center justify-center w-5 h-5 rounded-full bg-black text-white"
                                            >
                                                <X size={12} />
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {/* SHOWING TEXT — NOW UNDER FILTERS */}
                        <p className="text-sm text-gray-500 ml-1">
                            Showing {filteredProducts.length} designs
                        </p>
                    </div>

                    {/* RIGHT SIDE — SORT DROPDOWN */}
                    <div className="relative">
                        <button
                            onClick={() => setIsSortOpen((p) => !p)}
                            className="flex items-center gap-2 text-sm"
                        >
                            <span>Sort by:</span>
                            <span className="font-medium">{sortBy}</span>
                            <ChevronDown
                                size={16}
                                className={`transition-transform ${isSortOpen ? "rotate-180" : ""}`}
                            />
                        </button>

                        {isSortOpen && (
                            <div className="absolute right-0 mt-2 w-56 bg-white border rounded-md shadow-lg z-50">
                                {[
                                    "Featured",
                                    "Best selling",
                                    "Alphabetically, A–Z",
                                    "Alphabetically, Z–A",
                                    "Price, low to high",
                                    "Price, high to low",
                                    "Date, new to old",
                                    "Date, old to new",
                                ].map((option) => (
                                    <button
                                        key={option}
                                        onClick={() => {
                                            setSortBy(option);
                                            setCurrentPage(1);
                                            setIsSortOpen(false);
                                        }}
                                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 ${sortBy === option ? "font-medium" : ""
                                            }`}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>


                {/* PRODUCT GRID */}
                <div className="grid grid-cols-5 gap-10">
                    {visibleProducts.map((item) => (
                        <div key={item.id} className="text-center">
                            <img
                                src={item.img}
                                alt={item.title}
                                className="w-full aspect-square object-cover"
                            />

                            <h3 className="mt-4 font-medium">{item.title}</h3>
                            <p className="text-sm text-gray-500">Mini PhotoBook</p>
                            <div className="flex items-center justify-center gap-2">
                                <p className="mt-1 font-semibold">Rs. {item.price}</p>
                                <p className="text-black px-2 line-through font-bold" style={{
                                    // fontSize: 'calc(var(--base-font-size) - 3px)',
                                    fontSize: '12px',
                                    backgroundColor: '#fbe645',
                                }}>Rs. {item.price}</p></div>

                            <div
                className="mt-2 flex justify-center gap-1"
                style={{ transform: "translateY(-8px)" }}
              >
                {item.colors
                  .filter(colorItem => colorItem.hex)
                  .map((colorItem) => (

                    <a
                      key={colorItem.id}
                      href={colorItem.herf}
                      className="relative cursor-pointer"
                    >
                      <Heart
                        size={18}
                        className="fill-current"
                        style={{ color: colorItem.hex }}
                      />

                      {item.defaultColorId === colorItem.id && (
                        <Heart
                          size={19}
                          className="absolute top-0 left-0 fill-transparent stroke-black stroke-[1.5px]"
                        />
                      )}
                    </a>
                  ))}
              </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center items-center gap-3 mt-14">
                    {currentPage > 1 && (
  <button
    onClick={() => setCurrentPage((p) => p - 1)}
    className="text-xl" 
  >
    &lt;
  </button>
)}
                    {Array.from({ length: totalPages }).map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentPage(i + 1)}
                            className={`w-10 h-10 border ${currentPage === i + 1
                                ? "bg-yellow-400 font-bold"
                                : "bg-white"
                                }`}
                        >
                            {i + 1}
                        </button>
                    ))}

                   {/* PREVIOUS */}


{/* NEXT */}
{currentPage < totalPages && (
  <button
    onClick={() => setCurrentPage((p) => p + 1)}
    className="text-xl"
  >
    &gt;
  </button>
)}

                </div>

            </section>

<section className="px-20 -mt-6 mb-12">
        {/* Heading */}
        <h2
          className="text-center text-[42px] mb-3 text-black"
          style={{
            fontFamily: '"tt_ramillas_trlit", serif',
            fontWeight: 300,
            letterSpacing: "0.05em",
            transform: "scaleX(0.96)",
          }}
        >
          Explore more
        </h2>

        {/* Buttons with links and reduced height */}
        <div className="max-w-[1300px] mx-auto flex flex-wrap justify-center gap-x-6 gap-y-6 px-6 ">
          {[
            { name: "Notebooks", link: "/category/photobooks" },
            { name: "Daily Planners", link: "/category/notebooks" },
            { name: "Productivity Planners", link: "/category/wellness-journals" },
            { name: "2026 Planners", link: "/category/2026-planners" },
            { name: "Wellness Journals", link: "/category/undated-daily-planners" },
            { name: "List Notepads", link: "/category/travel-planners" },
            { name: "Gratitude Journals", link: "/category/gratitude-journals" },
            { name: "Weekly Desk Planners", link: "/category/productivity-planners" },
          ].map((item) => (
            <a
              key={item.name}
              href={item.link}
              className="
    inline-flex items-center
    border border-black
    px-8 py-[10px]
    text-[14px] font-semibold text-black
    leading-tight

  "
            >
              {item.name}
            </a>

          ))}
        </div>
      </section>


            <Footer />
        </div>
    );
}

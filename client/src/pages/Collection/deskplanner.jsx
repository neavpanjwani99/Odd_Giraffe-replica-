import { useState, useEffect } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, ChevronLeft, Star, Heart, ChevronDown } from "lucide-react";
import NavigationBar from "../../components/navigationbar.jsx";
import Footer from "../../components/Footer.jsx";
import OfferPopup from "../../components/popup.jsx";
import nationalPrintImg from "../../assets/national-print-award.webp";
import bazaarImg from "../../assets/bazaar.webp";
import vogueImg from "../../assets/vogue.webp";
import planner2026Img from "../../assets/2026Planners.webp";
import junkJournalImg from "../../assets/ananya.jpg";
import notebooksImg from "../../assets/Notebooks.webp";
import photobooksImg from "../../assets/photobooks.webp";
import undatedPlannerImg from "../../assets/undateddailyplanners.webp";
import wellnessJournalImg from "../../assets/WellnessJournals.webp";
import { products } from "../../data/weeklyDeskPlanner.js";

export default function HomePage() {
  const [showSoldOutPopup, setShowSoldOutPopup] = useState(false);
const [selectedProduct, setSelectedProduct] = useState(null);
    const navigate = useNavigate();
    const [currentSlide, setCurrentSlide] = useState(0);
    const [sortBy, setSortBy] = useState("Featured");
    const [isSortOpen, setIsSortOpen] = useState(false);

    const [activeFilters, setActiveFilters] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);

    const PRODUCTS_PER_PAGE = 50;
    const [isFilterOpen, setIsFilterOpen] = useState(false);
const [filterDraft, setFilterDraft] = useState({
  categories: [],
  inStock: false,
  productType: null,
});

   const filteredProducts = products;

    const activeCount = activeFilters.length;
    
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

    const totalProducts = products.length;
    const showingCount = visibleProducts.length;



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

  {/* ONLY ALL FILTERS BUTTON */}
  <div className="flex gap-3 items-center">

    <button
      onClick={() => setIsFilterOpen(true)}
      className="flex items-center gap-2 px-4 py-2 rounded-md text-sm bg-[#eef3f3]"
    >
      <SlidersHorizontal size={16} />
      <span>All filters</span>
    </button>

  </div>

  {/* SHOWING TEXT */}
  <p className="text-sm text-black ml-1 mt-6">
    Showing <span className="font-semibold">{visibleProducts.length}</span> of{" "}
    <span className="font-semibold">{totalProducts}</span> designs
  </p>

</div>


    {/* SORT */}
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
            "Alphabetically, A–Z",
            "Alphabetically, Z–A",
            "Price, low to high",
            "Price, high to low",
          ].map((option) => (
            <button
              key={option}
              onClick={() => {
                setSortBy(option);
                setCurrentPage(1);
                setIsSortOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  </div>

  {/* ALL FILTERS PANEL */}
  {isFilterOpen && (
    <div className="fixed inset-0 bg-black/40 z-50 flex justify-end">
      <div className="w-[360px] bg-white h-full p-6">

        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold">All filters</h3>
          <button onClick={() => setIsFilterOpen(false)}>
            <X />
          </button>
        </div>

        {/* CATEGORY */}
        <div className="mb-6">
          <p className="font-medium mb-2">Category</p>
          {[
            "Travel & Holidays",
            "Couples & Wedding",
            "Baby & Early years",
            "Family Memories",
          ].map((cat) => (
            <label key={cat} className="flex items-center gap-2 mb-2">
              <input
                type="checkbox"
                checked={filterDraft.categories.includes(cat)}
                onChange={() =>
                  setFilterDraft((d) => ({
                    ...d,
                    categories: d.categories.includes(cat)
                      ? d.categories.filter((c) => c !== cat)
                      : [...d.categories, cat],
                  }))
                }
              />
              {cat}
            </label>
          ))}
        </div>

        {/* AVAILABILITY */}
        <div className="mb-6">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={filterDraft.inStock}
              onChange={() =>
                setFilterDraft((d) => ({
                  ...d,
                  inStock: !d.inStock,
                }))
              }
            />
            In stock only
          </label>
        </div>

        {/* PRODUCT TYPE */}
        <div className="mb-6">
          <p className="font-medium mb-2">Product type</p>
          {["photobook", "spiralbook"].map((type) => (
            <label key={type} className="flex items-center gap-2 mb-2">
              <input
                type="radio"
                name="type"
                checked={filterDraft.productType === type}
                onChange={() =>
                  setFilterDraft((d) => ({
                    ...d,
                    productType: type,
                  }))
                }
              />
              {type}
            </label>
          ))}
        </div>

        {/* ACTIONS */}
        <div className="flex gap-3">
          <button
            onClick={() => {
              setFilterDraft({
                categories: [],
                inStock: false,
                productType: null,
              });
              setActiveFilters([]);
            }}
            className="flex-1 border py-2"
          >
            Clear
          </button>

          <button
            onClick={() => {
              setActiveFilters(filterDraft.categories);
              setCurrentPage(1);
              setIsFilterOpen(false);
            }}
            className="flex-1 bg-black text-white py-2"
          >
            Apply
          </button>
        </div>
      </div>
    </div>

  )}
  {/* PRODUCT GRID */}
<div className="grid grid-cols-5 gap-10 mt-10">
  {visibleProducts.map((item) => (
    <div key={item.id} className="text-center">

      <div
        className="relative cursor-pointer"
        onClick={() => {
          if (!item.inStock) {
            setSelectedProduct(item.title);
            setShowSoldOutPopup(true);
          }
        }}
      >
        <img
          src={item.img}
          alt={item.title}
          className="w-full aspect-square object-cover opacity-70"
        />

        {!item.inStock && (
          <span className="absolute top-3 left-3 bg-[#6b6fa3] text-white text-[12px] px-3 py-1 font-semibold">
            SOLD OUT
          </span>
        )}
      </div>

      <h3 className="mt-4 font-semibold text-[18px]">
        {item.title}
      </h3>

      <p className="text-sm text-gray-500 mt-1">
        {item.category}
      </p>

      <div className="flex justify-center gap-2 mt-1">
        <span className="font-semibold">Rs. {item.price}</span>
      </div>

    </div>
  ))}
</div>



{/* PAGINATION */}
<div className="flex justify-center items-center gap-3 mt-14">
  {currentPage > 1 && (
    <button onClick={() => setCurrentPage(p => p - 1)}>
      &lt;
    </button>
  )}

  {Array.from({ length: totalPages }).map((_, i) => (
    <button
      key={i}
      onClick={() => setCurrentPage(i + 1)}
      className={`w-10 h-10 border ${
        currentPage === i + 1 ? "bg-yellow-400 font-bold" : ""
      }`}
    >
      {i + 1}
    </button>
  ))}

  {currentPage < totalPages && (
    <button onClick={() => setCurrentPage(p => p + 1)}>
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
{showSoldOutPopup && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[999]">

    <div className="bg-white w-[380px] rounded-xl shadow-2xl relative overflow-hidden">

      {/* Top planner strip */}
      <div className="bg-[#fbe645] py-3 text-center font-semibold tracking-wide text-sm">
        WEEKLY DESK PLANNER STATUS
      </div>

      {/* Close */}
      <button
        onClick={() => setShowSoldOutPopup(false)}
        className="absolute top-3 right-4 text-lg"
      >
        ✕
      </button>

      <div className="p-8 text-center">

        <h2 className="text-2xl font-bold mb-3">
          Fully Booked 
        </h2>

        <p className="text-[15px] mb-4 leading-relaxed">
          <span className="font-semibold">{selectedProduct}</span>
          <br />
          just cleared its schedule.
        </p>

        <p className="text-sm text-black/70 mb-6">
          This planner said:
          <br />
          “No more slots available bestie.”
        </p>

        <button
          onClick={() => setShowSoldOutPopup(false)}
          className="w-full bg-black text-white py-2.5 rounded-md text-sm hover:scale-105 transition"
        >
          I’ll plan better next time
        </button>

      </div>
    </div>
  </div>
)}


            <Footer />
        </div>
    );
}

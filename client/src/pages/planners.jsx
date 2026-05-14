import { useState, useEffect } from "react";
import { ChevronRight, ChevronLeft, Star, Heart } from "lucide-react";
import NavigationBar from "../components/navigationbar.jsx";
import Footer from "../components/Footer.jsx";
import OfferPopup from "../components/popup.jsx";
import mainPageImage from "../assets/1.webp";
import book1 from "../assets/book-1.webp";
import book2 from "../assets/book-2.webp";
import book3 from "../assets/book-3.webp";
import book4 from "../assets/book-4.webp";
import book5 from "../assets/book-5.webp";
import book6 from "../assets/book-6.webp";
import book7 from "../assets/book-7.webp";
import book8 from "../assets/book-8.webp";
import book9 from "../assets/book-9.webp";
import book10 from "../assets/book-10.webp";
import collab1 from "../assets/collab1.webp";
import collab2 from "../assets/collab3.webp";
import collab3 from "../assets/collab2.webp";
import collab4 from "../assets/collab4.webp";
import collab5 from "../assets/collab5.webp";
import collab6 from "../assets/collab6.webp";
import connect1 from "../assets/connect-1.webp";
import connect2 from "../assets/connect-2.webp";
import connect3 from "../assets/connect-3.webp";
import connect4 from "../assets/cnnect-4.webp";
import book11 from "../assets/book-1-1.webp";
import book21 from "../assets/book-1-2.webp";
import book31 from "../assets/book-1-3.webp";
import book41 from "../assets/book-1-4.webp";
import book51 from "../assets/book1-5.webp";
import ananya from "../assets/12.webp";
import scrollimage from "../assets/scroll-left-image.webp";
import collab11 from "../assets/drawn-collab-1.webp";
import collab12 from "../assets/drawn-collab-2.webp";
import collab13 from "../assets/drawn-collab-3.webp";
import collab14 from "../assets/drawn-collab-4.webp";
import collab15 from "../assets/drawn-collab-5.webp";
import collab16 from "../assets/drawn-collab-6.webp";
import book111 from "../assets/drawn-book-1.webp";
import book211 from "../assets/drawn-book-2.webp";
import book311 from "../assets/drawn-book-3.webp";
import drawnbook1 from "../assets/drawnn-book-1.webp";
import bookd21 from "../assets/drawnn-book-2.webp";
import bookd31 from "../assets/drawnn-book-3.webp";
import bookd41 from "../assets/drawnn-book-4.webp";
import bookd51 from "../assets/drawnn-book-5.webp";
import bookd61 from "../assets/drawnn-book-6.webp";
export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [wishlist, setWishlist] = useState([]);
  const products = [
        {
            img: drawnbook1,
            title: "Groove",
            type: "Weekly Desk Planner",
            price: "799",
            soldOut: true,
            imageHref: "/product/groove",
        },
        {
            img: bookd21,
            title: "Jardin",
            type: "Weekly Desk Planner",
            price: "799",
            soldOut: true,
            imageHref: "/product/jardin",
        },
        {
            img: bookd31,
            title: "Midnight Mirage",
            type: "Daily Planner",
            price: "1,599",
            imageHref: "/product/bloom",
            old: "1,799"
        },
        {
            img: bookd41,
            title: "Artisan's Palette",
            type: "Wellness Journal",
            price: "1,599",
            old: "1,799",
            imageHref: "/product/palette",
        },
        {
            img: bookd51,
            title: "Abstract Symphony",
            type: "Notebook",
            price: "799",
            old: "999",
            imageHref: "/product/abstract",
        },
        {
            img: bookd61,
            title: "Jardin",
            type: "Gratitude Journal",
            price: "1,599",
            old: "1,799",
            imageHref: "/product/harmony",
        },
    ];
  // Handle wishlist toggle
  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <NavigationBar />
      <OfferPopup />
      <div className="max-w-[1400px] mx-auto px-20 ">
        <section className="bg-[#fbe645]">
          <div className="max-w-[1400px] mx-auto px-10 py-3">
            <div className="text-center">
              <p
                className="text-base md:text-lg "
                style={{
                  fontFamily:
                    'var(--fontspringlight, "tt_ramillas_trllight_it"), var(--text-font-family, "Apercu_Medium")',
                  fontStyle: "italic",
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

      <div className="max-w-[1400px] mx-auto px-20 py-3">
        <section className="bg-[#fbe645] h-[500px] md:h-[600px] lg:h-[650px]">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2">
            <section>
              {/* LEFT: IMAGE */}
              <div className="w-full h-full">
                <img
                  src={mainPageImage}
                  alt="2026 Planners"
                  className="w-full h-[650px] object-cover"
                />
              </div>
            </section>

            {/* RIGHT: CONTENT */}
            <section>
              <div className="flex items-center">
                <div className="px-3 md:px-18 lg:px-19 py-12 lg:py-24 max-w-[520px] mx-auto text-center">
                  <p className=" px-3 text-[15px] leading-relaxed font-semibold text-black/90">
                    2026 PLANNERS
                  </p>
                  <h3
                    className="text-[30px] md:text-[38px] lg:text-[56px] leading-tight mb-6 -mt-2"
                    style={{
                      fontFamily:
                        'var(--fontspringlight, "tt_ramillas_trllight_it"), var(--text-font-family, "Apercu_Medium")',
                      fontStyle: "italic",
                    }}
                  >
                    Organise your
                    <br /> year around you
                  </h3>

                  <p className=" px-3 text-[15px] leading-relaxed font-semibold mb-8 text-black/90">
                    Make plans and manifest. Plot out your 2026 with our
                    <br /> dated planners. Did we mention you can personalise{" "}
                    <br />
                    them too?
                  </p>
                  <a href="/2026-planners">
                    <button className="bg-black text-white px-3 py-1.5 text-sm font-light tracking-wide inline-flex items-center gap-2 hover:bg-gray-800 transition justify-center mx-auto">
                      Shop collections
                      <span className="text-lg">›</span>
                    </button>
                  </a>
                </div>
              </div>
            </section>
          </div>
        </section>
      </div>

      {/* Products wala section hai */}
      <section className="py-16 px-20 max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <h2
            className="text-[32px] md:text-[34px] lg:text-[38px] font-medium mb-4 md:mb-0"
            style={{
              fontFamily:
                'var(--fontspringlight, "tt_ramillas_trllight_it"), var(--text-font-family, "Apercu_Medium")',
              fontStyle: "italic",
              letterSpacing: "0.8px",
            }}
          >
            Find a fresh new start everyday
          </h2>
          <a href="/photobooks" className="mt-2 md:mt-0">
            <button className="text-black text-sm font-bold inline-flex items-center gap-0.5 hover:no-underline">
              Shop 2026 Planners
              <ChevronRight size={16} className="mt-0.5" />
            </button>
          </a>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6"
          style={{
            fontFamily: 'var(--text-font-family, "Apercu_Medium")',
            color: "rgb(var(--text-color, 26, 26, 26))",
          }}
        >
          {/* first */}

          {/* fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), var(--text-font-family, "Apercu_Medium")',
   fontStyle: 'italic'
   font style ke liye use kiya hai mene */}

          <div className="group relative">
            <div className="relative overflow-hidden" style={{ top: "-24px" }}>
              {/* link for given image of book */}
              <a href="/garden-of-thoughts" className="block cursor-pointer">
                <img
                  src={book1}
                  alt="Garden of Thoughts 2026 Planner"
                  className="w-full h-full object-cover"
                />
              </a>
            </div>
            <div className="text-center">
              <h3
                className="font-bold text-lg"
                style={{
                  fontFamily: '"tt_ramillas_trlit"',
                  fontWeight: "var(--text-font-bold-weight, 600)",
                  fontSize: "18px",
                  letterSpacing: "0.5px",
                  top: "-24px",
                  transform: "translateY(-20px)",
                }}
              >
                Garden of Thoughts
              </h3>
              <p
                className="text-gray-500 text-sm "
                style={{
                  fontSize: "calc(var(--base-font-size) - 3px)",
                  transform: "translateY(-20px)",
                  lineHeight: "1.7142857143",
                }}
              >
                2026 Planner
              </p>
              <div
                className="flex items-center justify-center gap-2"
                style={{
                  transform: "translateY(-20px)",
                }}
              >
                <span
                  className="text-xl font-bold"
                  style={{
                    fontSize: "calc(var(--base-font-size) + 5px)",
                    fontWeight: "var(--text-font-bold-weight, 600)",
                  }}
                >
                  Rs. 1,599
                </span>
                <span
                  className="text-black px-2 line-through font-bold"
                  style={{
                    // fontSize: 'calc(var(--base-font-size) - 3px)',
                    fontSize: "12px",
                    backgroundColor: "#fbe645",
                  }}
                >
                  Rs. 1,999
                </span>
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="relative overflow-hidden" style={{ top: "-24px" }}>
              {/* image link will come here */}
              <a href="/feathered" className="block cursor-pointer">
                <img
                  src={book2}
                  alt="Feathered"
                  className="w-full h-full object-cover"
                />
              </a>
            </div>
            <div className="text-center">
              <h3
                className="font-bold text-lg"
                style={{
                  fontFamily: '"tt_ramillas_trlit"',
                  fontWeight: "var(--text-font-bold-weight, 600)",
                  fontSize: "18px",
                  letterSpacing: "0.5px",
                  top: "-24px",
                  transform: "translateY(-20px)",
                }}
              >
                Feathered
              </h3>
              <p
                className="text-gray-500 text-sm "
                style={{
                  fontSize: "calc(var(--base-font-size) - 3px)",
                  transform: "translateY(-20px)",
                  lineHeight: "1.7142857143",
                }}
              >
                2026 Spiral Planner
              </p>
              <div
                className="flex items-center justify-center gap-2"
                style={{
                  transform: "translateY(-20px)",
                }}
              >
                <span
                  className="text-xl font-bold"
                  style={{
                    fontSize: "calc(var(--base-font-size) + 5px)",
                    fontWeight: "var(--text-font-bold-weight, 600)",
                  }}
                >
                  Rs. 1,699
                </span>
                <span
                  className="text-black px-2 line-through font-bold"
                  style={{
                    // fontSize: 'calc(var(--base-font-size) - 3px)',
                    fontSize: "12px",
                    backgroundColor: "#fbe645",
                  }}
                >
                  Rs. 1,899
                </span>
              </div>
              {/* color selector hai */}
              <div
                className="mt-2 flex justify-center gap-1"
                style={{ transform: "translateY(-20px)" }}
              >
                {[
                  { color: "#EF4444", id: "red" },
                  { color: "#974159", id: "maron" },
                ].map((colorItem) => (
                  <button
                    key={colorItem.id}
                    onClick={() =>
                      (window.location.href = `/product/garden-of-thoughts?color=${colorItem.id}`)
                    }
                    className="relative transition-all hover:scale-110"
                  >
                    <div className="relative">
                      <Heart
                        size={23}
                        className="fill-current"
                        style={{ color: colorItem.color }}
                      />
                      {/* Black outline filter for red heart */}
                      {colorItem.id === "red" && (
                        <Heart
                          size={23.5}
                          className="absolute top-0 left-0 fill-transparent stroke-black stroke-[1px]"
                        />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="relative overflow-hidden" style={{ top: "-24px" }}>
              {/* link will come here  */}
              <a href="/maze-magic-2026" className="block cursor-pointer">
                <img
                  src={book3}
                  alt="Garden of Thoughts 2026 Planner"
                  className="w-full h-full object-cover"
                />
              </a>
            </div>
            <div className="text-center">
              <h3
                className="font-bold text-lg"
                style={{
                  fontFamily: '"tt_ramillas_trlit"',
                  fontWeight: "var(--text-font-bold-weight, 600)",
                  fontSize: "18px",
                  letterSpacing: "0.5px",
                  top: "-24px",
                  transform: "translateY(-20px)",
                }}
              >
                Maze
              </h3>
              <p
                className="text-gray-500 text-sm "
                style={{
                  fontSize: "calc(var(--base-font-size) - 3px)",
                  transform: "translateY(-20px)",
                  lineHeight: "1.7142857143",
                }}
              >
                2026 Planner
              </p>
              <div
                className="flex items-center justify-center gap-2"
                style={{
                  transform: "translateY(-20px)",
                }}
              >
                <span
                  className="text-xl font-bold"
                  style={{
                    fontSize: "calc(var(--base-font-size) + 5px)",
                    fontWeight: "var(--text-font-bold-weight, 600)",
                  }}
                >
                  Rs. 1,599
                </span>
                <span
                  className="text-black px-2 line-through font-bold"
                  style={{
                    // fontSize: 'calc(var(--base-font-size) - 3px)',
                    fontSize: "12px",
                    backgroundColor: "#fbe645",
                  }}
                >
                  Rs. 1,799
                </span>
              </div>
              <div
                className="mt-2 flex justify-center gap-1"
                style={{ transform: "translateY(-20px)" }}
              >
                {[
                  { color: "#ede1c6", id: "white" },
                  { color: "#39428f", id: "blue" },
                ].map((colorItem) => (
                  <button
                    key={colorItem.id}
                    onClick={() =>
                      (window.location.href = `/product/garden-of-thoughts?color=${colorItem.id}`)
                    }
                    className="relative transition-all hover:scale-110"
                  >
                    <div className="relative">
                      <Heart
                        size={23}
                        className="fill-current"
                        style={{ color: colorItem.color }}
                      />
                      {/* Black outline filter for red heart */}
                      {colorItem.id === "white" && (
                        <Heart
                          size={23.5}
                          className="absolute top-0 left-0 fill-transparent stroke-black stroke-[1px]"
                        />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="relative overflow-hidden" style={{ top: "-24px" }}>
              {/* Link will come here */}
              <a href="#" className="block cursor-pointer">
                <img
                  src={book4}
                  alt="Chapters"
                  className="w-full h-full object-cover"
                />
              </a>
            </div>
            <div className="text-center">
              <h3
                className="font-bold text-lg"
                style={{
                  fontFamily: '"tt_ramillas_trlit"',
                  fontWeight: "var(--text-font-bold-weight, 600)",
                  fontSize: "18px",
                  letterSpacing: "0.5px",
                  top: "-24px",
                  transform: "translateY(-20px)",
                }}
              >
                Chapters
              </h3>
              <p
                className="text-gray-500 text-sm "
                style={{
                  fontSize: "calc(var(--base-font-size) - 3px)",
                  transform: "translateY(-20px)",
                  lineHeight: "1.7142857143",
                }}
              >
                2026 Planner
              </p>
              <div
                className="flex items-center justify-center gap-2"
                style={{
                  transform: "translateY(-20px)",
                }}
              >
                <span
                  className="text-xl font-bold"
                  style={{
                    fontSize: "calc(var(--base-font-size) + 5px)",
                    fontWeight: "var(--text-font-bold-weight, 600)",
                  }}
                >
                  Rs. 1,599
                </span>
                <span
                  className="text-black px-2 line-through font-bold"
                  style={{
                    // fontSize: 'calc(var(--base-font-size) - 3px)',
                    fontSize: "12px",
                    backgroundColor: "#fbe645",
                  }}
                >
                  Rs. 1,999
                </span>
              </div>
              <div
                className="mt-2 flex justify-center gap-1"
                style={{ transform: "translateY(-20px)" }}
              >
                {[
                  { color: "#f4754a", id: "red" },
                  { color: "#f5efe3", id: "white" },
                ].map((colorItem) => (
                  <button
                    key={colorItem.id}
                    onClick={() =>
                      (window.location.href = `/product/garden-of-thoughts?color=${colorItem.id}`)
                    }
                    className="relative transition-all hover:scale-110"
                  >
                    <div className="relative">
                      <Heart
                        size={23}
                        className="fill-current"
                        style={{ color: colorItem.color }}
                      />
                      {/* Black outline filter for red heart */}
                      {colorItem.id === "red" && (
                        <Heart
                          size={23.5}
                          className="absolute top-0 left-0 fill-transparent stroke-black stroke-[1px]"
                        />
                      )}
                    </div>
                  </button>
                ))}
              </div>
              <p
                className="text-sm "
                style={{
                  fontSize: "15px",
                  transform: "translateY(-20px)",
                  lineHeight: "1.5",
                  textAlign: "center",
                  fontFamily: '"Apercu_Medium", cursive',
                  marginTop: "4px",
                  color: "#E72530",
                }}
              >
                Add your photos
              </p>
            </div>
          </div>

          <div className="group relative">
            <div className="relative overflow-hidden" style={{ top: "-24px" }}>
              {/* image link will come here  */}
              <a href="#" className="block cursor-pointer">
                <img
                  src={book5}
                  alt="Best Year"
                  className="w-full h-full object-cover"
                />
              </a>
            </div>
            <div className="text-center">
              <h3
                className="font-bold text-lg"
                style={{
                  fontFamily: '"tt_ramillas_trlit"',
                  fontWeight: "var(--text-font-bold-weight, 600)",
                  fontSize: "18px",
                  letterSpacing: "0.5px",
                  top: "-24px",
                  transform: "translateY(-20px)",
                }}
              >
                Best Year
              </h3>
              <p
                className="text-gray-500 text-sm "
                style={{
                  fontSize: "calc(var(--base-font-size) - 3px)",
                  transform: "translateY(-20px)",
                  lineHeight: "1.7142857143",
                }}
              >
                2026 Spiral Planner
              </p>
              <div
                className="flex items-center justify-center gap-2"
                style={{
                  transform: "translateY(-20px)",
                }}
              >
                <span
                  className="text-xl font-bold"
                  style={{
                    fontSize: "calc(var(--base-font-size) + 5px)",
                    fontWeight: "var(--text-font-bold-weight, 600)",
                  }}
                >
                  Rs. 1,699
                </span>
                <span
                  className="text-black px-2 line-through font-bold"
                  style={{
                    // fontSize: 'calc(var(--base-font-size) - 3px)',
                    fontSize: "12px",
                    backgroundColor: "#fbe645",
                  }}
                >
                  Rs. 1,899
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-20 -mt-5">
        <div className="grid grid-cols-1 md:grid-cols-2 overflow-hidden">
          {/* LEFT CONTENT */}
          <div className="bg-[#eaf6f4] flex items-center justify-center">
            <div className="px-8 md:px-12 py-24 max-w-[560px] text-center">
              <h2
                className="text-[52px] mb-6"
                style={{
                  fontFamily:
                    'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                  fontStyle: "italic",
                  fontWeight: 300,
                  lineHeight: "1.2",
                }}
              >
                Make the most of your day
              </h2>

              <p
                className="text-[15px] mb-10 text-black/90 leading-relaxed font-medium "
                style={{
                  fontFamily:
                    'var(--text-font-family, "Apercu_Medium"), sans-serif',
                  letterSpacing: "0.03em",
                }}
              >
                A planner designed specifically to help you stay focused on your
                most important tasks and achieve your goals.
              </p>

              <a
                href="/so-positive-x-odd-giraffe"
                className="inline-flex items-center justify-center gap-1
             bg-black/95 text-white
             px-6 py-2
             text-sm font-medium"
                style={{
                  fontFamily:
                    'var(--text-font-family, "Apercu_Medium"), sans-serif',
                  fontSize: "15px",
                }}
              >
                Shop Productivity Planners <span className="text-base">›</span>
              </a>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <img
              src={ananya}
              alt="So Positive x Odd Giraffe"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 px-20 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-12">
          <div className="group relative">
            <div className="relative overflow-hidden" style={{ top: "-24px" }}>
              {/* image link ider deni hai */}
              <a href="#" className="block cursor-pointer">
                <img
                  src={book6}
                  alt="Pastella"
                  className="w-full h-full object-cover"
                />
              </a>
            </div>
            <div className="text-center">
              <h3
                className="font-bold text-lg"
                style={{
                  fontFamily: '"tt_ramillas_trlit"',
                  fontWeight: "var(--text-font-bold-weight, 600)",
                  fontSize: "18px",
                  letterSpacing: "0.5px",
                  top: "-24px",
                  transform: "translateY(-20px)",
                }}
              >
                Pastella
              </h3>
              <p
                className="text-gray-500 text-sm "
                style={{
                  fontSize: "calc(var(--base-font-size) - 3px)",
                  transform: "translateY(-20px)",
                  lineHeight: "1.7142857143",
                }}
              >
                2026 Planner
              </p>
              <div
                className="flex items-center justify-center gap-2"
                style={{
                  transform: "translateY(-20px)",
                }}
              >
                <span
                  className="text-xl font-bold"
                  style={{
                    fontSize: "calc(var(--base-font-size) + 5px)",
                    fontWeight: "var(--text-font-bold-weight, 600)",
                  }}
                >
                  Rs. 1,599
                </span>
                <span
                  className="text-black px-2 line-through font-bold"
                  style={{
                    // fontSize: 'calc(var(--base-font-size) - 3px)',
                    fontSize: "12px",
                    backgroundColor: "#fbe645",
                  }}
                >
                  Rs. 1,799
                </span>
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="relative overflow-hidden" style={{ top: "-24px" }}>
              {/* image link ider deni hai */}
              <a href="#" className="block cursor-pointer">
                <img
                  src={book7}
                  alt="Delight"
                  className="w-full h-full object-cover"
                />
              </a>
            </div>
            <div className="text-center">
              <h3
                className="font-bold text-lg"
                style={{
                  fontFamily: '"tt_ramillas_trlit"',
                  fontWeight: "var(--text-font-bold-weight, 600)",
                  fontSize: "18px",
                  letterSpacing: "0.5px",
                  top: "-24px",
                  transform: "translateY(-20px)",
                }}
              >
                Delight
              </h3>
              <p
                className="text-gray-500 text-sm "
                style={{
                  fontSize: "calc(var(--base-font-size) - 3px)",
                  transform: "translateY(-20px)",
                  lineHeight: "1.7142857143",
                }}
              >
                2026 Spiral Planner
              </p>
              <div
                className="flex items-center justify-center gap-2"
                style={{
                  transform: "translateY(-20px)",
                }}
              >
                <span
                  className="text-xl font-bold"
                  style={{
                    fontSize: "calc(var(--base-font-size) + 5px)",
                    fontWeight: "var(--text-font-bold-weight, 600)",
                  }}
                >
                  Rs. 1,699
                </span>
                <span
                  className="text-black px-2 line-through font-bold"
                  style={{
                    // fontSize: 'calc(var(--base-font-size) - 3px)',
                    fontSize: "12px",
                    backgroundColor: "#fbe645",
                  }}
                >
                  Rs. 1,899
                </span>
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="relative overflow-hidden" style={{ top: "-24px" }}>
              {/* image link will come here */}
              <a href="#" className="block cursor-pointer">
                <img
                  src={book8}
                  alt="Tropical Paradise"
                  className="w-full h-full object-cover"
                />
              </a>{" "}
            </div>
            <div className="text-center">
              <h3
                className="font-bold text-lg"
                style={{
                  fontFamily: '"tt_ramillas_trlit"',
                  fontWeight: "var(--text-font-bold-weight, 600)",
                  fontSize: "18px",
                  letterSpacing: "0.5px",
                  top: "-24px",
                  transform: "translateY(-20px)",
                }}
              >
                Tropical Paradise
              </h3>
              <p
                className="text-gray-500 text-sm "
                style={{
                  fontSize: "calc(var(--base-font-size) - 3px)",
                  transform: "translateY(-20px)",
                  lineHeight: "1.7142857143",
                }}
              >
                2026 Spiral Planner
              </p>
              <div
                className="flex items-center justify-center gap-2"
                style={{
                  transform: "translateY(-20px)",
                }}
              >
                <span
                  className="text-xl font-bold"
                  style={{
                    fontSize: "calc(var(--base-font-size) + 5px)",
                    fontWeight: "var(--text-font-bold-weight, 600)",
                  }}
                >
                  Rs. 1,699
                </span>
                <span
                  className="text-black px-2 line-through font-bold"
                  style={{
                    // fontSize: 'calc(var(--base-font-size) - 3px)',
                    fontSize: "12px",
                    backgroundColor: "#fbe645",
                  }}
                >
                  Rs. 1,899
                </span>
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="relative overflow-hidden" style={{ top: "-24px" }}>
              {/* image link ider deni hai  */}
              <a href="#" className="block cursor-pointer">
                <img
                  src={book9}
                  alt="Moments"
                  className="w-full h-full object-cover"
                />
              </a>{" "}
            </div>
            <div className="text-center">
              <h3
                className="font-bold text-lg"
                style={{
                  fontFamily: '"tt_ramillas_trlit"',
                  fontWeight: "var(--text-font-bold-weight, 600)",
                  fontSize: "18px",
                  letterSpacing: "0.5px",
                  top: "-24px",
                  transform: "translateY(-20px)",
                }}
              >
                Moments
              </h3>
              <p
                className="text-gray-500 text-sm "
                style={{
                  fontSize: "calc(var(--base-font-size) - 3px)",
                  transform: "translateY(-20px)",
                  lineHeight: "1.7142857143",
                }}
              >
                2026 Planner
              </p>
              <div
                className="flex items-center justify-center gap-2"
                style={{
                  transform: "translateY(-20px)",
                }}
              >
                <span
                  className="text-xl font-bold"
                  style={{
                    fontSize: "calc(var(--base-font-size) + 5px)",
                    fontWeight: "var(--text-font-bold-weight, 600)",
                  }}
                >
                  Rs. 1,599
                </span>
                <span
                  className="text-black px-2 line-through font-bold"
                  style={{
                    // fontSize: 'calc(var(--base-font-size) - 3px)',
                    fontSize: "12px",
                    backgroundColor: "#fbe645",
                  }}
                >
                  Rs. 1,799
                </span>
              </div>
              <p
                className="text-sm "
                style={{
                  fontSize: "15px",
                  transform: "translateY(-20px)",
                  lineHeight: "1.5",
                  textAlign: "center",
                  fontFamily: '"Apercu_Medium", cursive',
                  marginTop: "4px",
                  color: "#E72530",
                }}
              >
                Add your photos
              </p>
            </div>
          </div>

          <div className="group relative">
            <div className="relative overflow-hidden" style={{ top: "-24px" }}>
              {/* image link will come here */}
              <a href="#" className="block cursor-pointer">
                <img
                  src={book10}
                  alt="Big Plans"
                  className="w-full h-full object-cover"
                />
              </a>
            </div>
            <div className="text-center">
              <h3
                className="font-bold text-lg"
                style={{
                  fontFamily: '"tt_ramillas_trlit"',
                  fontWeight: "var(--text-font-bold-weight, 600)",
                  fontSize: "18px",
                  letterSpacing: "0.5px",
                  top: "-24px",
                  transform: "translateY(-20px)",
                }}
              >
                Big Plans
              </h3>
              <p
                className="text-gray-500 text-sm "
                style={{
                  fontSize: "calc(var(--base-font-size) - 3px)",
                  transform: "translateY(-20px)",
                  lineHeight: "1.7142857143",
                }}
              >
                2026 Planner
              </p>
              <div
                className="flex items-center justify-center gap-2"
                style={{
                  transform: "translateY(-20px)",
                }}
              >
                <span
                  className="text-xl font-bold"
                  style={{
                    fontSize: "calc(var(--base-font-size) + 5px)",
                    fontWeight: "var(--text-font-bold-weight, 600)",
                  }}
                >
                  Rs. 1,599
                </span>
                <span
                  className="text-black px-2 line-through font-bold"
                  style={{
                    // fontSize: 'calc(var(--base-font-size) - 3px)',
                    fontSize: "12px",
                    backgroundColor: "#fbe645",
                  }}
                >
                  Rs. 1,799
                </span>
              </div>
              <div
                className="mt-2 flex justify-center "
                style={{ transform: "translateY(-20px)" }}
              >
                {[
                  { color: "#c0dde1", id: "Blue-1" },
                  { color: "#c0dde1", id: "blue" },
                  { color: "#e9c7d7", id: "Pink-1" },
                  { color: "#e1bcdb", id: "pink-2" },
                  { color: "#f2e9d8", id: "Skin" },
                  { color: "#f0773d", id: "Orange" },
                  { color: "#a53934", id: "Brown" },
                  { color: "#3c442c", id: "Green" },
                  { color: "#ee2028", id: "Red" },
                ].map((colorItem) => (
                  <button
                    key={colorItem.id}
                    onClick={() =>
                      (window.location.href = `/product/garden-of-thoughts?color=${colorItem.id}`)
                    }
                    className="relative transition-all hover:scale-110"
                  >
                    <div className="relative">
                      <Heart
                        size={23}
                        className="fill-current"
                        style={{ color: colorItem.color }}
                      />
                      {/* Black outline filter for red heart */}
                      {colorItem.id === "Blue-1" && (
                        <Heart
                          size={23.5}
                          className="absolute top-0 left-0 fill-transparent stroke-black stroke-[1px]"
                        />
                      )}
                    </div>
                  </button>
                ))}
              </div>
              <p
                className="text-sm "
                style={{
                  fontSize: "15px",
                  transform: "translateY(-20px)",
                  lineHeight: "1.5",
                  textAlign: "center",
                  fontFamily: '"Apercu_Medium", cursive',
                  marginTop: "4px",
                  color: "#E72530",
                }}
              >
                Write your own text
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-20 py-3">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.2fr]">
          {/* LEFT SIDE */}
          <div className="grid grid-cols-2 gap-x-6  py-8">
            {products.map((item, i) => (
              <a
                key={i}
                href={item.imageHref}
                className="relative block text-center"
              >
                <div className="py-3">
                  {item.soldOut && (
                    <span className="absolute top-[12px] left-2 z-10 bg-[#7c7fb0] text-white text-[11px] px-2 font-semibold">
                      SOLD OUT
                    </span>
                  )}
                  <div className="flex items-center justify-center mb-2 ">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  <h3 className="text-[18px] font-semibold mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[14px] text-black/70 mb-1">{item.type}</p>
                  <div className="flex justify-center items-center gap-2">
                    <div className="flex justify-center items-center gap-2">
                      <span className="font-semibold">Rs. {item.price}</span>

                      {item.old && (
                        <span className="bg-yellow-300 px-1 line-through text-sm">
                          Rs. {item.old}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* RIGHT SIDE — STICKY IMAGE */}
          <div className="relative">
            <div className="sticky top-40">
              <a href="/collections/drawn" className="relative block">
                {/* IMAGE */}
                <img
                  src={scrollimage}
                  alt="Collection"
                  className="w-full object-cover cursor-pointer"
                />

                {/* SHOP NOW TEXT */}
                <span
                  className="
               absolute
               bottom-6
               left-6
               text-white
               text-[42px]
               font-light
               italic
               tracking-wide
             "
                  style={{
                    fontFamily: "var(--fontspringlight, serif)",
                  }}
                >
                  Shop now
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-[1400px] mx-auto px-20">
        {/* Heading */}
        <h2
          className="text-center text-[44px] mb-3 text-black"
          style={{
            fontFamily:
              'var(--fontspringlight, "tt_ramillas_trllight_it"), var(--text-font-family, "Apercu_Medium")',
            fontStyle: "italic",
            fontWeight: 300,
            letterSpacing: "0.02em",
          }}
        >
          Our latest collaborations
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div>
            <div className="overflow-hidden rounded-xl mb-6">
              <a href="/nykaa-collaboration">
                <img
                  src={collab1}
                  alt="Created with Ananya Panday"
                  className="w-full h-[420px] object-cover"
                />
              </a>
            </div>

            <h3
              className="text-[26px] mb-1 -mt-3"
              style={{
                fontFamily:
                  'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                fontStyle: "italic",
                fontWeight: 300,
                letterSpacing: "0.015em",
                lineHeight: "1.15",
              }}
            >
              Created with Ananya Panday
            </h3>

            <p
              className="text-[13px] mt-1"
              style={{
                color: "#000000",
                fontWeight: 500,
                letterSpacing: "0.01em",
                lineHeight: "1.2",
              }}
            >
              Everything you need to start junk journaling
            </p>
          </div>

          {/* Card 2 */}
          <div>
            <div className="overflow-hidden rounded-xl mb-6">
              <a href="/nykaa-collaboration">
                <img
                  src={collab2}
                  alt="Starbucks x Odd Giraffe"
                  className="w-full h-[420px] object-cover cursor-pointer"
                />
              </a>
            </div>

            <h3
              className="text-[26px] mb-1 -mt-3"
              style={{
                fontFamily:
                  'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                fontStyle: "italic",
                fontWeight: 300,
                letterSpacing: "0.015em",
                lineHeight: "1.15",
              }}
            >
              Starbucks x Odd Giraffe
            </h3>
            <p
              className="text-[13px] mt-1"
              style={{
                color: "#000000",
                fontWeight: 500,
                letterSpacing: "0.01em",
                lineHeight: "1.2",
              }}
            >
              Perfect companion to your Starbucks visit
            </p>
          </div>

          {/* Card 3 */}
          <div>
            <div className="overflow-hidden rounded-xl mb-6">
              <a href="/nykaa-collaboration">
                <img
                  src={collab3}
                  alt="Nykaa x Odd Giraffe"
                  className="w-full h-[420px] object-cover"
                />
              </a>
            </div>

            <h3
              className="text-[26px] mb-1 -mt-3"
              style={{
                fontFamily:
                  'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                fontStyle: "italic",
                fontWeight: 300,
                letterSpacing: "0.015em",
                lineHeight: "1.15",
              }}
            >
              Nykaa x Odd Giraffe
            </h3>
            <p
              className="text-[13px] mt-1"
              style={{
                color: "#000000",
                fontWeight: 500,
                letterSpacing: "0.01em",
                lineHeight: "1.2",
              }}
            >
              Let’s plan the wedding of the year
            </p>
          </div>
        </div>
      </section>
      
      <section className="py-24 max-w-[1400px] mx-auto px-20 -mt-24">
        {/* Section Heading */}
        <h2
          className="text-center text-[42px] mb-9"
          style={{
            fontFamily:
              'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
            fontStyle: "italic",
            fontWeight: 300,
            letterSpacing: "0.02em",
            lineHeight: "1.2",
          }}
        >
          Essentials to plan, think & Connect
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-x-4 gap-y-10">
          {[
            {
              img: connect1,
              title: "Small steps towards big plans",
              linkText: "Shop Daily Planners",
              href: "/daily-planners",
            },
            {
              img: connect2,
              title: "Recipe Journals",
              linkText: "Shop Recipe Journals",
              href: "/recipe-journals",
            },
            {
              img: connect3,
              title: "Pages for feelings and goals",
              linkText: "Shop Wellness Journals",
              href: "/wellness-journals",
            },
            {
              img: connect4,
              title: "Make every day noteworthy",
              linkText: "Shop Notebooks",
              href: "/notebooks",
            },
          ].map((item, i) => (
            <div key={i}>
              {/* Image */}
              <a
                href={item.href}
                className="block overflow-hidden rounded-2xl mb-6"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-[320px] object-cover"
                />
              </a>

              {/* Title */}
              <h3
                className="text-[23px] mb-2"
                style={{
                  fontFamily:
                    'var(--fontspringlight, "tt_ramillas_trllight_it"), var(--text-font-family, "Apercu_Medium")',
                  fontStyle: "italic",
                  fontWeight: 300,
                  letterSpacing: "0.02em",
                  lineHeight: "1.25",
                }}
              >
                {item.title}
              </h3>

              {/* Anchor link */}
              <a
                href={item.href}
                className="text-[14px] font-semibold inline-block"
                style={{
                  fontFamily:
                    'var(--text-font-family, "Apercu_Medium"), sans-serif',
                  letterSpacing: "0.01em",
                }}
              >
                {item.linkText}
              </a>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

import { useState, useEffect } from "react";
import { ChevronRight, ChevronLeft, Star, Heart } from "lucide-react";
import NavigationBar from "../../../components/navigationbar.jsx";
import Footer from "../../../components/Footer.jsx";
import OfferPopup from "../../../components/popup.jsx";
import mainPageImage from "../../../assets/drawn-promo.webp";
import scrollimage from "../../../assets/scroll-left-image.webp";
import collab1 from "../../../assets/drawn-collab-1.webp";
import collab2 from "../../../assets/drawn-collab-2.webp";
import collab3 from "../../../assets/drawn-collab-3.webp";
import collab4 from "../../../assets/drawn-collab-4.webp";
import collab5 from "../../../assets/drawn-collab-5.webp";
import collab6 from "../../../assets/drawn-collab-6.webp";
import book111 from "../../../assets/drawn-book-1.webp";
import book211 from "../../../assets/drawn-book-2.webp";
import book311 from "../../../assets/drawn-book-3.webp";
import drawnbook1 from "../../../assets/drawnn-book-1.webp";
import bookd21 from "../../../assets/drawnn-book-2.webp";
import bookd31 from "../../../assets/drawnn-book-3.webp";
import bookd41 from "../../../assets/drawnn-book-4.webp";
import bookd51 from "../../../assets/drawnn-book-5.webp";
import bookd61 from "../../../assets/drawnn-book-6.webp";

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

            <div className="max-w-[1400px] mx-auto px-20 py-3">
                <section className="overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2 h-[640px]">

                        {/* LEFT: IMAGE */}
                        <div className="w-full h-full">
                            <img
                                src={mainPageImage}
                                alt="Odd Giraffe x Starbucks"
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* RIGHT: CONTENT */}
                        <div className="bg-[#fbe645] flex items-center">
                            <div className="px-3 md:px-18 lg:px-19 pt-20 pb-12 lg:pt-28 lg:pb-24 max-w-[480px] mx-auto text-center">
                                <p className="px-3 text-[13px] leading-relaxed font-semibold  mb-8 ">TIME TO DRESS YOUR DESK</p>

                                <h3
                                    className="text-[28px] md:text-[38px] lg:text-[56px] leading-tight mb-6 "
                                    style={{
                                        fontFamily:
                                            'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                                        fontStyle: "italic",
                                        fontWeight: 200,
                                        lineHeight: "1.0",
                                    }}
                                >
                                    Drawn x Odd <br /> Giraffe
                                </h3>

                                <p className="px-3 text-[15px] font-semibold mb-8 leading-[1.45]">
                                    Celebrating prints from Drawn’s joyful womenswear collections, our exclusive collaboration with the Delhi– based independent fashion label brings their delightful designs to your desk!
                                </p>


                               <a href="/drawn1"> <button className="bg-[#111] text-white px-3 py-1.5 text-sm font-light tracking-wide inline-flex items-center gap-2 transition justify-center mx-auto">
                                    Shop collection <span className="text-lg">›</span>
                                </button></a>

                            </div>
                        </div>

                    </div>
                </section>
            </div>


            <section className="py-24 max-w-[1400px] mx-auto px-20 -mt-12">

                <div className="flex items-center justify-between ">
                    <h2
                        className="text-[44px]"
                        style={{
                            fontFamily:
                                'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                            fontStyle: "italic",
                            fontWeight: 300,
                            letterSpacing: "0.01em",
                        }}
                    >
                        Pick your favorite, then personalise with your name
                    </h2>

                    <a
                        href="/drawn1"
                        className="text-sm font-semibold flex items-center gap-1"
                        style={{
                            fontFamily:
                                'var(--text-font-family, "Apercu_Medium"), sans-serif',
                        }}
                    >
                        Explore the collection <span className="text-lg">›</span>
                    </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-0">
                    {[
                        {
                            img: book111,
                            title: "Groove",
                            imageHref: "/drawn1",
                            type: "Notebook",
                            price: "799",
                            old: "999"
                        },
                        {
                            img: book211,
                            title: "Artisan's Palette",
                            imageHref: "/drawn1",
                            soldOut: true,
                            type: "Weekly Desk Planner",
                            price: "799",
                        },
                        {
                            img: book311,
                            title: "Abstract Symphony",
                            imageHref: "/drawn1",
                            type: "List Notepads",
                            soldOut: true,
                            price: "699",
                        },
                    ].map((item, i) => (
                        <div key={i} className="relative text-center -ml-px md:-ml-1 -mr-px md:-mr-1">

                            {/* SOLD OUT badge */}
                            {item.soldOut && (
                                <span className="absolute top-[12px] left-2 z-10 bg-[#7c7fb0] text-white text-[11px] px-2 font-semibold">
                                    SOLD OUT
                                </span>
                            )}

                            {/* Image Wrapper */}
                            <a href={item.imageHref} className="block">
                                <div className="h-[400px] flex items-center justify-center mb-2">
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="h-full w-full object-contain"
                                    />
                                </div>
                            </a>


                            {/* Title */}
                            <h3
                                className="text-[18px] mb-1 font-semibold"
                                style={{
                                    fontFamily:
                                        'var(--text-font-family, "Apercu_Medium"), sans-serif',
                                }}
                            >
                                {item.title}
                            </h3>

                            {/* Type */}
                            <p className="text-[14px] mb-1 text-black/70">
                                {item.type}
                            </p>

                            {/* Price */}
                            <div className="flex justify-center items-center gap-2">
                                <div className="flex justify-center items-center gap-2">
                                    <span className="font-semibold">Rs. {item.price}</span>

                                    {i === 0 && item.old && (
                                        <span className="bg-yellow-300 px-1 line-through text-sm">
                                            Rs. {item.old}
                                        </span>
                                    )}
                                </div>


                            </div>

                        </div>
                    ))}
                </div>


            </section>

            <section className="max-w-[1150px] mx-auto px-20 text-center mb-12 -mt-10">
                {/* Small label */}


                {/* Main editorial text */}
                <h2
                    className="text-[36px] md:text-[42px] lg:text-[48px] mb-8"
                    style={{
                        fontFamily:
                            'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                        fontStyle: "italic",
                        fontWeight: 300,
                        lineHeight: "1.10",
                        letterSpacing: "0.001em"
                    }}
                >
                    Swapping dresses for diaries & notebooks – we're dreaming up a unique fashion accessory for your everyday style with Drawn!
                </h2>

                {/* Footer note */}
                <p
                    className="text-[14px] font-semibold"
                    style={{
                        fontFamily:
                            'var(--text-font-family, "Apercu_Medium"), sans-serif',
                        letterSpacing: "0.01em",
                    }}
                >
                    Drawn’s debut Odd Giraffe Stationery collection combines the laid back elegance and comfort of everyday essentials with the joy of celebrating colour, happiness & art.
                </p>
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
                                    <p className="text-[14px] text-black/70 mb-1">
                                        {item.type}
                                    </p>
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
                            <a href="/drawn1" className="relative block">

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
                                        fontFamily: 'var(--fontspringlight, serif)',
                                    }}
                                >
                                    Shop now
                                </span>

                            </a>
                        </div>
                    </div>


                </div>
            </section>


            <section className="max-w-[1400px] mx-auto px-20 py-16">
                {/* Heading */}
                <h2
                    className="text-left text-[44px] mb-3 text-black"
                    style={{
                        fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), var(--text-font-family, "Apercu_Medium")',
                        fontStyle: 'italic',
                        fontWeight: 300,
                        letterSpacing: "0.02em",
                    }}
                >
                    Discover the collection
                </h2>

<p
                    className="text-left text-[14px] font-medium mb-10"
                    style={{
                        fontFamily:
                            'var(--text-font-family, "Apercu_Medium"), sans-serif',
                        letterSpacing: "0.01em",
                    }}
                >
                    Whether it's jotting down ideas, making doodles, or writing to-dos, these beautiful and functional items are designed to help <br/>you organize your thoughts and add a touch of beauty to your everyday.
                </p>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Card 1 */}
                    <div>
                        <div className="overflow-hidden rounded-xl mb-6">
                            <a href="#">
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
                                fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                                fontStyle: 'italic',
                                fontWeight: 300,
                                letterSpacing: "0.015em",
                                lineHeight: "1.15",
                            }}
                        >
                            A home for your feelings
                        </h3>
<a href="">
                        <p
                            className="text-[13px] mt-1"
                            style={{
                                color: "#000000",
                                fontWeight: 500,
                                letterSpacing: "0.01em",
                                lineHeight: "1.2",
                            }}
                        >
                           Shop Wellness Journals
                        </p></a>

                    </div>

                    {/* Card 2 */}
                    <div>
                        <div className="overflow-hidden rounded-xl mb-6">
                            <a href="#">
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
                                fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                                fontStyle: 'italic',
                                fontWeight: 300,
                                letterSpacing: "0.015em",
                                lineHeight: "1.15",
                            }}
                        >
                            Small steps towards big plans
                        </h3>
                        <a href="">
                        <p
                            className="text-[13px] mt-1"
                            style={{
                                color: "#000000",
                                fontWeight: 500,
                                letterSpacing: "0.01em",
                                lineHeight: "1.2",
                            }}
                        >
                            Shop Undated Daily Planners
                        </p></a>
                    </div>

                    {/* Card 3 */}
                    <div>
                        <div className="overflow-hidden rounded-xl mb-6">
                            <a href="#">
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
                                fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                                fontStyle: 'italic',
                                fontWeight: 300,
                                letterSpacing: "0.015em",
                                lineHeight: "1.15",
                            }}
                        >
                            Elegant Gold Accents
                        </h3>
                        <a href="">
                        <p
                            className="text-[13px] mt-1"
                            style={{
                                color: "#000000",
                                fontWeight: 500,
                                letterSpacing: "0.01em",
                                lineHeight: "1.2",
                            }}
                        >
                            A planner that’s as beautiful as it is practical.
                        </p></a>
                    </div>
                </div>
            </section>

            <section className=" max-w-[1400px] mx-auto px-20 py-20">
                {/* Heading */}
                <h2
                    className="text-[42px] mb-8"
                    style={{
                        fontFamily:
                            'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                        // fontStyle: "italic",
                        fontWeight: 200,
                        lineHeight: "1.2",
                    }}
                >
                    See what our community is sharing.{" "}

                    <span className="font-medium " style={{ fontStyle: 'italic' }}>
                        Follow us @odd.giraffe & @shopdrawn
                    </span>

                </h2>

                {/* Images */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6">
                    <a
                        href="https://www.instagram.com/odd.giraffe"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block cursor-pointer"
                    >
                        <img
                            src={collab4}
                            alt="Odd Giraffe community 1"
                            className="w-full h-[395px] object-cover"
                        />
                    </a>

                    <a
                        href="https://www.instagram.com/odd.giraffe"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block cursor-pointer"
                    >
                        <img
                            src={collab5}
                            alt="Odd Giraffe community 2"
                            className="w-full h-[395px] object-cover"
                        />
                    </a>

                    <a
                        href="https://www.instagram.com/odd.giraffe"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block cursor-pointer"
                    >
                        <img
                            src={collab6}
                            alt="Odd Giraffe community 3"
                            className="w-full h-[395px] object-cover"
                        />
                    </a>
                </div>
            </section>

 <section className="px-20 -mt-10 mb-16">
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
          More desk delights
        </h2>

        {/* Buttons with links and reduced height */}
        <div className="max-w-[1300px] mx-auto flex flex-wrap justify-center gap-x-6 gap-y-6 px-6">
          {[
            { name: "Desk Accessories", link: "/category/photobooks" },
            { name: "Weekly Desk Planners", link: "/category/notebooks" },
            { name: "List Notepads", link: "/category/wellness-journals" },
            { name: "Productivity Planners", link: "/category/2026-planners" },
          ].map((item) => (
            <a
              key={item.name}
              href={item.link}
              className="
    inline-flex items-center
    border border-black
    px-8 py-[10px]
    text-[14px] font-semibold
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

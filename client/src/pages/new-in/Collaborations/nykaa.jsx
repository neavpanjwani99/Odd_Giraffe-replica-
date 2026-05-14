import { useState, useEffect } from "react";
import { ChevronRight, ChevronLeft, Star, Heart } from "lucide-react";
import NavigationBar from "../../../components/navigationbar.jsx";
import Footer from "../../../components/Footer.jsx";
import OfferPopup from "../../../components/popup.jsx";
import mainPageImage from "../../../assets/nykaa-collab.webp";
import collab1 from "../../../assets/nykaa-collab-1.webp";
import collab2 from "../../../assets/nykaa-collab-2.webp";
import collab3 from "../../../assets/nykaa-collab-3.webp";
import collab4 from "../../../assets/nykaa-last-1.webp";
import collab5 from "../../../assets/nykaa-last-2.webp";
import collab6 from "../../../assets/nykaa-last-3.webp";
import book11 from "../../../assets/nykaa-book-1-1.webp";
import book21 from "../../../assets/nykaa-book-1-2.webp";
import book31 from "../../../assets/nykaa-book-1-3.webp";
import book41 from "../../../assets/nykaa-book-1-4.webp";
import book111 from "../../../assets/nykaa-book-1.webp";
import book211 from "../../../assets/nykaa-book-2.webp";
import book311 from "../../../assets/nykaa-book-3.webp";
import book411 from "../../../assets/nykaa-book-4.webp";
import nykaa from "../../../assets/nykaa-main.webp";

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [wishlist, setWishlist] = useState([]);
  const [showSoldOutPopup, setShowSoldOutPopup] = useState(false);
  // Handle wishlist toggle
  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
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
            <div className="bg-[#F59A55] flex items-center">
              <div className="px-3 md:px-18 lg:px-19 py-12 lg:py-24 max-w-[480px] mx-auto text-center">

                <h3
                  className="text-[30px] md:text-[38px] lg:text-[56px] leading-tight mb-6 "
                  style={{
                    fontFamily:
                      'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                    fontStyle: "italic",
                    fontWeight: 200,
                    lineHeight: "1.2",
                  }}
                >
                  Odd Giraffe + <br /> Nykaa
                </h3>

                <p className="px-3 text-[15px] leading-relaxed font-semibold  mb-8">
                  Our latest collaboration with Nykaa is designed to make every part of your wedding story beautifully organized, from mood boards and beauty routines to guest lists and budgets. We’re here to help you elevate every part of your wedding day with the magic of paper.
                </p>

                <a href="/bridal-planners"><button className="bg-[#111] text-white px-3 py-1.5 text-sm font-light tracking-wide inline-flex items-center gap-2 transition justify-center mx-auto">
                  Shop Bridal Planners <span className="text-lg">›</span>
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
            Let’s plan the wedding of the year
          </h2>

          <a
            href="/bridal-planners"
            className="text-sm font-semibold flex items-center gap-1"
            style={{
              fontFamily:
                'var(--text-font-family, "Apercu_Medium"), sans-serif',
            }}
          >
            Shop Bridal Planners <span className="text-lg">›</span>
          </a>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-5">
          {[
            {
              img: book111,
              title: "Odd Giraffe x Nykaa",
              imageHref: "/product/delight",
              type: "Bridal Planner",
              price: "2,499",
              
            },
            {
              img: book211,
              title: "Magical Bloom",
              imageHref: "/product/resolve",
              type: "Bridal Planner",
              price: "2,499",
              
            },
            {
              img: book311,
              title: "Picture Perfect",
              imageHref: "/product/you-and-me-timeless",
              type: "Bridal Planner",
              price: "2,499",
              
            },
            {
              img: book411,
              title: "Tropical Paradise",
              imageHref: "/product/stamps",
              type: "Bridal Planner",
              price: "2,499",
              
            },
          ].map((item, i) => (
            <div key={i} className="relative">

              {/* Image */}
              <div className="mb-5 ">
               <div
  onClick={() => setShowSoldOutPopup(true)}
  className="block cursor-pointer"
>

                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-[380px] object-contain"
                  />
                  </div>
              </div>

              {/* Title */}
              <h3
                className="text-[18px] mb-1 text-center font-semibold"
                style={{
                  fontFamily:
                    'var(--text-font-family, "Apercu_Medium"), sans-serif',
                }}
              >
                {item.title}
              </h3>

              {/* Type */}
              <p className="text-[14px] text-center mb-2 text-black/70">
                {item.type}
              </p>

              {/* Price */}
              <div className="flex justify-center items-center gap-2 mb-6">
                <span className="font-semibold">Rs. {item.price}</span>
                
              </div>

            </div>
          ))}
        </div>

      </section>

<section className="max-w-[1400px] mx-auto px-20 -mt-6">
        {/* Heading */}
        <h2
          className="text-center text-[44px] mb-3 text-black"
          style={{
            fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), var(--text-font-family, "Apercu_Medium")',
            fontStyle: 'italic',
            fontWeight: 300,
            letterSpacing: "0.02em",
          }}
        >
          Designed for your Big Day, organized for every detail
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
                fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                fontStyle: 'italic',
                fontWeight: 300,
                letterSpacing: "0.015em",
                lineHeight: "1.15",
              }}
            >
              All-in-One Bridal Planning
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
              From guest lists to beauty checklists—every detail covered.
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
                fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                fontStyle: 'italic',
                fontWeight: 300,
                letterSpacing: "0.015em",
                lineHeight: "1.15",
              }}
            >
              Designed with the Bride in Mind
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
              Capture each detail and create memories along the way.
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
                fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                fontStyle: 'italic',
                fontWeight: 300,
                letterSpacing: "0.015em",
                lineHeight: "1.15",
              }}
            >
             Elegant Gold Accents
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
              A planner that’s as beautiful as it is practical.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-[1100px] mx-auto px-20 py-20 text-center mb-12 mt-6">
        {/* Small label */}
        <p
          className="text-[14px] mb-5 font-semibold"
          style={{
            fontFamily:
              'var(--text-font-family, "Apercu_Medium"), sans-serif',
            letterSpacing: "0.05em", // reduced
          }}
        >
          Odd Giraffe + Nykaa
        </p>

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
          "From the tiniest details to the grandest <br/>dreams, this planner brings your dream <br/>wedding to life, page by page."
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
          - Saloni, Brand Partnerships, Nykaa
        </p>
      </section>

      <section className="max-w-[1400px] mx-auto px-20 -mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 overflow-hidden ">

          {/* LEFT CONTENT */}
          <div className="bg-[#fbe645] flex  justify-center">
            <div className="px-20 py-10 max-w-[560px] text-center">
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
                Win a limited <br />edition Odd <br />Giraffe + Nykaa<br /> Bridal Planner
              </h2>


              <p
                className="text-[15px] mb-10 text-black/90 leading-relaxed font-medium "
                style={{
                  fontFamily:
                    'var(--text-font-family, "Apercu_Medium"), sans-serif',
                  letterSpacing: "0.03em",
                }}
              >

                Get a chance to win the limited edition Odd Giraffe + Starbucks journal, along with a handy Starbucks sipper — everything you need to spark creativity over your favourite coffee.<br/>
                <br/>
                <span className="font-semibold">How to enter:<br/>
                -Head to our instagram account<br/>
                -Comment why you'd like this notebook<br/>
                -Follow us, tag @odd.giraffe & @mynykaa</span>
              </p>

              <a
                href="https://www.instagram.com/reels/DCYeLZAITJa/"
                className="inline-flex items-center justify-center gap-1
             bg-black/95 text-white
             px-6 py-2
             text-sm font-medium"
                style={{
                  fontFamily:
                    'var(--text-font-family, "Apercu_Medium"), sans-serif', fontSize: '15px'
                }}
              >
                Enter the giveaway  <span className="text-base">›</span>
              </a>

            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <img
              src={nykaa}
              alt="So Positive x Odd Giraffe"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      
<section className="py-24 max-w-[1400px] mx-auto px-20 -mt-10">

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
            Pair it with our wedding & engagement photobooks
          </h2>

          <a
            href="/photobooks"
            className="text-sm font-semibold flex items-center gap-1"
            style={{
              fontFamily:
                'var(--text-font-family, "Apercu_Medium"), sans-serif',
            }}
          >
            Shop Wedding Photobooks <span className="text-lg">›</span>
          </a>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-5">
          {[
            {
              img: book11,
              title: "Timeless",
              imageHref: "/timeless",
              type: "Spiral Notebook",
              price: "1,899",
              old: "2,199",
              defaultColorId: "white",
              colors: [
                { id: "white", hex: "#fffaf2" },
                
              ],
            },
            {
              img: book21,
              title: "Timeless",
              imageHref: "/timeless",
              type: "Wellness Journal",
              price: "1,699",
              old: "1,999",
              defaultColorId: "grey",
              colors: [{id: 'grey', hex: "#e8d8c9"}, 
                {id:'black', hex: '#323031'}],
            },
            {
              img: book31,
              title: "Mr & Mr | Timeless",
              imageHref: "/timeless",
              type: "Medium Photobook",
              price: "1,699",
              old: "1,999",
              defaultColorId: "cream",
              colors: [{ id: "cream", hex: "#fffaf2" }],
            },
            {
              img: book41,
              title: "The Wedding Of | Timeless",
              imageHref: "/timeless",
              type: "Travel Planner",
              price: "1,899",
              old: "2,199",
              soldOut: true,
              defaultColorId: "cream",
              colors: [{ id: "cream", hex: "#fffaf2" }],
            },
          ].map((item, i) => (
            <div key={i} className="relative">
              {/* SOLD OUT badge
              {item.soldOut && (
                <span className="absolute top-[12px] left-2 z-10 bg-[#7c7fb0] text-white text-[11px] px-2 font-semibold">
                  SOLD OUT
                </span>
              )} */}

              {/* Image */}
              <div className="mb-5 ">
                <a href={item.imageHref} className="block cursor-pointer">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-[380px] object-contain"
                  />
                </a>
              </div>

              {/* Title */}
              <h3
                className="text-[18px] mb-1 text-center font-semibold"
                style={{
                  fontFamily:
                    'var(--text-font-family, "Apercu_Medium"), sans-serif',
                }}
              >
                {item.title}
              </h3>

              {/* Type */}
              <p className="text-[14px] text-center mb-2 text-black/70">
                {item.type}
              </p>

              {/* Price */}
              <div className="flex justify-center items-center gap-2 mb-6">
                <span className="font-semibold">Rs. {item.price}</span>
                <span className="bg-yellow-300 px-1 line-through text-sm">
                  Rs. {item.old}
                </span>
              </div>

              <div
                className="mt-2 flex justify-center gap-1"
                style={{ transform: "translateY(-20px)" }}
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

      </section>
      

      <section className=" max-w-[1400px] mx-auto -mt-10 px-20 mb-16">
        {/* Heading */}
        <h2
          className="text-[42px] mb-10"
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
            Follow us @odd.giraffe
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
{showSoldOutPopup && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[999]">
    <div className="bg-white p-8 max-w-sm text-center rounded-xl shadow-xl relative animate-[fadeIn_0.3s_ease-in-out]">

      <button
        onClick={() => setShowSoldOutPopup(false)}
        className="absolute top-3 right-3 text-xl"
      >
        ✕
      </button>

      <h2 className="text-2xl font-bold mb-3">
        Oh no, babe
      </h2>

      <p className="text-[15px] mb-4 leading-relaxed">
        She had her main character moment and sold out.
      </p>

      <p className="text-sm text-black/60 mb-6">
        Leave us a little nudge and we might bring her back
      </p>

      <button
        onClick={() => setShowSoldOutPopup(false)}
        className="bg-black text-white px-6 py-2 rounded-full text-sm hover:scale-105 transition"
      >
        I’ll be back
      </button>
    </div>
  </div>
)}


      <Footer />
    </div>
  );
}

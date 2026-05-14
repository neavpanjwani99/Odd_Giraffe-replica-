import { useState, useEffect } from "react";
import { ChevronRight, ChevronLeft, Star, Heart } from "lucide-react";
import NavigationBar from "../../../components/navigationbar.jsx";
import Footer from "../../../components/Footer.jsx";
import OfferPopup from "../../../components/popup.jsx";
import mainPageImage from "../../../assets/starbucks.webp";
import collab1 from "../../../assets/star-store-image.webp";
import collab2 from "../../../assets/star-store-image-2.webp";
import collab3 from "../../../assets/star-store-image-3.webp";
import collab4 from "../../../assets/community-1.webp";
import collab5 from "../../../assets/community-2.webp";
import collab6 from "../../../assets/community-3.webp";
import book11 from "../../../assets/star-book-1.webp";
import book21 from "../../../assets/star-book-2.webp";
import book31 from "../../../assets/star-book-3.webp";
import book41 from "../../../assets/star-book-4.webp";
import ananya from "../../../assets/store-ad.webp";

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [wishlist, setWishlist] = useState([]);

const sendWhatsAppToSelf = () => {
  const phoneNumber = "917666491809";

  const message = encodeURIComponent(
    "Hey! I am interested in your product.\nPlease share more details."
  );

  const url = `https://wa.me/${phoneNumber}?text=${message}`;
  window.open(url, "_blank");
};
const message = encodeURIComponent(
  `Hey! I am interested in this product:

Garden of Thoughts – 2026 Planner
Price: ₹1,599

Please guide me further.`
);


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
            <div className="bg-[#0b5f3c] flex items-center">
              <div className="px-3 md:px-18 lg:px-19 py-12 lg:py-24 max-w-[520px] mx-auto text-center">

                <h3
                  className="text-[30px] md:text-[38px] lg:text-[56px] leading-tight mb-6 text-white"
                  style={{
                    fontFamily:
                      'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                    fontStyle: "italic",
                    fontWeight: 200,
                    lineHeight: "1.2",
                  }}
                >
                  Odd Giraffe + <br /> Starbucks
                </h3>

                <p className="px-3 text-[15px] leading-relaxed font-semibold text-white/90 mb-8">
                  Celebrate coffee, creativity and a love for pen and paper with Odd
                  Giraffe + Starbucks. Discover our exclusive limited edition notebook
                  for Starbucks Rewards members, available from 1st September 2024 at
                  Starbucks stores near you.
                </p>

               <button
  onClick={sendWhatsAppToSelf}
  className="bg-[#f5f1e8] text-black px-3 py-1.5 text-sm font-light tracking-wide inline-flex items-center gap-2 hover:bg-gray-200 transition justify-center mx-auto"
>
  Sign up <span className="text-lg">›</span>
</button>


              </div>
            </div>

          </div>
        </section>
      </div>

      <section className="max-w-[1100px] mx-auto px-20 py-10 text-center mb-12">
        {/* Small label */}
        <p
          className="text-[12px] mb-5 font-semibold"
          style={{
            fontFamily:
              'var(--text-font-family, "Apercu_Medium"), sans-serif',
            letterSpacing: "0.05em", // reduced
          }}
        >
          WE’RE IN STORES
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
          Whether you're brainstorming, planning your day, or simply doodling
          while you sip your favorite coffee, these notebooks are the perfect
          companion to your Starbucks visit.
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
          Available 1st Sept 2024 in all Starbucks stores nationwide
        </p>
      </section>


      <section className="py-19 max-w-[1400px] mx-auto px-20">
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
          Perfect companion to your Starbucks visit
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Card 1 */}
          <div>
            <div className="overflow-hidden rounded-lg mb-6">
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
              Meet us at the stores!
            </h3>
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
              Handwrite sparks of inspiration
            </h3>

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
              Take notes on the go
            </h3>

          </div>
        </div>
      </section>

      <section className="max-w-[1400px] mx-auto px-20 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 overflow-hidden ">

          {/* LEFT CONTENT */}
          <div className="bg-[#fbe645] flex  justify-center">
            <div className="px-20 py-5 max-w-[560px] text-center">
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
                Win a limited <br />edition Odd <br />Giraffe + <br />Starbucks journal
              </h2>


              <p
                className="text-[15px] mb-10 text-black/90 leading-relaxed font-medium "
                style={{
                  fontFamily:
                    'var(--text-font-family, "Apercu_Medium"), sans-serif',
                  letterSpacing: "0.03em",
                }}
              >

                Get a chance to win the limited edition Odd Giraffe + Starbucks journal, along with a handy Starbucks sipper — everything you need to spark creativity over your favourite coffee.<br /><br />

                How to enter:
                -Head to our instagram account
                -Comment why you'd like this notebook
                -Follow us, tag @odd.giraffe & @starbucksindia
              </p>

              <a
                href="https://www.instagram.com/reels/C_FMGkIo-Ol/"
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
              src={ananya}
              alt="So Positive x Odd Giraffe"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-3 max-w-[1400px] mx-auto text-center -mt-10">
        {/* Small top label */}
        <p
          className="text-[12px] mb-4 tracking-widest font-semibold text-black/80"
          style={{
            fontFamily:
              'var(--text-font-family, "Apercu_Medium"), sans-serif',
          }}
        >
          NOT A MEMBER YET?
        </p>

        {/* Main heading */}
        <h2
          className="text-[45px] mb-8"
          style={{
            fontFamily:
              'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
            fontStyle: "italic",
            fontWeight: 300,
            lineHeight: "1.2",
          }}
        >
          Sign up for <span className="italic">Starbucks Rewards</span>
        </h2>

        {/* Description */}
        <p
          className="max-w-[820px] mx-auto text-[15px] mb-12 leading-snug font-medium text-black/90"
          style={{
            fontFamily:
              'var(--text-font-family, "Apercu_Medium"), sans-serif',
            letterSpacing: "0.01em",
          }}
        >
          This Starbucks Rewards day, get a free* limited edition Odd Giraffe +
          Starbucks notebook, only on 1st September. Not a member yet? Sign up
          by 30th August to make sure you don’t miss out!
        </p>

        {/* CTA Button */}
       <a
  href="https://wa.me/917666491809?text=Hey%21%20I%20want%20to%20sign%20up%20from%20your%20website."
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center justify-center
       bg-black text-white
       px-12 py-3
       text-sm font-semibold tracking-wide"
  style={{
    fontFamily:
      'var(--text-font-family, "Apercu_Medium"), sans-serif',
  }}
>
  SIGN UP
</a>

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
            Discover more desk delights
          </h2>

          <a
            href="/photobooks"
            className="text-sm font-semibold flex items-center gap-1"
            style={{
              fontFamily:
                'var(--text-font-family, "Apercu_Medium"), sans-serif',
            }}
          >
            Shop Notebooks <span className="text-lg">›</span>
          </a>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-5">
          {[
            {
              img: book11,
              title: "Delight",
              imageHref: "/Delight",
              type: "Spiral Notebook",
              price: "899",
              old: "999",
              defaultColorId: "blue",
              colors: [
                { id: "blue", hex: "#84aedc" },
                { id: "peach", hex: "peachpuff" },
                { id: "mint", hex: "#afeeee" },
                { id: "green", hex: "#6b8e23" },
                { id: "lightpink", hex: "#ffb6c1" },
                { id: "lightpurple", hex: "#d4b2d5" },
                { id: "Red", hex: "#ea4e49" },
                { id: "puff", hex: "#ece1cc" },
                { id: "pinkpuff", hex: "#fde0de" },
                { id: "lightblue", hex: "#84aedc" },
                { id: "magenta", hex: "#e43b95" },
                { id: "lightgreen", hex: "#1a9948" },
                { id: "black", hex: "#122434" },
                { id: "darkblue", hex: "#3859a8" },
              ],
            },
            {
              img: book21,
              title: "Resolve",
              imageHref: "/product/resolve",
              type: "Wellness Journal",
              price: "1,599",
              old: "1,799",
              defaultColorId: "",
              colors: [{}],
            },
            {
              img: book31,
              title: "You & Me | Timeless",
              imageHref: "/you",
              type: "Medium Photobook",
              price: "1,699",
              old: "1,999",
              defaultColorId: "cream",
              colors: [{ id: "cream", hex: "#fffaf2" }],
            },
            {
              img: book41,
              title: "Stamps!",
              imageHref: "/product/stamps",
              type: "Travel Planner",
              price: "1,599",
              old: "1,799",
              soldOut: true,
              defaultColorId: "",
              colors: [{}],
            },
          ].map((item, i) => (
            <div key={i} className="relative">
              {/* SOLD OUT badge */}
              {item.soldOut && (
                <span className="absolute top-[12px] left-2 z-10 bg-[#7c7fb0] text-white text-[11px] px-2 font-semibold">
                  SOLD OUT
                </span>
              )}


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

      <section className=" max-w-[1400px] mx-auto px-20 -mt-12 mb-16">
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
     

      <section className="px-20 -mt-4 mb-12 ">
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
            { name: "Travel Planners", link: "/wellness-journals" },
            { name: "Notebooks", link: "/notebooks" },
            { name: "Photobooks", link: "/photobooks" },
            { name: "Wellness Journals", link: "/2026-planners" },
          ].map((item) => (
            <a
              key={item.name}
              href={item.link}
              className="
    inline-flex items-center
    border border-black
    px-8 py-[10px]
    text-[14px] font-medium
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

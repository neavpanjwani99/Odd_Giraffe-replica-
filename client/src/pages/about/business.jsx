import { useState, useEffect, useRef } from "react";
import NavigationBar from "../../components/navigationbar.jsx";
import Footer from "../../components/Footer.jsx";
import OfferPopup from "../../components/popup.jsx";
import collab1 from "../../assets/the-face-shop.avif";
import collab2 from "../../assets/lvmh.avif";
import collab3 from "../../assets/coca-cola.avif";
import collab4 from "../../assets/nestle.avif";
import collab5 from "../../assets/tesco.avif";
import collab6 from "../../assets/inde-wild.avif";
import collab7 from "../../assets/pepsi.avif";
import collab8 from "../../assets/moet.avif";
import collab9 from "../../assets/uniliver.avif";
import collab10 from "../../assets/pizzahut.avif";
import collab11 from "../../assets/hbo.avif";
import collab12 from "../../assets/maxc.avif";
import collab13 from "../../assets/business-1.webp";
import collab14 from "../../assets/business-2.webp";
import collab15 from "../../assets/business-3.jpg";
import diaries from "../../assets/nav-2.webp";
import diaries2 from "../../assets/dairies2.jpg";

export default function HomePage() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const logosRef = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    logosRef.current.forEach((el, i) => {
                        if (!el) return;
                        el.style.animationDelay = `${i * 80}ms`; // stagger
                        el.classList.add("animate-logo");
                    });
                    observer.disconnect();
                }
            },
            { threshold: 0.3 }
        );

        if (logosRef.current[0]) {
            observer.observe(logosRef.current[0]);
        }

        return () => observer.disconnect();
    }, []);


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

            <section className="max-w-[1400px] mx-auto px-20 py-12 text-center bg-white">
                {/* Heading */}
                <h2
                    className="text-[36px] md:text-[42px] lg:text-[58px] mb-8"
                    style={{
                        fontFamily:
                            'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                        //fontStyle: "italic",
                        fontWeight: -500,
                        lineHeight: "1.10",
                        letterSpacing: "0.001em"
                    }}
                >
                    We are open for business
                </h2>

                {/* Description */}
                <p
                    className="text-[14px] font-light mb-6"
                    style={{
                        fontFamily:
                            'var(--text-font-family, "Apercu_Medium"), sans-serif',
                        letterSpacing: "0.02em", wordSpacing: "0.08em", lineHeight: "1.8",
                    }}
                >
                    Bored of bland corporate stationery? Brighten up your desk with our inspiring, design-led<br /> stationery that you can personalize with your name or logo. Perfect for impressing clients,<br /> treating your team, or elevate your events. And hey, if you're planning a big order (like, more <br />than 10 notebooks big), we've got you covered with bulk order discounts! Just fill out our<br /> order enquiry form and we'll help you out
                </p>
                <a
                    href="/so-positive-x-odd-giraffe"
                    className="inline-flex items-center justify-center gap-1
             bg-black/95 text-white 
             px-6 py-3
             text-sm font-semibold"
                    style={{
                        width: "280px",
                        height: "60px",
                        fontFamily:
                            'var(--text-font-family, "Apercu_Medium"), sans-serif',
                        fontSize: "15px",
                    }}
                >
                    Get in touch
                </a>
            </section>

            <section className="max-w-[1100px] mx-auto px-4 sm:px-8 lg:px-20 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3">

                    {/* EVENTS */}
                    <div className="flex flex-col items-center text-center px-4 lg:px-6 md:border-r md:border-black/80">
                        <h3
                            className="text-[28px] mb-6"
                            style={{
                                fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                                fontWeight: 300,
                            }}
                        >
                            Events
                        </h3>
                        <p
                            className="text-[14px] leading-relaxed -mt-5"
                            style={{
                                fontFamily: 'var(--text-font-family, "Apercu_Medium"), sans-serif',
                            }}
                        >
                            The perfect gift for your team events to
                            <br />
                            make it personal and meaningful.
                        </p>
                    </div>

                    {/* GIFTING */}
                    <div className="flex flex-col items-center text-center px-4 lg:px-6 md:border-r md:border-black/80 mt-16 md:mt-0 pb-16">
                        <h3
                            className="text-[28px] mb-6"
                            style={{
                                fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                                fontWeight: 300,
                            }}
                        >
                            Gifting
                        </h3>
                        <p
                            className="text-[14px] leading-relaxed -mt-5"
                            style={{
                                fontFamily: 'var(--text-font-family, "Apercu_Medium"), sans-serif',
                            }}
                        >
                            From corporate annual gifts to promotion
                            <br />
                            and joining kit gifts. Suits them all.
                        </p>
                    </div>

                    {/* BRANDING */}
                    <div className="flex flex-col items-center text-center px-4 lg:px-6 mt-16 md:mt-0">
                        <h3
                            className="text-[28px] mb-6"
                            style={{
                                fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                                fontWeight: 300,
                            }}
                        >
                            Branding
                        </h3>
                        <p
                            className="text-[14px] leading-relaxed -mt-5"
                            style={{
                                fontFamily: 'var(--text-font-family, "Apercu_Medium"), sans-serif',
                            }}
                        >
                            Thoughtful and meaningful gifts to reflect
                            <br />
                            your brand values with your clients and
                            <br />
                            teams alike.
                        </p>
                    </div>

                </div>
            </section>

            <section className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-20 py-11">
                {/* Heading */}
                <h2
                    className="text-center text-[34px] md:text-[40px] lg:text-[48px] mb-12"
                    style={{
                        fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                        fontWeight: 50,
                    }}
                >
                    Brands we’ve worked with
                </h2>

                {/* LOGOS GRID */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-x-2 gap-y-16 items-center justify-items-center">

                    {/* Row 1 */}
                    <img src={collab1} ref={(el) => (logosRef.current[0] = el)} alt="The Face Shop" className="h-12 object-contain" />
                    <img src={collab2} ref={(el) => (logosRef.current[1] = el)} alt="LVMH" className="h-10 object-contain" />
                    <img src={collab3} ref={(el) => (logosRef.current[2] = el)} alt="Coca Cola" className="h-12 object-contain" />
                    <img src={collab4} ref={(el) => (logosRef.current[3] = el)} alt="Nestle" className="h-10 object-contain" />
                    <img src={collab5} ref={(el) => (logosRef.current[4] = el)} alt="Tesco" className="h-10 object-contain" />
                    <img src={collab6} ref={(el) => (logosRef.current[5] = el)} alt="Inde Wild" className="h-6 object-contain" />

                    {/* Row 2 */}
                    <img src={collab7} ref={(el) => (logosRef.current[6] = el)} alt="Pepsi" className="h-10 object-contain" />
                    <img src={collab8} ref={(el) => (logosRef.current[7] = el)} alt="Moët & Chandon" className="h-12 object-contain" />
                    <img src={collab9} ref={(el) => (logosRef.current[8] = el)} alt="Unilever" className="h-14 object-contain" />
                    <img src={collab10} ref={(el) => (logosRef.current[9] = el)} alt="Pizza Hut" className="h-16 object-contain" />
                    <img src={collab11} ref={(el) => (logosRef.current[10] = el)} alt="HBO" className="h-10 object-contain" />
                    <img src={collab12} ref={(el) => (logosRef.current[11] = el)} alt="Max Ventures" className="h-10 object-contain" />

                </div>
            </section>

            <section className=" max-w-[1400px] mx-auto px-20 py-8">
                {/* Heading */}
                <h2
                    className="text-center text-[44px] mb-6 text-black"
                    style={{
                        fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), var(--text-font-family, "Apercu_Medium")',
                        fontStyle: 'italic',
                        fontWeight: 300,
                        letterSpacing: "0.02em",
                    }}
                >
                    Our products are for you to customise
                </h2>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {/* Card 1 */}
                    <div>
                        <div className="overflow-hidden rounded-lg mb-6">
                            <a href="">
                                <img
                                    src={collab13}
                                    alt="Created with Ananya Panday"
                                    className="w-full h-[420px] object-cover"
                                />
                            </a>
                        </div>

                        <h3
                            className="text-[26px] mb-6 -mt-3"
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

                        <p
              className="text-[13px] mt-1"
              style={{
                color: "#000000",
                fontWeight: 500,
                letterSpacing: "0.01em",
                lineHeight: "1.2",
              }}
            >
              Add your logo and customise it for a special gift to your team and clients alike.
            </p>
                    </div>

                    {/* Card 2 */}
                    <div>
                        <div className="overflow-hidden rounded-xl mb-6">
                            <a href="">
                                <img
                                    src={collab14}
                                    alt="Starbucks x Odd Giraffe"
                                    className="w-full h-[420px] object-cover cursor-pointer"

                                />
                            </a>
                        </div>

                        <h3
                            className="text-[26px] mb-6 -mt-3"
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
                            <p
              className="text-[13px] mt-1"
              style={{
                color: "#000000",
                fontWeight: 500,
                letterSpacing: "0.01em",
                lineHeight: "1.2",
              }}
            >
              Make it truly special and personalised by adding their name on the cover
            </p>
                    </div>

                    {/* Card 3 */}
                    <div>
                        <div className="overflow-hidden rounded-xl mb-6">
                            <a href="">
                                <img
                                    src={collab15}
                                    alt="Nykaa x Odd Giraffe"
                                    className="w-full h-[420px] object-cover"
                                />
                            </a>
                        </div>

                        <h3
                            className="text-[26px] mb-6 -mt-3"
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

                        <p
              className="text-[13px] mt-1"
              style={{
                color: "#000000",
                fontWeight: 500,
                letterSpacing: "0.01em",
                lineHeight: "1.2",
              }}
            >
              We've got you covered with bulk order discounts! Minimum quantities required are as less as 10.
            </p>

                    </div>
                </div>
            </section>

<section className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-20 py-6">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">

    {/* LEFT — BRANDED PLANNERS */}
    <div>
      <div className="overflow-hidden mb-6">
        <img
          src={diaries2}
          alt="Branded Planners"
          className="w-full h-[420px] object-cover"
        />
      </div>

      <h3
        className="text-[28px] mb-3"
        style={{
          fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
          fontWeight: 300,
        }}
      >
        Branded Planners
      </h3>

      <p
        className="text-[14px]"
        style={{
          fontFamily:
            'var(--text-font-family, "Apercu_Medium"), sans-serif',
          lineHeight: "1.6",
        }}
      >
        The perfect gift for your teams and clients.
      </p>
    </div>

    {/* RIGHT — BRANDED JOURNALS */}
    <div>
      <div className="overflow-hidden mb-6">
        <img
          src={diaries}
          alt="Branded Journals"
          className="w-full h-[420px] object-cover"
        />
      </div>

      <h3
        className="text-[28px] mb-3"
        style={{
          fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
          fontWeight: 300,
        }}
      >
        Branded Journals
      </h3>

      <p
        className="text-[14px]"
        style={{
          fontFamily:
            'var(--text-font-family, "Apercu_Medium"), sans-serif',
          lineHeight: "1.6",
        }}
      >
        Boost your team&apos;s productivity with tailor-made planners made just for you!
      </p>
    </div>

  </div>
</section>

<section className="max-w-[1400px] mx-auto flex flex-col px-20 mb-20">
  {/* Heading */}
  <h1
    className="text-[42px] mb-12 text-center"
    style={{
      fontFamily:
        'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
      fontWeight: 200,
      lineHeight: "1.2",
    }}
  >
    Contact Us
  </h1>

  {/* Form Wrapper */}
  <div className="flex justify-center">
    <div className="w-full max-w-[465px]">

      {/* NAME */}
      <div className="relative mb-4">
        <input
          type="text"
          required
          className="
            peer
            w-full
            border border-black/40
            px-4 pt-6 pb-2
            text-[14px]
            bg-white
            focus:outline-none
            transition-all
            focus:border-[2px]
          "
        />
        <label
          className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            px-1
            text-[14px]
            text-black/50
            bg-white
            pointer-events-none
            transition-all duration-200 ease-out

            peer-focus:top-1
            peer-focus:text-[11px]
            peer-focus:text-black

            peer-valid:top-1
            peer-valid:text-[11px]
          "
        >
          Name
        </label>
      </div>

      {/* EMAIL */}
      <div className="relative mb-4">
        <input
          type="email"
          required
          className="
            peer
            w-full
            border border-black/40
            px-4 pt-6 pb-2
            text-[14px]
            bg-white
            focus:outline-none
            transition-all
            focus:border-[2px]
          "
        />
        <label
          className="
            absolute
            left-4
            top-1/2
            -translate-y-1/2
            px-1
            text-[14px]
            text-black/50
            bg-white
            pointer-events-none
            transition-all duration-200 ease-out

            peer-focus:top-1
            peer-focus:text-[11px]
            peer-focus:text-black

            peer-valid:top-1
            peer-valid:text-[11px]
          "
        >
          E-mail
        </label>
      </div>

      {/* MESSAGE */}
      <div className="relative mb-8">
        <textarea
          required
          rows={4}
          className="
            peer
            w-full
            border border-black/40
            px-4 pt-6 pb-2
            text-[14px]
            bg-white
            resize-none
            focus:outline-none
            transition-all
            focus:border-[2px]
          "
        />
        <label
          className="
            absolute
            left-4
            top-6
            px-1
            text-[14px]
            text-black/50
            bg-white
            pointer-events-none
            transition-all duration-200 ease-out

            peer-focus:top-1
            peer-focus:text-[11px]
            peer-focus:text-black

            peer-valid:top-1
            peer-valid:text-[11px]
          "
        >
          Message
        </label>
      </div>

      {/* SUBMIT BUTTON */}
      <button
        className="w-full bg-black text-white py-3 text-[14px] tracking-widest font-medium"
      >
        Submit
      </button>
    </div>
  </div>
</section>

<section className="px-20 -mt-8 mb-16">
                {/* Heading */}
                <h2
                    className="text-center text-[13px] mb-5 text-black tracking-widest font-semibold"
                    style={{
                        fontFamily: 'var(--text-font-family, "Apercu_Medium"), sans-serif',
                    }}
                >
                    OTHER HELPFUL LINKS
                </h2>

                {/* Buttons */}
                <div className="max-w-[1200px] mx-auto flex flex-wrap justify-center gap-4">
                    {[
                        { name: "Contact Us", link: "/contact" },
                        { name: "Sustainability", link: "/sustainability" },
                        { name: "FAQs", link: "/faqs" },
                        { name: "Shipping", link: "/shipping" },
                    ].map((item) => (
                        <a
                            key={item.name}
                            href={item.link}
                            className="
          bg-[#eef3f3]
          text-black
          px-6 py-2
          text-[13px]
          font-semibold
          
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

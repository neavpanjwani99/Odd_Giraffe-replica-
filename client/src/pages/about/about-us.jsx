import { useState, useEffect, useRef } from "react";
import { ChevronRight, ChevronLeft, Star, Heart } from "lucide-react";
import NavigationBar from "../../components/navigationbar.jsx";
import Footer from "../../components/Footer.jsx";
import OfferPopup from "../../components/popup.jsx";
import collab1 from "../../assets/aboutus1.jpg";
import collab2 from "../../assets/aboutus2.webp";
import collab3 from "../../assets/aboutus3.jpg";
import mainimage from "../../assets/aboutmainimage.webp";

export default function HomePage() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const imageRef = useRef(null);
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add(
                        "animate-[fadeInUp_1s_ease-out_forwards]"
                    );
                    observer.unobserve(entry.target); // run once
                }
            },
            {
                threshold: 0.3,
            }
        );

        if (imageRef.current) {
            observer.observe(imageRef.current);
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
                    Hello, paper person
                </h2>

                {/* Description */}
                <p
                    className="text-[14px] font-light "
                    style={{
                        fontFamily:
                            'var(--text-font-family, "Apercu_Medium"), sans-serif',
                        letterSpacing: "0.02em", wordSpacing: "0.08em", lineHeight: "1.8",
                    }}
                >
                    For the past four years, we&apos;ve been designing stationery that evokes
                    wonder and sparks <br />imagination. Every Odd Giraffe creation is an invitation
                    to embark on a new journey, a chance <br />to discover the limitless potential of
                    an empty page.
                </p>
            </section>

            <section className="max-w-[1400px] mx-auto px-20 py-16">
                {/* Heading */}
                <h2
                    className="text-left text-[35px] mb-12 text-black"
                    style={{
                        fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), var(--text-font-family, "Apercu_Medium")',
                        fontStyle: 'italic',
                        fontWeight: 300,
                    }}
                >
                    Every blank page tells it's own story
                </h2>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Card 1 */}
                    <div>
                        <div className="overflow-hidden mb-6">
                            <a href="#">
                                <img
                                    src={collab1}
                                    alt="Created with Ananya Panday"
                                    className="w-full h-[400px] object-cover"
                                />
                            </a>
                        </div>

                        <h3
                            className="text-[26px] mb-8 -mt-3 "
                            style={{
                                fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                                fontStyle: 'italic',
                                fontWeight: 300,
                                letterSpacing: "0.015em",
                                lineHeight: "1.15",

                            }}
                        >
                            Designs to make it truly yours
                        </h3>
                        <a href="">
                            <p
                                className="text-[13px] mt-1 text-grey-700"
                                style={{
                                    //color: "#000000",
                                    fontWeight: 50,
                                    letterSpacing: "0.01em",
                                    lineHeight: "1.35",
                                }}
                            >
                                Our collection is a whimsical assortment of designs, waiting for you to add your own personal magic. With our personalisation options, you can make each piece as wonderful as you like. Let your imagination run wild and create a stationery that's as unique as you are!
                            </p></a>

                    </div>

                    {/* Card 2 */}
                    <div>
                        <div className="overflow-hidden  mb-6">
                            <a href="#">
                                <img
                                    src={collab2}
                                    alt="Starbucks x Odd Giraffe"
                                    className="w-full h-[400px] object-cover cursor-pointer"

                                />
                            </a>
                        </div>

                        <h3
                            className="text-[26px] mb-8 -mt-3"
                            style={{
                                fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                                fontStyle: 'italic',
                                fontWeight: 50,
                                letterSpacing: "0.015em",
                                lineHeight: "1.35",
                            }}
                        >
                            Our artist friends
                        </h3>
                        <a href="">
                            <p
                                className="text-[13px] mt-1 text-grey-700"
                                style={{
                                    //color: "#000000",
                                    fontWeight: 500,
                                    letterSpacing: "0.01em",
                                    lineHeight: "1.2",
                                }}
                            >
                                We've got some seriously talented friends! In addition to our in-house collections, we team up with a crew of brilliant artists and brands. They're all fellow paper enthusiasts with a flair for creativity, and they sprinkle their own special brand of magic onto our stationery.
                            </p></a>
                    </div>

                    {/* Card 3 */}
                    <div>
                        <div className="overflow-hidden  mb-6">
                            <a href="#">
                                <img
                                    src={collab3}
                                    alt="Nykaa x Odd Giraffe"
                                    className="w-full h-[400px] object-cover"
                                />
                            </a>
                        </div>

                        <h3
                            className="text-[26px] mb-8 -mt-3"
                            style={{
                                fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                                fontStyle: 'italic',
                                fontWeight: 300,
                                letterSpacing: "0.015em",
                                lineHeight: "1.15",
                            }}
                        >
                            Sustainability
                        </h3>
                        <a href="">
                            <p
                                className="text-[13px] mt-1 text-grey-700"
                                style={{
                                    //color: "#000000",
                                    fontWeight: 50,
                                    letterSpacing: "0.01em",
                                    lineHeight: "1.2",
                                }}
                            >
                                We're committed to minimizing our impact on the environment. By creating made-to-order products, we're reducing waste and cutting down on carbon emissions. We've also made a conscious effort to use sustainably sourced paper and recyclable packaging materials. But we're not stopping there - we're always exploring new ways to do better and reduce our ecological footprint.
                            </p></a>
                    </div>
                </div>
            </section>

            <div className="max-w-[1400px] mx-auto px-20 py-20">
                <section className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden">

                    {/* LEFT — IMAGE */}
                    <div ref={imageRef} className="w-full h-[580px] lg:h-[650px] opacity-0 ">
                        <img
                            src={mainimage}
                            alt="Planner on desk"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* RIGHT — TEXT BLOCK */}
                    <div className="bg-[#eaf6f3] flex items-center">
                        <div className="max-w-[520px] mx-auto px-12 text-center">
                            <h2
                                className="text-[34px] md:text-[42px] lg:text-[48px] leading-snug"
                                style={{
                                    fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                                    fontStyle: 'italic',
                                    fontWeight: 300,
                                    letterSpacing: "0.015em",
                                    lineHeight: "1.15",
                                }}
                            >
                                Infinite possibilities
                                <br />
                                of a blank page
                            </h2>
                        </div>
                    </div>

                </section>
            </div>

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

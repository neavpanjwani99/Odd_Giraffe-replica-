import { useState, useEffect } from "react";
import { ChevronRight, ChevronLeft, Star, Heart } from "lucide-react";
import NavigationBar from "../../components/navigationbar.jsx";
import Footer from "../../components/Footer.jsx";
import OfferPopup from "../../components/popup.jsx";
import collab1 from "../../assets/designer1.webp";
import collab2 from "../../assets/designer2.webp";
import collab3 from "../../assets/designer3.webp";
import collab4 from "../../assets/designer4.webp";
import collab5 from "../../assets/designer5.jpg";
import collab6 from "../../assets/designer6.jpg";
import collab7 from "../../assets/designer7.webp";
import collab8 from "../../assets/designer8.jpg";
import collab9 from "../../assets/designer9.webp";
import collab10 from "../../assets/designer10.webp";

export default function HomePage() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const designers = [
        {
            name: "Becki Sinclair",
            role: "Illustrator",
            location: "Melbourne, Australia",
            desc:
                "Becki Sinclair is an illustrator, hand-letterer and designer based in Melbourne, Australia! She loves creating work that’s colourful, motivational, inclusive and educational.",
            handle: "@thegoodtypeco",
            img: collab1,
        },
        {
            name: "Tanya Timble",
            role: "Illustrator",
            location: "Jaipur, India",
            desc:
                "Tanya is a freelance illustrator based out of Jaipur. Her art is heavily inspired by old family photos, travel and lots of indian architecture.",
            handle: "@tanya.timble",
            img: collab2,
        },
        {
            name: "Alison Jansen",
            role: "Surface Designer",
            location: "California, USA",
            desc:
                "Alison is a southern California based surface designer with midwest roots. Her art is inspired by the sunny endless summers, a plethora of plants, and the laid back vibe of the west coast. Her designs have bloomed on everything from apparel to home goods, always carrying with them her signature style of expressive florals, vibrant unique colors and a bit of whimsical imperfection.",
            handle: "@alisonjanssen_studio",
            img: collab3,
        },
        {
            name: "Sriya Singh",
            role: "Illustrator",
            location: "Bangalore, India",
            desc:
                "Sriya is a self-taught illustrator. Born in Chattisgarh & brought up in Kolkata, Sriya moved to Bangalore in 2018 to pursue this full-time and has been working professionally ever since. She loves story-telling through her illustrations and playing around with colors. She tries to evoke a sense of curiosity & calmness through her illustrations.",
            handle: "@sriyart",
            img: collab4,
        },

        {
            name: "Sakina Saïdi",
            role: "Illustrator",
            location: "London, UK",
            desc:
                "Sakina Saidi is a French-Moroccan artist based in London. Her work tells stories on how she sees the world, in a cheerful and motivational tone. She believes in bringing people together through love and positive values.",
            handle: "@heyimsakina",
            img: collab5,
        },
        {
            name: "Caroline Pivovar",
            role: "Illustrator",
            location: "Charlottesville, USA",
            desc:
                "Oh So Graceful is a passion project from graphic designer and illustrator,Caroline Pivovar. Oh So Graceful focuses on vibrant color, mental health awareness, inclusivity and a safe space for people to find words that speak to them - wherever they are at in that moment.",
            handle: "@ohsograceful",
            img: collab6,
        },
        {
            name: "Seema Surana",
            role: "Illustrator",
            location: "Bangalore, India",
            desc:
                "Seema Surana is an illustrator and graphic designer from Bangalore. Her illustrations bring out her own personal style where she uses warm and vivid tones that seem grounded, realistic, and full of charm. They come to life with artful textures and flowy lines that lead to work that's full of fun and fantasy.",
            handle: "@seemaaa_s",
            img: collab7,
        },
        {
            name: "Darrian Warach",
            role: "Illustrator",
            location: "New York, USA",
            desc:
                "Darrian Warach is a multidisciplinary designer who enjoys creating the things that make people smile. When she’s not working her 9 - 5 as a design manager, she enjoys doodling & reading. She opened an Etsy shop on April 17th, 2021 called “MiscByDarrian” where she sells stationery products & other fun bits and bobs.",
            handle: "@miscbydarrian",
            img: collab8,
        },
        {
            name: "Naina Lamba",
            role: "Print Designer",
            location: "Delhi, India",
            desc:
                "Naina is a print designer. She loves to play with colours and patterns her inspiration comes from travel. She’s obsessed with the tropics, and when she isn’t traveling- she spends most of her time in a little tropical bubble that she’s created, that is, her design studio.",
            handle: "@nainalambatextiles",
            img: collab9,
        },
        {
            name: "Laura Valdés González",
            role: "Illustrator",
            location: "Monterrey, Mexico",
            desc:
                "Laura Valdés is a Visual Communication Designer and Illustrator from Cuba based in Northern Mexico.Her work as a freelance digital illustrator is driven by experimentation with colors,proportions and the correlation between shapes and lines.",
            handle: "@living.in.patterns",
            img: collab10,
        },
        

    ];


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
                    Our Dream Design Team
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
                    Our family of design partners is simply lovely! From talented illustrators to innovative stylists <br /> and more, we've teamed up with creative minds from all corners of the world. We're <br />constantly inspired by the unique perspectives they bring to the table and cherish every <br />collaboration. At Odd Giraffe, we're all about supporting and nurturing our design community <br />to create stunning products together.
                </p>
            </section>

            <section className="max-w-[1400px] mx-auto px-20 mb-24">
                {/* Heading */}
                <h2
                    className="text-center text-[42px] mb-12"
                    style={{
                        fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                        fontWeight: 50,fontStyle: 'italic',
                    }}
                >
                    All Designers
                </h2>

                {/* GRID → 4 columns × 3 rows */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10">
                    {designers.map((d, i) => (
                        <div key={i} className="text-center">
                            {/* IMAGE */}
                            <div className="mb-6">
                                <img
                                    src={d.img}
                                    alt={d.name}
                                    className="w-full h-[420px] object-cover "
                                />
                            </div>

                            {/* NAME */}
                            <h3
                                className="text-[22px] mb-2"
                                style={{
                                    fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                                    fontWeight: 300,
                                }}
                            >
                                {d.name}
                            </h3>

                            {/* ROLE */}
                            <p className="text-[14px] font-semibold mb-4">
                                {d.role} | {d.location}
                            </p>

                            {/* DESCRIPTION */}
                            <p className="text-[13px] leading-relaxed text-black/80 mb-4 px-2">
                                {d.desc}
                            </p>

                            {/* HANDLE */}
                            <p className="text-[13px] font-semibold">{d.handle}</p>
                        </div>
                    ))}
                </div>
            </section>


            <Footer />
        </div>
    );
}

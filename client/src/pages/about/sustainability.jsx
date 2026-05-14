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
import collab13 from "../../assets/sus1.webp";
import collab14 from "../../assets/sus2.jpg";
import collab15 from "../../assets/sus3.webp";
import diaries from "../../assets/nav-2.webp";
import diaries2 from "../../assets/dairies2.jpg";
import API from "../../api/axios";

export default function HomePage() {
    const [currentSlide, setCurrentSlide] = useState(0);
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [message, setMessage] = useState("");
const [responseMsg, setResponseMsg] = useState("");
const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await API.post("/contact", {
      name,
      email,
      message,
    });

    setResponseMsg(res.data.message);

    setName("");
    setEmail("");
    setMessage("");

  } catch (err) {
    setResponseMsg("Something went wrong. Please try again.");
  }
};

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
                    Sustainability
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
                    Since the very beginning, we’ve been conscious about our impact on the planet. We are <br/>constantly improving ourselves to lessen our footprint in order to build a completely <br/> sustainable company.
                </p>
                
            </section>

            <section className=" max-w-[1400px] mx-auto px-20 py-8">
                {/* Heading */}
                <h2
                    className="text-left text-[35px] mb-16 text-black"
                    style={{
                        fontFamily: 'var(--fontspringlight, "tt_ramillas_trllight_it"), var(--text-font-family, "Apercu_Medium")',
                        fontStyle: 'italic',
                        fontWeight: 300,
                        letterSpacing: "0.02em",
                    }}
                >
                    Sustainability means creating a world<br/> where the environment doesn't need <br/>protection in the future.
                </h2>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                    {/* Card 1 */}
                    <div>
                        <div className="overflow-hidden mb-6">
                            <a href="">
                                <img
                                    src={collab13}
                                    alt="Created with Ananya Panday"
                                    className="w-full h-[380px] object-cover"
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
                            Made just for you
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
                            At Odd Giraffe, we believe in creating products that are tailored to your needs. That's why we produce most of our items on a made-to-order basis, which means less stock and fewer returns. This approach also allows us to customize each product to your liking, resulting in personalized Odd Giraffe products that's uniquely yours. Plus, it helps us minimize waste and reduce our environmental impact.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div>
                        <div className="overflow-hidden mb-6">
                            <a href="">
                                <img
                                    src={collab14}
                                    alt="Starbucks x Odd Giraffe"
                                    className="w-full h-[380px] object-cover cursor-pointer"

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
                           Sustainably sourced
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
                            Almost all of our paper is FSC certified or wood-free. We are constantly working to replace wood-free paper and make sure we work only with suppliers who deal with
forests that comply with the highest social and environmental standards.
                        </p>
                    </div>

                    {/* Card 3 */}
                    <div>
                        <div className="overflow-hidden mb-6">
                            <a href="">
                                <img
                                    src={collab15}
                                    alt="Nykaa x Odd Giraffe"
                                    className="w-full h-[380px] object-cover"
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
                            Paper packaging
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
                            All our products are delivered either in 100% biodegradable boxes made from recycled materials or paper mailers which can be reused and recycled as well. Currently, we are still working to eliminate plastic from the primary packaging for our products as we look to make our packaging 100% plastic-free.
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
<form onSubmit={handleSubmit}>
  <div className="flex justify-center">
    <div className="w-full max-w-[465px]">

      {/* NAME */}
      <div className="relative mb-4">
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="peer w-full border border-black/40 px-4 pt-6 pb-2 text-[14px] bg-white focus:outline-none transition-all focus:border-[2px]"
        />
        <label className="absolute left-4 top-1/2 -translate-y-1/2 px-1 text-[14px] text-black/50 bg-white pointer-events-none transition-all duration-200 ease-out peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-black peer-valid:top-1 peer-valid:text-[11px]">
          Name
        </label>
      </div>

      {/* EMAIL */}
      <div className="relative mb-4">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="peer w-full border border-black/40 px-4 pt-6 pb-2 text-[14px] bg-white focus:outline-none transition-all focus:border-[2px]"
        />
        <label className="absolute left-4 top-1/2 -translate-y-1/2 px-1 text-[14px] text-black/50 bg-white pointer-events-none transition-all duration-200 ease-out peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-black peer-valid:top-1 peer-valid:text-[11px]">
          E-mail
        </label>
      </div>

      {/* MESSAGE */}
      <div className="relative mb-8">
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="peer w-full border border-black/40 px-4 pt-6 pb-2 text-[14px] bg-white resize-none focus:outline-none transition-all focus:border-[2px]"
        />
        <label className="absolute left-4 top-6 px-1 text-[14px] text-black/50 bg-white pointer-events-none transition-all duration-200 ease-out peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-black peer-valid:top-1 peer-valid:text-[11px]">
          Message
        </label>
      </div>

      {/* SUBMIT BUTTON */}
      <button
        type="submit"
        className="w-full bg-black text-white py-3 text-[14px] tracking-widest font-medium"
      >
        Submit
      </button>

    </div>
  </div>
</form>

{responseMsg && (
  <p className="text-green-600 text-sm mb-4 text-center mt-4">
    {responseMsg}
  </p>
)}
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

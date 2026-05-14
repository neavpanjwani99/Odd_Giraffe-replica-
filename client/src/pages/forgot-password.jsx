import { useState, useEffect } from "react";
import { ChevronRight, ChevronLeft, Star, Heart } from "lucide-react";
import NavigationBar from "../components/navigationbar.jsx";
import Footer from "../components/Footer.jsx";
import OfferPopup from "../components/popup.jsx";
import API from "../api/axios";
export default function HomePage() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            const res = await API.post("/auth/forgot-password", { email });
            setMessage(res.data.message);
        } catch (err) {
            setMessage("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };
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

            <section className="max-w-[1400px] mx-auto px-20 mb-24">
                {/* Heading */}
                <h1
                    className="text-[42px] mb-6"
                    style={{
                        fontFamily:
                            'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
                        fontStyle: "italic",
                        fontWeight: 200,
                        lineHeight: "1.1",
                    }}
                >
                    Recover password
                </h1>

                {/* Sub text */}
                <p className="mb-16 text-[14px]">
                    Please enter your e-mail:
                </p>


                <div className="flex-1 flex flex-col items-center -mt-6">


                    {/* Form */}
                    <form onSubmit={handleSubmit} className="w-full max-w-[465px]">

                        {/* Email */}
                        <div className="relative mb-3">
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="
        peer
        w-full
        border border-black/40
        px-5 pt-4 pb-3
        text-[15px]
        focus:outline-none
        bg-white
        transition-all duration-200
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
        text-[15px]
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

                        {/* Success Message */}
                        {message && (
                            <p className="text-green-600 text-sm mb-4">
                                {message}
                            </p>
                        )}

                        {/* Recover Button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-black text-white py-4 mb-6 text-[14px] tracking-widest font-medium mt-4 disabled:opacity-50"
                        >
                            {loading ? "Sending..." : "Recover"}
                        </button>

                        {/* Footer text */}
                        <p className="text-center text-[14px] text-black/80">
                            Remember your password?{" "}
                            <a href="/login">
                                Back to login
                            </a>
                        </p>

                    </form>
                </div>
            </section>
            <Footer />
        </div>
    );
}

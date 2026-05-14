import { ChevronRight, ChevronDown, Globe, Instagram, Facebook } from "lucide-react";
import { useState } from "react";
import heart from "../assets/heart.png";
import footerLogo from "../assets/image.png";
import API from "../api/axios";

export default function Footer() {
    const [isCurrencyOpen, setIsCurrencyOpen] = useState(false);
    const [selectedCurrency, setSelectedCurrency] = useState("India (INR ₹)");
    const [email, setEmail] = useState("");
    const [isEmailFocused, setIsEmailFocused] = useState(false);
    const [newsletterMessage, setNewsletterMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const handleNewsletterSubmit = async () => {
        if (!email) return;

        try {
            setLoading(true);

            const res = await API.post("/newsletter/subscribe", {
                email,
            });

            setNewsletterMessage(res.data.message);
            setEmail("");

        } catch (err) {
            setNewsletterMessage("Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    const currencies = [
        "France (INR ₹)",
        "French Guiana (INR ₹)",
        "French Polynesia (INR ₹)",
        "French Southern Territories (INR ₹)",
        "Gabon (INR ₹)",
        "Gambia (INR ₹)",
        "Georgia (INR ₹)",
        "Germany (INR ₹)",
        "Ghana (INR ₹)",
        "Gibraltar (INR ₹)",
        "Greece (INR ₹)",
        "Greenland (INR ₹)",
        "Grenada (INR ₹)",
        "Guadeloupe (INR ₹)",
        "India (INR ₹)"
    ];

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
    };

    return (
        <footer className="bg-[rgb(251,230,69)] text-black font-[Apercu_Medium]">
            <div className="max-w-[1300px] mx-auto px-3 py-8 ">

                {/* TOP BAR - Logo + Currency Dropdown */}
                <div className="flex justify-between items-start mb-[80px] mt-6">
                    {/* LOGO SECTION */}
                    <div className="flex items-start gap-4">
                        {/* HEART */}
                        <img
                            src={heart}
                            alt="Heart"
                            className="h-10 w-auto mt-1"
                        />

                        {/* LOGO + TAGLINE */}
                        <div className="flex flex-col">
                            <img
                                src={footerLogo}
                                alt="Odd Giraffe"
                                className="h-8 w-auto -mt-1"
                            />
                            <span className="text-sm font-semibold mt-1">
                                Feel Your Best
                            </span>
                        </div>
                    </div>

                    {/* CURRENCY DROPDOWN */}
                    <div className="relative">
                        <button
                            onClick={() => setIsCurrencyOpen(!isCurrencyOpen)}
                            className="flex items-center gap-2 px-4 py-2 bg-transparent hover:opacity-80 transition-opacity duration-300"
                        >
                            <Globe size={16} />
                            <span className="text-sm font-medium">{selectedCurrency}</span>
                            <ChevronDown
                                size={16}
                                className={`transform transition-transform duration-300 ${isCurrencyOpen ? 'rotate-180' : ''}`}
                            />
                        </button>

                        {/* DROPDOWN MENU */}
                        {isCurrencyOpen && (
                            <div className="absolute right-0 mt-2 w-64 bg-white shadow-xl z-50 max-h-80 overflow-y-auto">
                                <div className="p-2">
                                    <div className="text-xs font-bold uppercase text-gray-500 px-3 py-2">
                                        Select Country/Region
                                    </div>
                                    {currencies.map((currency, index) => (
                                        <button
                                            key={index}
                                            onClick={() => {
                                                setSelectedCurrency(currency);
                                                setIsCurrencyOpen(false);
                                            }}
                                            className={`w-full text-left px-3 py-3 text-sm hover:bg-yellow-100 transition-colors flex justify-between items-center ${selectedCurrency === currency
                                                    ? 'bg-yellow-200 font-semibold'
                                                    : ''
                                                }`}
                                        >
                                            <span>{currency}</span>
                                            {selectedCurrency === currency && (
                                                <div className="w-2 h-2 bg-black rounded-full"></div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* MAIN CONTENT SECTION - Reduced spacing */}
                <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-16">

                    {/* EMAIL SECTION */}
                    <div className="lg:w-1/2">
                        <h4 className="text-[11px] font-bold uppercase tracking-wide mb-3">
                            WE ALSO MAKE EMAILS.
                        </h4>

                        <p className="text-sm mb-6">
                            Receive email updates on stuff you'll probably want to know about, including products, launches and events. Unsubscribe anytime.
                        </p>

                        {/* SIMPLE EMAIL INPUT - Like in the image */}
                        <div className="relative max-w-lg">
                            <input
                                type="email"
                                value={email}
                                onChange={handleEmailChange}
                                onFocus={() => setIsEmailFocused(true)}
                                onBlur={() => setIsEmailFocused(false)}
                                placeholder="Your e-mail"
                                className={`
                                    w-full
                                    bg-transparent
                                    px-5
                                    py-4
                                    text-[15px]
                                    font-medium
                                    outline-none
                                    placeholder-black
                                    placeholder:font-medium
                                    border-2 border-black
                                    ${isEmailFocused ? 'border-3 border-black' : ''}
                                `}
                            />{newsletterMessage && (
                                <p className="text-sm mt-3 font-medium">
                                    {newsletterMessage}
                                </p>
                            )}
                            <button
                                onClick={handleNewsletterSubmit}
                                disabled={loading}
                                className="absolute right-5 top-1/2 transform -translate-y-1/2"
                            >
                                <ChevronRight size={24} strokeWidth={2} />
                            </button>
                        </div>
                    </div>

                    {/* LINKS SECTION - Reduced spacing */}
                    <div className="lg:w-1/2 mt-8 lg:mt-0">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-[13px]">

                            {/* ABOUT COLUMN */}
                            <div>
                                <h5 className="text-[11px] font-bold uppercase mb-2">ABOUT</h5>
                                <ul className="space-y-1">
                                    <li><a href="/about-us" className="hover:underline">about us</a></li>
                                    <li><a href="/reviews" className="hover:underline">reviews</a></li>
                                    <li><a href="/designers" className="hover:underline">designers</a></li>
                                    <li><a href="/bulk-orders" className="hover:underline">business & bulk orders</a></li>
                                    <li><a href="/sustainability" className="hover:underline">sustainability</a></li>
                                    <li><a href="/wholesale" className="hover:underline">wholesale</a></li>
                                </ul>
                            </div>

                            {/* HELP COLUMN */}
                            <div>
                                <h5 className="text-[11px] font-bold uppercase mb-2">HELP</h5>
                                <ul className="space-y-1">
                                    <li><a href="/contact" className="hover:underline">contact us</a></li>
                                    <li><a href="/faqs" className="hover:underline">faqs</a></li>
                                    <li><a href="/track-order" className="hover:underline">track your order</a></li>
                                    <li><a href="/returns" className="hover:underline">returns</a></li>
                                    <li><a href="/shipping" className="hover:underline">shipping</a></li>
                                </ul>
                            </div>

                            {/* MORE COLUMN */}
                            <div>
                                <h5 className="text-[11px] font-bold uppercase mb-2">MORE</h5>
                                <ul className="space-y-1">
                                    <li><a href="/privacy-policy" className="hover:underline">privacy policy</a></li>
                                    <li><a href="/terms" className="hover:underline">terms of service</a></li>
                                    <li><a href="/refund-policy" className="hover:underline">refund policy</a></li>
                                </ul>
                            </div>

                        </div>
                    </div>
                </div>

                {/* COPYRIGHT SECTION - Reduced spacing */}
                <div className="mt-16 flex flex-col md:flex-row justify-between items-center gap-6 text-sm">
                    <p className="font-semibold">
                        © 2025 Odd Giraffe. All rights reserved.
                    </p>

                    {/* SOCIAL ICONS */}
                    <div className="flex items-center gap-6">
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-gray-800 transition-colors"
                        >
                            <Instagram size={20} />
                        </a>

                        {/* Pinterest Icon using Facebook icon as placeholder */}
                        <a
                            href="https://pinterest.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-gray-800 transition-colors"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="transform rotate-45"
                            >
                                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm1.527 18.34c-.665-2.06-1.297-4.02-1.297-6.07 0-1.665 1.296-2.665 2.293-2.665.93 0 1.664.75 1.664 1.763 0 .93-.56 2.293-1.39 3.62-.464.93-.93 1.857-1.39 2.787-.28.56-.187.93.188 1.203.56.28 1.297.187 1.763-.28.75-.75 1.297-1.578 1.763-2.52.75-1.11 1.11-2.333 1.11-3.62 0-2.706-1.856-4.796-5.083-4.796-4.238 0-6.33 3.057-6.33 6.33 0 1.39.464 2.706 1.11 3.807.187.375.28.75.28 1.11 0 .93-.75 1.39-1.203 1.39-.464 0-.93-.28-1.203-.75-.464-.75-.93-1.763-1.203-2.706-.464-1.39-.75-3.057-.75-4.796 0-4.796 3.433-9.592 9.592-9.592 5.27 0 9.592 3.807 9.592 8.992 0 5.457-3.432 9.22-7.585 9.22-1.39 0-2.706-.75-3.247-1.764z" />
                            </svg>
                        </a>
                    </div>
                </div>

            </div>

            {/* Close dropdown when clicking outside */}
            {isCurrencyOpen && (
                <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsCurrencyOpen(false)}
                />
            )}
        </footer>
    );
}
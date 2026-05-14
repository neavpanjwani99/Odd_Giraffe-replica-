import { Link } from "react-router-dom";
import logo from "../assets/image.png"; // <-- tera OddGiraffe logo image
import { ShoppingBag } from "lucide-react";

export default function CheckoutNavigation() {
  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between">

        {/* Left empty for balance */}
        <div className="w-[40px]" />

        {/* Center Logo */}
        <Link to="/">
          <img
            src={logo}
            alt="Odd Giraffe"
            className="h-8 object-contain mx-auto"
          />
        </Link>

        {/* Right Cart Icon */}
        <div className="w-[40px] flex justify-end">
          <ShoppingBag size={20} className="text-black" />
        </div>

      </div>
    </header>
  );
}

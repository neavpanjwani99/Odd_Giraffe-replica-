import { useState } from "react";
import NavigationBar from "../components/navigationbar.jsx";
import Footer from "../components/Footer.jsx";
import OfferPopup from "../components/popup.jsx";
import API from "../api/axios";

export default function HomePage() {
  const [trackBy] = useState("orderId"); // locked to orderId only
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [loading, setLoading] = useState(false);

 const handleSubmit = async () => {
  if (!inputValue.trim()) {
    setError("Please enter a valid Order ID");
    return;
  }

  if (inputValue.length < 6) {
    setError("Entered Order ID is too short");
    return;
  }

  try {
    setLoading(true);
    setError("");

    const res = await API.get(`/orders/track/${inputValue}`);

    if (res.data.success) {
      setShowSuccessModal(true);
    }

  } catch (err) {
    if (err.response?.status === 404) {
      setError("Order not found. Please check your Order ID.");
    } else if (err.response?.status === 400) {
      setError("Order exists but is not confirmed yet.");
    } else {
      setError("Something went wrong. Please try again.");
    }
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="min-h-screen bg-white">
      <NavigationBar />
      <OfferPopup />

      {/* OFFER STRIP */}
      <div className="max-w-[1400px] mx-auto px-20 mb-3">
        <section className="bg-[#fbe645]">
          <div className="max-w-[1400px] mx-auto px-10 py-3 text-center">
            <p className="text-lg italic">
              Get 20% Off the new 2026 Planners!
            </p>
            <p className="mt-1 text-[18px]">
              300+ designs to personalise • No code required.
            </p>
          </div>
        </section>
      </div>

      {/* TRACK CARD */}
      <div className="max-w-[1200px] mx-auto px-6 my-20">
        <div className="bg-white rounded-2xl px-12 py-10 shadow-xl border border-black/5">

          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-[18px] font-semibold text-black/80">
              Track status of your shipment
            </h2>
          </div>

          <hr className="mb-8" />

          {/* Order ID Only */}
          <div className="max-w-[520px] mb-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Enter Order ID to search"
              className="w-full border border-black/20 px-5 py-4 rounded-md text-[15px] focus:outline-none focus:border-black"
            />
          </div>

          {error && (
            <p className="text-red-500 text-[13px] mb-4">
              {error}
            </p>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-[#2f45ff] text-white px-14 py-4 rounded-md text-[16px] font-medium hover:opacity-90 transition"
          >
            {loading ? "Checking..." : "Track Order"}
          </button>

        </div>
      </div>

      {/* SUCCESS MODAL */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[999] animate-fadeIn">

          <div className="bg-white w-[420px] p-8 rounded-2xl shadow-2xl transform animate-scaleUp">

            <div className="text-center">

              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-green-100 flex items-center justify-center">
                <svg width="30" height="30" fill="none" stroke="green" strokeWidth="2">
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </div>

              <h3 className="text-xl font-semibold mb-3">
                Order Confirmed
              </h3>

              <p className="text-[14px] text-gray-600 leading-relaxed">
                Your order is locked in and being processed.
                <br />
                Expect delivery within <strong>7–10 working days</strong> 
                at your selected location.
              </p>

              <p className="mt-4 text-sm text-gray-500">
                Thank you for shopping with <strong>Odd Giraffe</strong>.
              </p>

              <button
                onClick={() => setShowSuccessModal(false)}
                className="mt-6 bg-black text-white px-6 py-3 rounded-full text-sm hover:opacity-90 transition"
              >
                Got it
              </button>

            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

import { useEffect, useState, useContext } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";

export default function OfferPopup() {
  const { accessToken } = useContext(AuthContext);

  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Show popup only if:
  // 1. User not logged in
  // 2. Not already subscribed
  useEffect(() => {
    if (accessToken) return; // logged in → never show

    const checkPopup = () => {
      const closedAt = localStorage.getItem("offerClosedAt");
      const now = Date.now();
      const threeMinutes = 3 * 60 * 1000;

      if (!closedAt || now - closedAt > threeMinutes) {
        setOpen(true);
      }
    };

    const initialTimer = setTimeout(checkPopup, 2000);
    const interval = setInterval(checkPopup, 30000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [accessToken]);

  const handleSubmit = async () => {
  setMessage("");

  if (!firstName.trim() || !email.trim()) {
    setMessage("Please fill in required fields.");
    return;
  }

  try {
    setLoading(true);

    const res = await API.post("/subscribe", {
      firstName,
      email,
      phone,
    });

    setMessage(res.data.message);

    localStorage.removeItem("offerClosedAt");

    setTimeout(() => {
      setOpen(false);
    }, 2000);

  } catch (err) {
    setMessage("Something went wrong. Try again.");
  } finally {
    setLoading(false);
  }
};


  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
      <div className="bg-white w-[420px] rounded-xl p-6 relative">

        {/* Close button */}
        <button
          onClick={() => {
            localStorage.setItem("offerClosedAt", Date.now());
            setOpen(false);
          }}
          className="absolute top-4 right-4 text-xl"
        >
          ×
        </button>
        <h2 className="text-xl font-bold text-center mb-2">
          GET 10% OFF + FREE SHIPPING
        </h2>

        <p className="text-center text-sm text-black/70 mb-6">
          Enjoy special discounts, exclusive designs, journaling tips and more in your inbox
        </p>

        {/* First Name */}
        <input
          className="w-full border rounded-md px-4 py-3 mb-3"
          placeholder="First name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />

        {/* Email */}
        <input
          type="email"
          className="w-full border rounded-md px-4 py-3 mb-3"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Phone */}
        <div className="mb-4">
          <PhoneInput
            country={"in"}
            value={phone}
            onChange={setPhone}
            enableSearch
            disableSearchIcon
            countryCodeEditable={false}
            inputStyle={{
              width: "100%",
              height: "48px",
              fontSize: "14px",
              borderRadius: "6px",
              border: "1px solid #d1d5db",
            }}
            buttonStyle={{
              border: "1px solid #d1d5db",
              borderRadius: "6px 0 0 6px",
              background: "white",
            }}
            dropdownStyle={{
              maxHeight: "220px",
            }}
          />
        </div>

        {/* Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-black text-white py-3 rounded-md hover:opacity-90 transition disabled:opacity-50"
        >
          {loading ? "Submitting..." : "GET 10% OFF"}
        </button>

        {/* Success / Error Message */}
        {message && (
          <p className="text-green-600 text-sm mt-3 text-center">
            {message}
          </p>
        )}

        <p className="text-[11px] text-center text-black/60 mt-4">
          By signing up, you agree to receive marketing messages. View our privacy policy and terms.
        </p>
      </div>
    </div>
  );
}
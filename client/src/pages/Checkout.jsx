import { useState } from "react";
import { useCart } from "../context/CartContext";
import CheckoutNavigation from "../components/CheckoutNavigation.jsx";
import Footer from "../components/Footer.jsx";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function Checkout() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [otp, setOtp] = useState("");
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [generatedOrderId, setGeneratedOrderId] = useState("");
  const [loading, setLoading] = useState(false);

  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("India");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");

  const [paymentMethod, setPaymentMethod] = useState("cod");

  const shippingCost = country === "India" ? 0 : 2500;
  const finalTotal = totalPrice + shippingCost;

  const validate = () => {
    if (
      !email ||
      !firstName ||
      !lastName ||
      !address ||
      !city ||
      !phone
    ) {
      toast.error("Please fill all required fields");
      return false;
    }

    if (cartItems.length === 0) {
      toast.error("Cart is empty");
      return false;
    }

    if (paymentMethod !== "cod") {
      toast("Only Cash on Delivery is available right now.");
      return false;
    }

    return true;
  };

  const handlePlaceOrder = async () => {
    if (!validate()) return;

    try {
      setLoading(true);

      const res = await API.post("/orders/cod", {
        items: cartItems,
        email,
        firstName,
        lastName,
        address,
        city,
        country,
        phone,
        subtotal: totalPrice,
        shipping: shippingCost,
        total: finalTotal,
      });

      setGeneratedOrderId(res.data.orderId);
      setShowOtpModal(true);

    } catch (err) {
      alert("Order failed. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    try {
      setLoading(true);

      await API.post("/orders/verifyOrderOtp", {
        orderId: generatedOrderId,
        otp,
      });

      toast.success("Order Confirmed!");
      clearCart();
      navigate(`/track-order?orderId=${generatedOrderId}`);

    } catch (err) {
  toast.error(err.response?.data?.message || "Verification failed");
} finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5]">
      <CheckoutNavigation />

      <div className="max-w-[1200px] mx-auto grid grid-cols-2 gap-10 py-16 px-6">

        {/* LEFT SECTION */}
        <div className="space-y-8">

          {/* CONTACT */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Contact</h2>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border px-4 py-3"
            />
          </div>

          {/* DELIVERY */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Delivery</h2>

            <select
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full border px-4 py-3 mb-4"
            >
              <option>India</option>
              <option>USA</option>
              <option>Canada</option>
              <option>UK</option>
            </select>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <input
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="border px-4 py-3"
              />
              <input
                placeholder="Last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="border px-4 py-3"
              />
            </div>

            <input
              placeholder="Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full border px-4 py-3 mb-4"
            />

            <input
              placeholder="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full border px-4 py-3 mb-4"
            />

            <input
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border px-4 py-3"
            />
          </div>

          {/* PAYMENT */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Payment</h2>

            <div className="border p-4 space-y-3">

              <label className="flex items-center gap-3 opacity-50 cursor-not-allowed">
  <input
    type="radio"
    name="payment"
    disabled
    checked={paymentMethod === "card"}
    onChange={() => setPaymentMethod("card")}
  />
  Credit Card
</label>

<label className="flex items-center gap-3 opacity-50 cursor-not-allowed">
  <input
    type="radio"
    name="payment"
    disabled
    checked={paymentMethod === "upi"}
    onChange={() => setPaymentMethod("upi")}
  />
  UPI / Wallets
</label>

              <label className="flex items-center gap-3">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                Cash on Delivery
              </label>

            </div>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={loading}
            className="w-full bg-black text-white py-4 text-lg"
          >
            {loading ? "Processing..." : `Place Order ₹${finalTotal}`}
          </button>

        </div>

        {/* RIGHT SECTION */}
        <div className="bg-[#e9eff1] p-6 h-fit">
          {cartItems.map((item, index) => (
            <div key={index} className="flex justify-between items-center mb-4">
              <div className="flex gap-4 items-center">
                {item.image && (
                  <img
                    src={item.image}
                    alt=""
                    className="w-16 h-16 object-cover border"
                  />
                )}
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-gray-600">
                    Qty: {item.quantity}
                  </p>
                </div>
              </div>
              <p className="font-semibold">
                ₹{item.price * item.quantity}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* OTP MODAL */}
      {showOtpModal && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
          <div className="bg-white p-6 w-[400px]">
            <h3>Enter OTP</h3>

            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value.trim())}
              className="border w-full px-4 py-3 mt-3"
            />

            <button
              onClick={handleVerifyOtp}
              disabled={loading}
              className="bg-black text-white w-full py-3 mt-4"
            >
              Verify
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

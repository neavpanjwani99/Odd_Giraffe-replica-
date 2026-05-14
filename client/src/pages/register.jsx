import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { ChevronRight, ChevronLeft, Star, Heart } from "lucide-react";
import NavigationBar from "../components/navigationbar.jsx";
import Footer from "../components/Footer.jsx";
import OfferPopup from "../components/popup.jsx";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function HomePage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    address: "",
  });

  const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const getLocation = () =>
    new Promise((resolve) => {
      if (!navigator.geolocation) return resolve(null);

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        () => resolve(null)
      );
    });
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const location = await getLocation();

      const response = await API.post("/auth/register", {
        ...formData,
        latitude: location?.latitude,
        longitude: location?.longitude,
      });

      toast.success("Account created successfully");

      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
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

      <section className="max-w-[1400px] mx-auto flex flex-col px-20 mb-16">
        {/* Heading */}
        <h1
          className="text-[42px] mb-5"
          style={{
            fontFamily:
              'var(--fontspringlight, "tt_ramillas_trllight_it"), serif',
            fontStyle: "italic",
            fontWeight: 200,
            lineHeight: "1.2",
          }}
        >
          Register
        </h1>

        {/* Sub text */}
        <p className="mb-10 text-[14px] text-left">
          Please fill in the fields below:
        </p>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center ">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-[465px] -mt-6"
          >

            {/* First Name */}
            <div className="relative mb-3">
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="peer w-full border border-black/40 px-5 pt-7 pb-3 text-[15px] focus:outline-none bg-white transition-all duration-200 focus:border-[2px]"
              />
              <label className="absolute left-4 top-1/2 -translate-y-1/2 px-1 text-[15px] text-black/50 bg-white pointer-events-none transition-all duration-200 ease-out peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-black peer-valid:top-1 peer-valid:text-[11px]">
                First name
              </label>
            </div>

            {/* Last Name */}
            <div className="relative mb-3">
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="peer w-full border border-black/40 px-5 pt-5 pb-2 text-[15px] focus:outline-none bg-white transition-all duration-200 focus:border-[2px]"
              />
              <label className="absolute left-4 top-1/2 -translate-y-1/2 px-1 text-[15px] text-black/50 bg-white pointer-events-none transition-all duration-200 ease-out peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-black peer-valid:top-1 peer-valid:text-[11px]">
                Last name
              </label>
            </div>

            {/* Email */}
            <div className="relative mb-3">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="peer w-full border border-black/40 px-5 pt-5 pb-2 text-[15px] focus:outline-none bg-white transition-all duration-200 focus:border-[2px]"
              />
              <label className="absolute left-4 top-1/2 -translate-y-1/2 px-1 text-[15px] text-black/50 bg-white pointer-events-none transition-all duration-200 ease-out peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-black peer-valid:top-1 peer-valid:text-[11px]">
                E-mail
              </label>
            </div>

            {/* Password */}
            <div className="relative mb-3">
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="peer w-full border border-black/40 px-5 pt-5 pb-2 text-[15px] focus:outline-none bg-white transition-all duration-200 focus:border-[2px]"
              />
              <label className="absolute left-4 top-1/2 -translate-y-1/2 px-1 text-[15px] text-black/50 bg-white pointer-events-none transition-all duration-200 ease-out peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-black peer-valid:top-1 peer-valid:text-[11px]">
                Password
              </label>
            </div>

            {/* Address */}
            <div className="relative mb-3">
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                rows={4}
                className="peer w-full border border-black/40 px-5 pt-5 pb-2 text-[15px] focus:outline-none bg-white transition-all duration-200 focus:border-[2px] resize-none"
              ></textarea>
              <label className="absolute left-4 top-1/2 -translate-y-1/2 px-1 text-[15px] text-black/50 bg-white pointer-events-none transition-all duration-200 ease-out peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-black peer-valid:top-1 peer-valid:text-[11px]">
                Address
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-4 mb-6 text-[14px] tracking-widest font-medium disabled:opacity-70"
            >
              {loading ? "Creating..." : "Create account"}
            </button>

            {/* Footer */}
            <p className="text-center text-[14px] font-medium text-black/60">
              Already have an account?{" "}
              <a href="/login" className="text-black/60">
                Login
              </a>
            </p>

          </form>
        </div>

      </section>
      <Footer />
    </div>
  );
}

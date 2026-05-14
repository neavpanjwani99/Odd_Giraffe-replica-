import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import NavigationBar from "../components/navigationbar.jsx";
import Footer from "../components/Footer.jsx";
import OfferPopup from "../components/popup.jsx";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { setAccessToken } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await API.post("/auth/login", {
        email,
        password,
      });

      // Store access token in memory (NOT localStorage)
      setAccessToken(res.data.accessToken);

      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message || "Invalid email or password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <NavigationBar />
      <OfferPopup />

      <section className="max-w-[1400px] mx-auto flex flex-col px-20 mb-16">
        <h1
          className="text-[42px] mb-5 italic font-light"
          style={{ lineHeight: "1.2" }}
        >
          Login
        </h1>

        <p className="mb-10 text-[14px]">
          Please enter your e-mail and password:
        </p>

        <div className="flex-1 flex flex-col items-center -mt-6">
          <form
            onSubmit={handleLogin}
            className="w-full max-w-[465px]"
          >
            {/* EMAIL */}
            <div className="relative mb-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="peer w-full border border-black/40 px-5 pt-7 pb-3 text-[15px] focus:outline-none bg-white focus:border-[2px]"
              />

              <label className="absolute left-4 top-1/2 -translate-y-1/2 px-1 text-[15px] text-black/50 bg-white pointer-events-none transition-all peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-black peer-valid:top-1 peer-valid:text-[11px]">
                E-mail
              </label>
            </div>

            {/* PASSWORD */}
            <div className="relative mb-2">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="peer w-full border border-black/40 px-5 pt-7 pb-3 text-[15px] focus:outline-none bg-white focus:border-[2px]"
              />

              <label className="absolute left-4 top-1/2 -translate-y-1/2 px-1 text-[15px] text-black/50 bg-white pointer-events-none transition-all peer-focus:top-1 peer-focus:text-[11px] peer-focus:text-black peer-valid:top-1 peer-valid:text-[11px]">
                Password
              </label>

              <a
                href="/forgot-password"
                className="absolute right-5 top-1/2 -translate-y-1/2 text-[13px] font-medium text-black/40 hover:text-black transition"
              >
                Forgot password?
              </a>
            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <p className="text-red-500 text-sm mb-4">
                {error}
              </p>
            )}

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-4 mb-6 text-[14px] tracking-widest font-medium transition hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            <p className="text-center text-[14px] font-medium text-black/40">
              New customer?{" "}
              <a href="/register" className="hover:underline">
                Create an account
              </a>
            </p>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}

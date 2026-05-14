import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import NavigationBar from "../components/navigationbar.jsx";
import Footer from "../components/Footer.jsx";
import OfferPopup from "../components/popup.jsx";

export default function Resetpassword() {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "Reset Account";
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (password !== confirmPassword) {
      return setError("Passwords do not match");
    }

    try {
      const res = await API.post(
        `/auth/reset-password/${token}`,
        { password }
      );

      setMessage(res.data.message);

      setTimeout(() => {
        navigate("/login");
      }, 2000);

    } catch (err) {
      setError(
        err.response?.data?.message || "Reset failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <NavigationBar />
      <OfferPopup />

      <section className="max-w-[1400px] mx-auto flex flex-col px-20 mb-16">
        <h1 className="text-[42px] mb-5 italic font-light">
          Reset password
        </h1>

        <p className="mb-10 text-[14px]">
          Enter a new password for your account:
        </p>

        <div className="flex justify-center">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-[465px]"
          >
            <div className="relative mb-3">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="peer w-full border border-black/40 px-5 pt-4 pb-3 text-[15px] focus:outline-none bg-white"
              />
              <label className="absolute left-4 top-1 text-[11px] bg-white px-1">
                Password
              </label>
            </div>

            <div className="relative mb-6">
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                className="peer w-full border border-black/40 px-5 pt-4 pb-3 text-[15px] focus:outline-none bg-white"
              />
              <label className="absolute left-4 top-1 text-[11px] bg-white px-1">
                Confirm Password
              </label>
            </div>

            {error && (
              <p className="text-red-500 text-sm mb-4">
                {error}
              </p>
            )}

            {message && (
              <p className="text-green-600 text-sm mb-4">
                {message}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-black text-white py-4 text-[14px]"
            >
              Reset
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}

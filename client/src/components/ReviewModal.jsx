import { useState } from "react";
import API from "../api/axios";

export default function ReviewModal({ productId, onClose, onSuccess }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState(""); 
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setError("");

    if (!rating || !name || !comment || !email) {
      setError("All fields are required");
      return;
    }

    try {
      setLoading(true);

      await API.post("/reviews", {
        productId,
        rating,
        name,
        email, 
        comment,
      });

      onSuccess();
      onClose();

    } catch (err) {
      console.error("Submit Error:", err.response?.data || err.message);
      setError(
        err.response?.data?.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-[999]">
      <div className="bg-white w-[500px] p-6">

        <div className="flex justify-between mb-4">
          <p className="font-medium">WRITE A REVIEW</p>
          <button onClick={onClose}>Close</button>
        </div>

        {/* Rating */}
        <div className="flex gap-1 mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              className={`text-[26px] cursor-pointer ${
                star <= (hover || rating)
                  ? "text-yellow-400"
                  : "text-black/30"
              }`}
            >
              ★
            </span>
          ))}
        </div>

        {/* Name */}
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border px-4 py-3 mb-3"
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border px-4 py-3 mb-3"
        />

        {/* Comment */}
        <textarea
          placeholder="Write your review..."
          rows={4}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full border px-4 py-3 mb-4"
        />

        {/* Error Message */}
        {error && (
          <p className="text-red-500 text-sm mb-3">
            {error}
          </p>
        )}

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-black text-white py-4 disabled:opacity-50"
        >
          {loading ? "Submitting..." : "SUBMIT REVIEW"}
        </button>

      </div>
    </div>
  );
}

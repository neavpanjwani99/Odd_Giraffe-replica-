import { useState, useEffect } from "react";
import API from "../api/axios";
import ReviewModal from "./ReviewModal";
import { Search } from "lucide-react";

export default function ReviewSection({ productId }) {
  const [reviews, setReviews] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const fetchReviews = async () => {
    const res = await API.get(`/reviews/${productId}`);
    setReviews(res.data);
  };

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  // ---- Calculations ----
  const totalReviews = reviews.length;

  const average =
    totalReviews === 0
      ? 0
      : (
          reviews.reduce((acc, r) => acc + r.rating, 0) /
          totalReviews
        ).toFixed(2);

  const ratingCounts = [5, 4, 3, 2, 1].map(
    (star) => reviews.filter((r) => r.rating === star).length
  );

  return (
    <section className="bg-[#f5f5f5] py-16 mt-16">
      <div className="max-w-[1200px] mx-auto px-10">

        {/* HEADING */}
        <h2 className="text-center text-[36px] mb-12 font-serif">
          Customer Reviews
        </h2>

        {/* TOP SUMMARY SECTION */}
        <div className="grid grid-cols-3 gap-12 items-center">

          {/* LEFT - OVERALL */}
          <div className="text-center">
            <div className="flex justify-center gap-1 text-[22px] mb-2">
              {"★★★★★"
                .split("")
                .map((_, i) => (
                  <span key={i}>
                    {i < Math.round(average) ? "★" : "☆"}
                  </span>
                ))}
            </div>

            <p className="text-[16px] font-medium">
              {average} out of 5
            </p>

            <p className="text-[13px] text-black/60 mt-1">
              Based on {totalReviews} reviews
            </p>
          </div>

          {/* MIDDLE - BARS */}
          <div className="space-y-3">
            {[5, 4, 3, 2, 1].map((star, index) => {
              const count = ratingCounts[index];
              const percent =
                totalReviews === 0
                  ? 0
                  : (count / totalReviews) * 100;

              return (
                <div key={star} className="flex items-center gap-4">
                  <div className="w-[60px] text-[13px]">
                    {"★".repeat(star)}
                    {"☆".repeat(5 - star)}
                  </div>

                  <div className="flex-1 h-[10px] bg-black/10">
                    <div
                      className="h-full bg-black"
                      style={{ width: `${percent}%` }}
                    />
                  </div>

                  <span className="w-[30px] text-right text-[13px]">
                    {count}
                  </span>
                </div>
              );
            })}
          </div>

          {/* RIGHT - BUTTON */}
          <div className="flex justify-center">
            <button
              onClick={() => setShowModal(true)}
              className="bg-black text-white px-10 py-4 text-[14px] font-medium"
            >
              Write a review
            </button>
          </div>

        </div>

        {/* DIVIDER */}
        <hr className="my-12 border-black/10" />

        {/* CUSTOMER PHOTOS */}
        <div>
          <p className="text-[14px] font-medium mb-4">
            Customer photos & videos
          </p>

          <div className="flex items-center gap-3">
            {[1,2,3,4,5,6,7].map((i) => (
              <img
                key={i}
                src={`/Images/reviews/${i}.avif`}
                alt=""
                className="w-[60px] h-[60px] object-cover border"
              />
            ))}

            <a
              href="#"
              className="ml-4 text-[13px] underline"
            >
              See more
            </a>
          </div>
        </div>

        {/* SEARCH BAR */}
        <div className="flex justify-center mt-10">
          <div className="relative w-[420px]">
            <input
              type="text"
              placeholder="Search"
              className="w-full border px-4 py-3 pr-10 text-[14px]"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-black/40">
              <Search size={16} />
            </span>
          </div>
        </div>

        {/* REVIEW LIST (Below Search — optional but useful) */}
        <div className="mt-12 space-y-8">
          {reviews.map((review) => (
            <div key={review._id} className="border-b pb-6">
              <div className="flex justify-between mb-2">
                <p className="font-medium">{review.name}</p>
                <p>{"★".repeat(review.rating)}</p>
              </div>
              <p className="text-[14px] text-black/70">
                {review.comment}
              </p>
              <p className="text-[12px] text-black/40 mt-2">
                {new Date(review.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>

      </div>

      {showModal && (
        <ReviewModal
          productId={productId}
          onClose={() => setShowModal(false)}
          onSuccess={fetchReviews}
        />
      )}
    </section>
  );
}

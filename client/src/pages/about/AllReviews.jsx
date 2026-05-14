import { useEffect, useState } from "react";
import API from "../../api/axios";
import NavigationBar from "../../components/navigationbar";
import Footer from "../../components/Footer";

export default function AllReviews() {
  const [reviews, setReviews] = useState([]);

  const fetchAllReviews = async () => {
    try {
      const res = await API.get("/reviews"); // backend route
      setReviews(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchAllReviews();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <NavigationBar />

      <div className="max-w-[1000px] mx-auto px-10 py-16">
        <h1 className="text-3xl font-semibold mb-10 text-center">
          All Customer Reviews
        </h1>

        <div className="space-y-8">
          {reviews.map((review) => (
            <div key={review._id} className="border-b pb-6">
              <div className="flex justify-between mb-2">
                <p className="font-medium">{review.name}</p>
                <p>{"★".repeat(review.rating)}</p>
              </div>

              <p className="text-sm text-black/70">
                {review.comment}
              </p>

              <p className="text-xs text-black/40 mt-2">
                {new Date(review.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}

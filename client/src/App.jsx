import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "./context/CartContext";
import HomePage from "./pages/home.jsx"; import Checkout from "./pages/Checkout.jsx";
import Planner from "./pages/planners.jsx";
import Starbucks from "./pages/new-in/Collaborations/starbucks.jsx";
import Nykaa from "./pages/new-in/Collaborations/nykaa.jsx";
import Login from "./pages/login.jsx";
import Resetpassword from "./pages/Resetpassword.jsx";
import Trackorder from "./pages/track-order.jsx";
import ForgotPassword from "./pages/forgot-password.jsx";
import Register from "./pages/register.jsx";
import Drawn from "./pages/new-in/Collaborations/drawn.jsx";
import Miniphotobook from "./pages/new-in/photobooks/mini-photobooks.jsx";
import Mediumphotobook from "./pages/new-in/photobooks/Medium-Photobooks.jsx";
import Largephotobook from "./pages/new-in/photobooks/Large-Photobooks.jsx";
import Planner2026 from "./pages/new-in/Planners/2026planners.jsx";
import Dailyplanner from "./pages/new-in/Planners/dailyplanner.jsx";
import Productivityplanners from "./pages/new-in/Planners/productivityplanners.jsx";
import { AuthProvider } from "./context/AuthContext";
import Aboutus from "./pages/about/about-us.jsx"
import Designer from "./pages/about/designers.jsx"
import Business from "./pages/about/business.jsx"
import Sustainability from "./pages/about/sustainability.jsx"
import Review from "./pages/about/AllReviews.jsx"
import Photobooks from "./pages/photobooks.jsx";
import ProductDetail from "./pages/Collection/product/ProductDetail";
import Timeless from "./pages/Collection/product/Timeless.jsx";
import You from "./pages/Collection/product/YouandMe.jsx";
import PlanItAll from "./pages/Collection/PlanItAll.jsx";
import Maze from "./pages/Collection/mazemagic2026.jsx";
import Feathered from "./pages/Collection/Feathered.jsx";
import Delight from "./pages/Collection/Delight.jsx";
import Drawn1 from "./pages/Collection/drawn1.jsx";
import BridalPlanners from "./pages/Collection/bridal-planners.jsx";
import Listnotepad from "./pages/Collection/listNotepads.jsx";
import Wellness from "./pages/new-in/journals/wellnessjournal.jsx";
import Weeklydesk from "./pages/Collection/deskplanner.jsx";
import Garden from "./pages/Collection/GardenofThoughts.jsx";
function App() {
  return (
    
    <AuthProvider>
      <CartProvider>
        <Toaster 
        position="top-right"
        toastOptions={{
          style: {
            background: "#000",
            color: "#fff",
          },
        }}
      />
        <Routes>
          {/* Normal Pages */}
          <Route path="/" element={<HomePage />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/planners" element={<Planner />} />
          <Route path="/Delight" element={<Delight />} />
          <Route path="/drawn1" element={<Drawn1 />} />
          <Route path="/login" element={<Login />} />
          <Route path="/you" element={<You />} />
          <Route path="/timeless" element={<Timeless />} />
          <Route path="/bridal-planners" element={<BridalPlanners />} />
          <Route path="/List-Notepads" element={<Listnotepad />} />
          <Route path="/Desk-Planner" element={<Weeklydesk />} />
          <Route path="/wellness" element={<Wellness />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<Resetpassword />} />
          <Route path="/register" element={<Register />} />
          <Route path="/reviews" element={<Review />} />
          <Route path="/Photobooks" element={<Photobooks />} />

          {/* Collaboration pages */}
          <Route path="/starbucks" element={<Starbucks />} />
          <Route path="/nykaa" element={<Nykaa />} />
          <Route path="/drawn" element={<Drawn />} />

          {/* Photobooks */}
          <Route path="/spb" element={<Miniphotobook />} />
          <Route path="/mpb" element={<Mediumphotobook />} />
          <Route path="/lpb" element={<Largephotobook />} />

          {/* Planners */}
          <Route path="/2026-planners" element={<Planner2026 />} />
          <Route path="/Productivity-planners" element={<Productivityplanners />} />
          <Route path="/Daily-planners" element={<Dailyplanner />} />

          {/* Footer Pages */}
          <Route path="/about-us" element={<Aboutus />} />
          <Route path="/Designers" element={<Designer />} />
          <Route path="/Business" element={<Business />} />
          <Route path="/Track-order" element={<Trackorder />} />
          <Route path="/sustainability" element={<Sustainability />} />

          {/* Collection */}
          <Route path="/garden-of-thoughts" element={<Garden />} />
          <Route path="/plan-it-all" element={<PlanItAll />} />
          <Route path="/maze-magic-2026" element={<Maze />} />
          <Route path="/feathered" element={<Feathered />} />

          {/* PRODUCT DETAIL — IMPORTANT */}
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;

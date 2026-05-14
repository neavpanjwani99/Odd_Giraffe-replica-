import { useState } from "react";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import logo from "../assets/image.png";
import cart from "../assets/boxicon.png";
import newin from "../assets/nav-1.webp";
import diaries from "../assets/nav-2.webp";
import journal from "../assets/nav-3.webp";
import notebooks from "../assets/nav-4.webp";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";


// All mega menu data
const megaMenuData = {
  "New In": [
    {
      title: "Collaborations",
      items: [
        { label: "Odd Giraffe + Starbucks", href: "/starbucks" },
        { label: "Odd Giraffe + Nykaa", href: "/nykaa" },
        { label: "Odd Giraffe + Drawn", href: "/drawn" },
      ],
    },
    {
      title: "Photobooks",
      items: [
        { label: "Mini Photobooks", href: "/spb" },
        { label: "Medium Photobooks", href: "/mpb" },
        { label: "Large Photobooks", href: "/lpb" },
      ],
    },
    {
      title: "Planners",
      items: [
        { label: "2026 Planners", href: "/2026-planners" },
        { label: "Daily Planners", href: "/daily-planners" },
        { label: "Productivity Planners", href: "/productivity-planners" },
        { label: "Travel Planners", href: "/travel-planners" },
        { label: "Weekly Desk Planners", href: "/Desk-Planner" },
      ],
    },
    {
      title: "Journals",
      items: [
        { label: "Wellness Journals", href: "/wellness" },
        { label: "Gratitude Journals", href: "#" },
        { label: "Recipe Journals", href: "#" },
      ],
    },
  ],
  "Diaries & Planners": [
    {
      title: "Undated Planners",
      items: [
        { label: "Daily Planners", href: "#" },
        { label: "Productivity Planners", href: "#" },
        { label: "Travel Planners", href: "#" },
        { label: "Bridal Planners", href: "/bridal-planners" },
        { label: "Weekly Desk Planners", href: "/Desk-Planner" },
        { label: "List Notepads", href: "/list-notepads" },
      ],
    },
    {
      title: "Dated Planners",
      items: [
        { label: "2026 Planners", href: "/2026-planners" },
      ],
    },
    {
      title: "Explore More",
      items: [
        { label: "Gratitude Journals", href: "#" },
        { label: "Wellness Journals", href: "/wellness" },
        { label: "Bullet Journals", href: "#" },
      ],
    },
  ],
  "Journals": [
    {
      title: "Guided Journals",
      items: [
        { label: "Wellness Journals", href: "/wellness" },
        { label: "Gratitude Journals", href: "#" },
      ],
    },
    {
      title: "Passion Journals",
      items: [
        { label: "Recipe Journals", href: "#" },
      ],
    },
    {
      title: "Explore More",
      items: [
        { label: "Bridal Journals", href: "/bridal-planners" },
        { label: "Productivity Planners", href: "#" },
        { label: "Notebooks", href: "#" },
        { label: "Daily Planners", href: "#" },
        { label: "Travel Planners", href: "#" },
      ],
    },
  ],
  "Notebooks": [
    {
      title: "Notebooks",
      items: [
        { label: "Lined Notebooks", href: "#" },
        { label: "Plain Notebooks", href: "#" },
        { label: "Dotted Notebooks", href: "#" },
      ],
    },
    {
      title: "Trending In Notebooks",
      items: [
        { label: "Bold & Bright", href: "#" },
        { label: "Checks & Stripes", href: "#" },
        { label: "Florals", href: "#" },
        { label: "Patterns & Prints", href: "#" },
      ],
    },
    {
      title: "Explore More",
      items: [
        { label: "Travel Planners", href: "#" },
        { label: "Productivity Planners", href: "#" },
        { label: "Wellness Journals", href: "/wellness" },
        { label: "Gratitude Journals", href: "#" },
        { label: "Daily Planners", href: "#" },
      ],
    },
  ],
};

export default function NavigationBar() {
  const { accessToken, setAccessToken } = useContext(AuthContext);
  const navigate = useNavigate(); 
  const [openMenu, setOpenMenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
const {cartItems, increaseQty, decreaseQty, totalPrice } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const renderDropdown = (menuKey, leftPosition = -50, imageUrl) => {
    const menuData = megaMenuData[menuKey];

    const defaultImage = "https://images.unsplash.com/photo-1606115915090-be18fea23ec7?w=500";
    const imageToUse = imageUrl || defaultImage;
// const navigate = useNavigate();
    return (
      <>
        <div
          className="absolute top-[calc(100%+16px)] right-0 mx-auto w-[1200px] bg-white border border-gray-200 z-20 shadow-xl"
          style={{ left: `${leftPosition}px` }}
          onMouseEnter={() => setOpenMenu(menuKey)} 
          onMouseLeave={(e) => {
  if (!e.currentTarget.contains(e.relatedTarget)) {
    setOpenMenu(null);
  }
}}
        >
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-5 px-4" style={{
              gridTemplateColumns: '1fr 1fr 1fr 1fr 1.5fr',
              gap: '12px'
            }}>
              {/* Text columns (always 4 columns) */}
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className="px-4 py-4 border-r"
                >
                  {menuData[i] ? (
                    <>
                      <h4 style={{
                        fontFamily: 'Apercu_Medium',
                        fontWeight: '600',
                        fontSize: '15px',
                        lineHeight: '1.2',
                        letterSpacing: '0.2px',
                        marginBottom: '12px',
                        textTransform: 'uppercase',
                        color: 'rgb(var(--heading-color, 26, 26, 26))'
                      }}>
                        {menuData[i].title}
                      </h4>
                      <ul >
                        {menuData[i].items.map((item) => (

                          <li key={item.label}>
                            <a
                              href={item.href}
                              className="block transition-colors hover:text-gray-500 font-semibold"
                              style={{
                                fontFamily: 'Apercu_Medium',
                                fontWeight: '400',
                                fontSize: '15px',
                                lineHeight: '1.7333333333',
                                color: 'rgb(var(--text-color, 26, 26, 26))'
                              }}
                            >
                              {item.label}
                            </a>
                          </li>

                        ))}
                      </ul>
                    </>
                  ) : (
                    // Empty column if no data
                    <div className="h-full"></div>
                  )}
                </div>
              ))}

              {/* 5th column - Image (always present) */}
              <div className="px-6 py-6">
                <img
                  src={imageToUse}
                  alt="Featured Products"
                  className="w-full object-cover mb-4"
                  style={{ height: '250px' }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* YELLOW BOX */}
        <div
          className="absolute top-[calc(100%+20px)] right-0 mx-auto w-[1200px] z-20"
          style={{ left: `${leftPosition}px`, marginTop: '280px' }}
          onMouseEnter={() => setOpenMenu(menuKey)} // Keep yellow box open too
          onMouseLeave={() => setOpenMenu(null)}
        >
          <div className="border border-gray-200 shadow-xl px-8 py-2" style={{ backgroundColor: '#fbe645', height: '40px' }}>
            <div className="flex items-center justify-center h-full">
              <h3 style={{
                fontFamily: 'Apercu_Medium',
                fontWeight: 800,
                fontSize: '15px',
                padding: '15px 0',
                textAlign: 'center',
                letterSpacing: '0.37px',
                color: '#000'
              }}>
                Get 20% off second book <a href="/shop" className="cursor-pointer underline">
                  Shop
                </a>

              </h3>
            </div>
          </div>
        </div>
      </>
    );
  };

  return (
    <>
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-10 py-3 flex items-center justify-between">


          <div className="flex items-center gap-3 mr-[200px]">
            <button
              className="md:hidden"
              onClick={() => setMobileMenu(true)}
            >
              <Menu size={22} />
            </button>

            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 text-sm px-3 py-2"
              style={{ fontFamily: 'Apercu_Medium' }}
            >
              <Search size={22} />
              <span className="hidden sm:block" style={{ fontSize: '15px' }}>Search</span>
            </button>
          </div>

          <img
            src={logo}
            alt="Odd Giraffe"
            className="h-10 object-contain"
          />

          <div className="flex items-center gap-3 ml-12">
           {!accessToken ? (
  <Link to="/login">
    <button className="text-xs px-4 py-2 bg-black text-white">
      Log in
    </button>
  </Link>
) : (
  <button
    onClick={() => {
      setAccessToken(null);
      navigate("/");
    }}
    className="text-xs px-4 py-2 bg-black text-white"
  >
    Logout
  </button>
)}
            <button
              onClick={() => setCartOpen(true)}
              className="flex items-center gap-2 text-sm px-3 py-2 hover:opacity-80 transition-opacity"
              style={{ fontFamily: 'Apercu_Medium', fontSize: '15px' }}
            >
              <img
                src={cart}
                alt="Shopping Cart"
                style={{ width: '18px', height: '18px' }}
                className="object-contain"
              />
              Cart ({cartItems.length} items)
            </button>
          </div>
        </div>

        <nav className="hidden md:block">
          <div className="max-w-[1400px] mx-auto px-6">
            <ul className="flex justify-center gap-9 py-4 text-[18px]" style={{ fontFamily: 'Apercu_Medium', fontWeight: '600', fontSize: '18px' }}>

              {/* NEW IN */}
              <a href="/">
                <li
                  className="relative group"
                  onMouseEnter={() => setOpenMenu("New In")}
                  //onMouseLeave={() => setOpenMenu(null)}
                >
                  <span className="relative cursor-pointer">
                    New In
                    <span className="absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 bg-black transition-transform duration-300 group-hover:scale-x-100 origin-center"></span>
                  </span>
                  {openMenu === "New In" && renderDropdown("New In", -30, newin)}
                </li></a>

              {/* DIARIES & PLANNERS */}
              <a href="/planners">
                <li
                  className="relative group"
                  onMouseEnter={() => setOpenMenu("Diaries & Planners")}
                  //onMouseLeave={() => setOpenMenu(null)}
                >
                  <span className="relative cursor-pointer">
                    Diaries & Planners
                    <span className="absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 bg-black transition-transform duration-300 group-hover:scale-x-100 origin-center"></span>
                  </span>
                  {openMenu === "Diaries & Planners" && renderDropdown("Diaries & Planners", -115, diaries)}
                </li></a>

              {/* PHOTOBOOKS (Simple link) */}
              <a href="/photobooks">
                <li className="relative">
                  <span className="relative cursor-pointer group">Photobooks <span className="absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 bg-black transition-transform duration-300 group-hover:scale-x-100 origin-center"></span></span>
                </li></a>

              <a href="/2026-planners">
                <li className="relative">
                  <span className="relative cursor-pointer group">
                    2026 Planners
                    <span className="absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 bg-black transition-transform duration-300 group-hover:scale-x-100 origin-center"></span>
                  </span>
                </li></a>

              {/* JOURNALS */}
              <a href="/">
                <li
                  className="relative group"
                  onMouseEnter={() => setOpenMenu("Journals")}
                  //onMouseLeave={() => setOpenMenu(null)}
                >
                  <span className="relative cursor-pointer">
                    Journals
                    <span className="absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 bg-black transition-transform duration-300 group-hover:scale-x-100 origin-center"></span>
                  </span>
                  {openMenu === "Journals" && renderDropdown("Journals", -570, journal)}
                </li></a>

              {/* NOTEBOOKS */}
              <a href="/">
                <li
                  className="relative group"
                  onMouseEnter={() => setOpenMenu("Notebooks")}
                  //onMouseLeave={() => setOpenMenu(null)}
                >
                  <span className="relative cursor-pointer">
                    Notebooks
                    <span className="absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 bg-black transition-transform duration-300 group-hover:scale-x-100 origin-center"></span>
                  </span>
                  {openMenu === "Notebooks" && renderDropdown("Notebooks", -670, notebooks)}
                </li></a>

              <a href="/starbucks">
                <li className="relative">
                  <span className="relative cursor-pointer group">
                    Odd Giraffe + Starbucks
                    <span className="absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 bg-black transition-transform duration-300 group-hover:scale-x-100 origin-center"></span>
                  </span>
                </li></a>

              <a href="/nykaa">
                <li className="relative">
                  <span className="relative cursor-pointer group">
                    Odd Giraffe + Nykaa
                    <span className="absolute left-0 -bottom-1 h-[2px] w-full scale-x-0 bg-black transition-transform duration-300 group-hover:scale-x-100 origin-center"></span>
                  </span>
                </li></a>
            </ul>
          </div>
        </nav>
      </header>

      {/* SEARCH DROPDOWN */}
      {searchOpen && (
        <SideDrawer
          side="left"
          onClose={() => setSearchOpen(false)}
          showHeader={false}
        >
          <div className="flex items-center gap-3 border-b pb-4">
            <Search />
            <input
              autoFocus
              type="text"
              placeholder="Search"
              className="flex-1 border px-4 py-2 text-lg outline-none"
            />
            <button onClick={() => setSearchOpen(false)}>
              <X />
            </button>
          </div>

          <div className="mt-10 text-sm text-gray-500">
            Start typing to search products
          </div>
        </SideDrawer>
      )}

      {mobileMenu && (
        <SideDrawer
          side="left"
          title="Menu"
          onClose={() => setMobileMenu(false)}
        >
          <ul className="space-y-5 text-[16px] font-normal">
            {[
              { label: "New In", href: "/home" },
              { label: "Diaries & Planners", href: "#" },
              { label: "Photobooks", href: "#" },
              { label: "2026 Planners", href: "/2026-planners" },
              { label: "Journals", href: "#" },
              { label: "Notebooks", href: "#" },
              { label: "Odd Giraffe + Starbucks", href: "/starbucks" },
              { label: "Odd Giraffe + Nykaa", href: "/nykaa" },
            ].map((item) => (
              <li
                key={item.label}
                className="border-b pb-2 "
              >
                <a href={item.href} className="block transition-colors hover:text-gray-600">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </SideDrawer>
      )}

      {/* CART DRAWER */}
      {cartOpen && (
  <SideDrawer
    side="right"
    title={`Your Bag (${cartItems.length} item${cartItems.length > 1 ? "s" : ""})`}
    onClose={() => setCartOpen(false)}
  >
    <div className="flex flex-col h-full">

      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center flex-1 text-center gap-4">
          <p className="text-lg font-medium">Your cart is empty</p>
          <button
            onClick={() => setCartOpen(false)}
            className="bg-black text-white px-6 py-3 hover:opacity-80 transition"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <>
          {/* ===== TOP NOTICE ===== */}
          <div className="bg-gray-100 p-5 text-[13px] leading-relaxed mb-6">
            <p className="font-semibold mb-1">
              Our Products Are Made To Order
            </p>
            <p className="text-black/70">
              At Odd Giraffe, we print on demand which means we don’t actually
              carry any stock — less waste and designs that are truly one of a kind.
            </p>
          </div>

          {/* ===== FREE SHIPPING ===== */}
          <div className="mb-6">
            <p className="text-[14px] font-medium mb-2">
              You are eligible for free shipping!
            </p>

            <div className="h-[8px] bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-yellow-400 w-full"></div>
            </div>
          </div>

          {/* ===== CART ITEMS ===== */}
          <div className="flex-1 overflow-y-auto space-y-6 pr-2">

            {cartItems.map((item, index) => (
              <div key={index} className="border p-4">

                <div className="flex gap-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-[120px] object-contain"
                  />

                  <div className="flex-1 text-[14px]">
                    <h3 className="font-semibold">
                      {item.title} ({item.quantity})
                    </h3>

                    <p className="text-[13px] text-black/60">
                      {item.binding || "Product"}
                    </p>

                    <div className="flex items-center gap-2 mt-2">
                      <span className="font-semibold">
                        Rs. {item.price}
                      </span>

                      <span className="line-through bg-yellow-300 px-1 text-[12px]">
                        Rs. {item.price + 200}
                      </span>
                    </div>

                    {item.firstName && (
                      <p className="mt-3 text-[13px] text-black/70">
                        {item.firstName} {item.lastName}
                      </p>
                    )}

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-4 mt-4">

                      <div className="flex items-center border">
                        <button
                          onClick={() => decreaseQty(index)}
                          className="px-3 py-1 text-lg hover:bg-gray-100 transition"
                        >
                          −
                        </button>

                        <span className="px-4 text-sm">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => increaseQty(index)}
                          className="px-3 py-1 text-lg hover:bg-gray-100 transition"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => decreaseQty(index)}
                        className="text-[13px] underline"
                      >
                        Remove
                      </button>

                    </div>

                  </div>
                </div>

              </div>
            ))}

          </div>

          {/* ===== SUBTOTAL SECTION ===== */}
          <div className="border-t pt-6 mt-6 text-[14px] space-y-2">

            <div className="flex justify-between">
              <span>Subtotal (tax included)</span>
              <span>Rs. {totalPrice}</span>
            </div>

            <div className="flex justify-between text-black/60">
              <span>Shipping (calculated in checkout)</span>
              <span>--</span>
            </div>

          </div>

          {/* ===== STICKY CHECKOUT ===== */}
          <div className="mt-6">

            <div className="flex justify-between text-[18px] font-semibold mb-4">
              <span>Subtotal:</span>
              <span>Rs. {totalPrice}</span>
            </div>

            <button
  onClick={() => {
    setCartOpen(false);
    navigate("/checkout");
  }}
  className="w-full bg-black text-white py-4 text-[16px] font-semibold"
>
  Proceed to checkout
</button>
          </div>

        </>
      )}

    </div>
  </SideDrawer>
)}

    </>
  );
}

function SideDrawer({
  title,
  children,
  onClose,
  side = "right",
  showHeader = true,
}) {
  const sideClasses = side === "left" ? "left-0" : "right-0";

  return (
    <div className="fixed inset-0 z-50 bg-black/40">
      <div
        className={`absolute top-0 ${sideClasses} h-full w-full sm:w-[420px] bg-white flex flex-col`}
      >
        {showHeader && (
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h2 className="font-semibold text-[16px]">{title}</h2>
            <button onClick={onClose} className="text-sm">
              Close
            </button>
          </div>
        )}

        {/* THIS IS THE CORRECT CONTENT WRAPPER */}
        <div
          className={`px-6 py-6 ${
            showHeader ? "h-[calc(100%-64px)]" : "h-full"
          } overflow-y-auto`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

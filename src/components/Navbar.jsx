import AmazonLogo from "./AmazonLogo";

function Navbar({
  cartCount,
  onCartClick,
  searchQuery,
  onSearchChange,
  darkMode,
  onToggleDark,
  selectedNavCategory,
  onNavCategoryChange,
  user,
  onAccountClick,
  onLogout,
}) {
  return (
    <>
      {/* ── TOP NAV ── */}
      <nav className="navbar">
        {/* Hamburger- (top-left) */}
        <button className="nav-hamburger">☰</button>

        {/* LOGO */}
        <a href="/" className="logo">
          <AmazonLogo />
        </a>

        {/* DELIVERY */}
        <div className="nav-delivery">
          <span className="delivery-top">Delivering to Pretoria</span>
          <span className="delivery-bottom">📍 Update location</span>
        </div>

        {/* SEARCH */}
        <div className="search-bar">
          <select
            className="search-category"
            value={selectedNavCategory}
            onChange={(e) => onNavCategoryChange(e.target.value)}
          >
            <option>All</option>
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Home</option>
            <option>Books</option>
            <option>Gaming</option>
            <option>Beauty</option>
            <option>Sports</option>
          </select>
          <input
            type="text"
            placeholder="Search Amazon.co.za"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
          />
          <button className="search-btn">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="nav-right">
          {/* Dark mode toggle */}
          <button className="dark-toggle" onClick={onToggleDark}>
            {darkMode ? "☀️" : "🌙"}
          </button>

          {/* Desktop account */}
          <div
            className="nav-account"
            onClick={user ? undefined : onAccountClick}
          >
            <span className="nav-label">
              {user ? `Hello, ${user.name.split(" ")[0]}` : "Hello, sign in"}
            </span>
            {user ? (
              <button className="sign-out-btn" onClick={onLogout}>
                Sign Out
              </button>
            ) : (
              <span className="nav-bold">Account & Lists ▾</span>
            )}
          </div>

          {/* Mobile account */}
          <div
            className="mobile-account"
            onClick={user ? undefined : onAccountClick}
          >
            <span className="mobile-signin-text">
              {user ? user.name.split(" ")[0] : "Sign in ›"}
            </span>
            {user ? (
              <button className="sign-out-btn" onClick={onLogout}>
                Sign Out
              </button>
            ) : (
              <span className="mobile-person-icon">👤</span>
            )}
          </div>

          {/* Returns */}
          <div className="nav-account nav-returns">
            <span className="nav-label">Returns</span>
            <span className="nav-bold">& Orders</span>
          </div>

          {/* Cart */}
          <button className="cart-btn" onClick={onCartClick}>
            <div className="cart-icon-wrap">
              🛒
              <span className="cart-badge">{cartCount}</span>
            </div>
            <span className="nav-bold nav-basket-label">Basket</span>
          </button>
        </div>
      </nav>

      {/* ── SECOND NAV ── */}
      <div className="navbar-second">
        <button className="nav2-all">☰ All</button>
        <a href="#">Customer Service</a>
        <a href="#">Today's Deals</a>
        <a href="#">Keep Shopping For</a>
        <a href="#">Everyday Essentials</a>
        <a href="#">Best Sellers</a>
        <a href="#">Shop Mzansi</a>
        <a href="#">Gift Cards</a>
        <a href="#">Sell</a>
      </div>

      {/* ── MOBILE DELIVERY BAR — */}
      <div className="mobile-delivery-bar">
        📍 Delivering to Pretoria 0152 – Update location ∨
      </div>
    </>
  );
}

export default Navbar;

import { useState, useEffect, useSyncExternalStore } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import CategoryCards from "./components/CategoryCards";
import ProductGrid from "./components/ProductGrid";
import CartPanel from "./components/CartPanel";
import { products } from "./data/products";
import Footer from "./components/Footer";
import LoginPage from "./components/LoginPage";
import CheckoutPage, {
  subscribeCheckout,
  getCheckoutOpen,
  setCheckoutOpen,
} from "./components/CheckoutPage";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedNavCategory, setSelectedNavCategory] = useState("All");

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleLogin = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
    setLoginOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  // Search + category filter combined
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      searchQuery.trim() === "" ||
      product.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Scroll to products when searching
  useEffect(() => {
    if (searchQuery.trim() !== "") {
      document
        .querySelector(".product-section")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  }, [searchQuery]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const checkoutOpen = useSyncExternalStore(
    subscribeCheckout,
    getCheckoutOpen,
    getCheckoutOpen
  );

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((prev) => !prev)}
        selectedNavCategory={selectedNavCategory}
        onNavCategoryChange={(cat) => {
          setSelectedNavCategory(cat);
          setSelectedCategory(cat);
        }}
        user={user}
        onAccountClick={() => setLoginOpen(true)}
        onLogout={handleLogout}
      />

      <main>
        <Hero />
        <div className="cards-bg">
          <CategoryCards />
        </div>
        <Categories
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        <ProductGrid products={filteredProducts} onAddToCart={addToCart} />
      </main>

      {cartOpen && (
        <CartPanel
          cart={cart}
          onClose={() => setCartOpen(false)}
          onRemove={removeFromCart}
          onUpdateQuantity={updateQuantity}
        />
      )}

      {loginOpen && (
        <LoginPage onLogin={handleLogin} onClose={() => setLoginOpen(false)} />
      )}

      {checkoutOpen && (
        <CheckoutPage
          cart={cart}
          onContinueShopping={() => setCheckoutOpen(false)}
        />
      )}

      <Footer />
    </div>
  );
}

export default App;

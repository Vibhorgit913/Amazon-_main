import React from "react";
import "./App.css";

import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Signup from "./pages/SignUp";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/cart";
import Orders from "./pages/orders";
import Account from "./pages/Account";
import Fashion from "./pages/Fashion";
import RufusAI from "./pages/RufusAI";

function Home() {
  return (
    <div className="app">

      {/* TOP NAVBAR */}
      <header className="navbar">

        <div className="logo">
          <Link to="/" className="logo-link">
            <h2>MegaMart</h2>
            <span>shop everything</span>
          </Link>
        </div>

        <div className="location">
          <small>Deliver to</small>
          <h4>📍 India</h4>
        </div>

        <div className="search">
          <select>
            <option>All</option>
            <option>Electronics</option>
            <option>Fashion</option>
            <option>Books</option>
          </select>

          <input type="text" placeholder="Search MegaMart" />
          <button>🔍</button>
        </div>

        <div className="language">🌐 EN</div>

        <div className="account">
          <small>Hello, sign in</small>
          <Link to="/login">Account & Lists</Link>
        </div>

        <div className="orders">
          <small>Returns</small>
          <Link to="/orders">& Orders</Link>
        </div>

        <div className="cart">
          <Link to="/cart">🛒 Cart</Link>
        </div>

      </header>

      {/* SECOND NAVBAR */}
      <nav className="sub-navbar">

        <Link to="/products">☰ All</Link>
        <Link to="/products">Today's Deals</Link>
        <Link to="/products">Best Sellers</Link>
        <Link to="/products">New Releases</Link>
        <Link to="/products">Customer Service</Link>
        <Link to="/fashion">Fashion</Link>
        <Link to="/rufus">Rufus AI</Link>

      </nav>

      {/* HERO BANNER */}
      <section className="hero">

        <div className="hero-content">
          <h1>Welcome to MegaMart</h1>
          <h2>Everything You Need, All in One Place.</h2>

          <p>
            Discover amazing products, exciting offers
            and the best shopping experience.
          </p>

          <Link to="/products">
            <button>Shop Now →</button>
          </Link>
        </div>

      </section>

      {/* CATEGORIES */}
      <section className="categories">

        <Link to="/fashion" className="category-card">
          <h2>Fashion for Men</h2>
          <div className="category-image">👕</div>
          <p>Explore Men's Collection</p>
        </Link>

        <Link to="/fashion" className="category-card">
          <h2>Fashion for Women</h2>
          <div className="category-image">👗</div>
          <p>Discover New Styles</p>
        </Link>

        <Link to="/fashion" className="category-card">
          <h2>Kids Collection</h2>
          <div className="category-image">🧸</div>
          <p>Explore Kids Products</p>
        </Link>

        <Link to="/electronics" className="category-card">
          <h2>Electronics</h2>
          <div className="category-image">🎧</div>
          <p>Latest Gadgets</p>
        </Link>

      </section>

      {/* RUFUS AI BANNER */}
      <section className="rufus-banner">
        <div>
          <h2>✨ Meet Rufus AI</h2>
          <p>
            Your AI shopping assistant.
            Discover products and explore shopping ideas.
          </p>
          <Link to="/rufus">Try Rufus AI →</Link>
        </div>

        <div className="rufus-icon">🤖</div>
      </section>

      {/* PRODUCTS */}
      <section className="products">

        <h2>Popular Shopping Categories</h2>

        <div className="product-container">

          <Link to="/products" className="product-card">
            <div>📱</div>
            <h3>Smartphones</h3>
            <p>Explore Mobile Phones</p>
          </Link>

          <Link to="/products" className="product-card">
            <div>💻</div>
            <h3>Laptops</h3>
            <p>Explore Computers</p>
          </Link>

          <Link to="/products" className="product-card">
            <div>⌚</div>
            <h3>Smart Watches</h3>
            <p>Explore Accessories</p>
          </Link>

          <Link to="/products" className="product-card">
            <div>🏠</div>
            <h3>Home Products</h3>
            <p>Explore Home Essentials</p>
          </Link>

        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <h2>MegaMart</h2>
        <p>Your Favourite Online Shopping Destination</p>
        <p>© 2026 MegaMart. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route path="/products" element={<AllProducts />} />
        <Route path="/product/:id" element={<ProductDetails />} />

        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/orders" element={<Orders />} />

        <Route path="/account" element={<Account />} />

        <Route path="/fashion" element={<Fashion />} />
        <Route path="/electronics" element={<Electronics />} />

        <Route path="/rufus" element={<RufusAI />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
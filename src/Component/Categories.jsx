import { useState, useContext } from "react";
import Navbar from "../Component/Navbar";
import "../index.css";
import { useNavigate } from "react-router-dom";
import { MyContext } from "../App";

import back_img from "../assets/cats_cards/back_img.png";
import home from "../assets/cats_cards/home.png";
import side_arrow from "../assets/cats_cards/side_arrow.png";
import image1 from "../assets/cats_cards/image1.png";
import image2 from "../assets/cats_cards/image2.png";
import image3 from "../assets/cats_cards/image3.png";
import image4 from "../assets/cats_cards/image4.png";
import image5 from "../assets/cats_cards/image5.png";
import image6 from "../assets/cats_cards/image6.png";
import image7 from "../assets/cats_cards/image7.png";
import image8 from "../assets/cats_cards/image8.png";
import image9 from "../assets/cats_cards/image9.png";
import image10 from "../assets/cats_cards/image10.png";
import image11 from "../assets/cats_cards/image11.png";
import image12 from "../assets/cats_cards/image12.png";
import Whistleheart from "../assets/Component 1.png";

import FilterSidebar from "../Component/filter";
import Footer from "./Footer";

function Categories() {
  const navigate = useNavigate();
  const { addcart, setAddcart } = useContext(MyContext);
  const [showDropdown, setShowDropdown] = useState(false);
  const [sortOption, setSortOption] = useState(null);
  const [wishlist, setWishlist] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [filteredBySidebar, setFilteredBySidebar] = useState([]);

  const toggleDropdown = () => setShowDropdown((prev) => !prev);

  const originalProducts = [
    { img: image1, title: "Terracotta", category: "Terracotta", desc: "Earthy charm for homes", price: 899, rating: 4.2, dateAdded: "2023-07-01" },
    { img: image2, title: "Clay", category: "Clay", desc: "Light with tradition", price: 499, rating: 4.5, dateAdded: "2023-08-15" },
    { img: image3, title: "Ceramic", category: "Ceramic", desc: "Sip with elegance", price: 1299, rating: 4.7, dateAdded: "2023-09-10" },
    { img: image4, title: "Terracotta", category: "Terracotta", desc: "Rustic dining delight", price: 399, rating: 3.8, dateAdded: "2023-06-20" },
    { img: image5, title: "Clay", category: "Clay", desc: "Stay cool naturally", price: 999, rating: 4.0, dateAdded: "2023-05-05" },
    { img: image6, title: "Terracotta", category: "Terracotta", desc: "Rustic dining delight", price: 399, rating: 3.8, dateAdded: "2023-06-20" },
    { img: image7, title: "Clay", category: "Clay", desc: "Nature’s perfect holder", price: 299, rating: 4.1, dateAdded: "2023-04-10" },
    { img: image8, title: "Ceramic", category: "Ceramic", desc: "Handcrafted beauty", price: 799, rating: 4.3, dateAdded: "2023-07-22" },
    { img: image9, title: "Clay", category: "Clay", desc: "Naturally cool & healthy", price: 599, rating: 4.4, dateAdded: "2023-08-01" },
    { img: image10, title: "Clay", category: "Clay", desc: "Handcrafted ceramic diffuser for essential oils", price: 199, rating: 3.9, dateAdded: "2023-09-01" },
    { img: image11, title: "Earthenware", category: "Earthenware", desc: "Sip the tradition", price: 349, rating: 4.0, dateAdded: "2023-03-12" },
    { img: image12, title: "Ceramic", category: "Ceramic", desc: "Crafted with care", price: 459, rating: 4.6, dateAdded: "2023-06-28" },
  ];

  if (filteredBySidebar.length === 0) setFilteredBySidebar(originalProducts);

  let filteredProducts = filteredBySidebar.filter((product) =>
    selectedCategory === "All" ? true : product.category === selectedCategory
  );

  if (sortOption) {
    if (sortOption === "priceLowHigh") filteredProducts = filteredProducts.slice().sort((a, b) => a.price - b.price);
    else if (sortOption === "priceHighLow") filteredProducts = filteredProducts.slice().sort((a, b) => b.price - a.price);
    else if (sortOption === "highestRated") filteredProducts = filteredProducts.slice().sort((a, b) => b.rating - a.rating);
    else if (sortOption === "newArrivals") filteredProducts = filteredProducts.slice().sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
  }

  const handleAddToCart = (product) => {
    if (!addcart.find((item) => item.title === product.title)) {
      setAddcart([...addcart, product]);
      alert(`${product.title} added to cart!`);
    } else {
      alert(`${product.title} is already in cart.`);
    }
  };

  const handleWishlistToggle = (productTitle) => {
    if (wishlist.includes(productTitle)) {
      setWishlist(wishlist.filter((item) => item !== productTitle));
    } else {
      setWishlist([...wishlist, productTitle]);
    }
  };

  // 🎨 Styles
  const stylesheet = {
    breadcrumb: { display: "flex", alignItems: "center", padding: "10px", gap: "8px" },
    breadcrumbIcon: { height: "20px" },
    heroContainer: { position: "relative", width: "100%" },
    heroImage: { width: "100%" },
    heroText: {
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      color: "#F5E4D7",
      textAlign: "center",
      maxWidth: "800px",
    },
    heroTitle: { fontSize: "40px", margin: 0 },
    heroSubtitle: { fontSize: "24px" },
    filters: { display: "flex", flexWrap: "wrap", gap: "20px", padding: "30px 20px", alignItems: "center" },
    dropdownContainer: { position: "relative" },
    dropdownList: {
      position: "absolute",
      top: "100%",
      left: 0,
      background: "#fff",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
      padding: "8px",
      borderRadius: "6px",
    },
    dropdownItem: { padding: "8px", listStyle: "none", cursor: "pointer" },
    buttonBase: {
      padding: "10px 20px",
      fontSize: "16px",
      border: "1px solid black",
      borderRadius: "20px",
      cursor: "pointer",
      fontWeight: 500,
      backgroundColor: "transparent",
      color: "#E94052",
      transition: "all 0.3s ease",
    },
    buttonActive: { backgroundColor: "#E94052", color: "#fff" },
    productGrid: {
      display: "flex",
      flexWrap: "wrap",
      gap: "40px",
      justifyContent: "center",
      padding: "40px 20px",
    },
    card: {
      width: "250px",
      borderRadius: "10px",
      overflow: "hidden",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      backgroundColor: "#fff",
      display: "flex",
      flexDirection: "column",
      position: "relative",
      transition: "all 0.3s ease",
    },
    cardHover: {
      transform: "scale(1.05)",
      boxShadow: "0 8px 16px rgba(0, 0, 0, 0.15)",
    },
    image: { width: "100%", height: "200px", objectFit: "cover" },
    wishlistIcon: {
      position: "absolute",
      top: "20px",
      right: "10px",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
    cardContent: { padding: "15px", textAlign: "center", backgroundColor: "#8AB6B0" },
    titleText: { fontSize: "18px", fontWeight: "600", color: "#142A46", marginBottom: "8px" },
    categoryText: { fontSize: "14px", color: "#142A46" },
    descriptionText: { fontSize: "14px", color: "#142A46", fontStyle: "italic", margin: "6px 0" },
    priceText: { fontSize: "16px", fontWeight: "700", color: "#142A46" },
    addToCartBtn: {
      marginTop: "10px",
      padding: "8px 16px",
      border: "none",
      borderRadius: "20px",
      backgroundColor: "#E94052",
      color: "white",
      fontWeight: "600",
      cursor: "pointer",
      transition: "0.3s ease",
    },
  };

  return (
    <div>
      <Navbar />

      {/* Breadcrumb */}
      <div style={stylesheet.breadcrumb}>
        <img src={home} alt="Home" style={stylesheet.breadcrumbIcon} />
        <p>Home</p>
        <img src={side_arrow} alt="Arrow" style={stylesheet.breadcrumbIcon} />
        <p>Clay & Pottery</p>
      </div>

      {/* Hero Section */}
      <div style={stylesheet.heroContainer}>
        <img src={back_img} alt="Category Background" style={stylesheet.heroImage} />
        <div style={stylesheet.heroText}>
          <h1 style={stylesheet.heroTitle}>🏺 Clay & Pottery</h1>
          <p style={stylesheet.heroSubtitle}>
            Discover timeless hand-thrown ceramics, planters, and vessels crafted with care.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div style={stylesheet.filters}>
        {["All", "Terracotta", "Clay", "Ceramic", "Earthenware"].map((category) => (
          <button
            key={category}
            style={{
              ...stylesheet.buttonBase,
              ...(selectedCategory === category ? stylesheet.buttonActive : {}),
            }}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}

        <div style={stylesheet.dropdownContainer}>
          <button style={stylesheet.buttonBase} onClick={toggleDropdown}>
            Popular
          </button>
          {showDropdown && (
            <ul style={stylesheet.dropdownList}>
              <li onClick={() => setSortOption("priceLowHigh")} style={stylesheet.dropdownItem}>
                Price: Low to High
              </li>
              <li onClick={() => setSortOption("priceHighLow")} style={stylesheet.dropdownItem}>
                Price: High to Low
              </li>
              <li onClick={() => setSortOption("highestRated")} style={stylesheet.dropdownItem}>
                Highest Rated
              </li>
              <li onClick={() => setSortOption("newArrivals")} style={stylesheet.dropdownItem}>
                New Arrivals
              </li>
            </ul>
          )}
        </div>

        <FilterSidebar products={originalProducts} onFilter={setFilteredBySidebar} />
      </div>

      {/* Product Grid */}
      <div style={stylesheet.productGrid}>
        {filteredProducts.length === 0 ? (
          <p>No products match your filters.</p>
        ) : (
          filteredProducts.map((cur, i) => (
            <div
              key={i}
              style={stylesheet.card}
              onMouseEnter={(e) =>
                Object.assign(e.currentTarget.style, stylesheet.cardHover)
              }
              onMouseLeave={(e) =>
                Object.assign(e.currentTarget.style, { transform: "scale(1)", boxShadow: stylesheet.card.boxShadow })
              }
            >
              <img src={cur.img} alt={cur.title} style={stylesheet.image} />

              {/* ❤️ Wishlist Icon */}
              <div
                style={{
                  ...stylesheet.wishlistIcon,
                  filter: wishlist.includes(cur.title)
                    ? "invert(27%) sepia(90%) saturate(6379%) hue-rotate(345deg) brightness(97%) contrast(120%)"
                    : "invert(0%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(100%) contrast(100%)",
                }}
                onClick={() => handleWishlistToggle(cur.title)}
              >
                <img src={Whistleheart} alt="Wishlist" style={{ width: "24px", transition: "0.3s ease" }} />
              </div>

              <div style={stylesheet.cardContent}>
                <p style={stylesheet.titleText}>{cur.title}</p>
                <p style={stylesheet.categoryText}>{cur.category}</p>
                <p style={stylesheet.descriptionText}>"{cur.desc}"</p>
                <p style={stylesheet.priceText}>₹{cur.price}</p>
                <button style={stylesheet.addToCartBtn} onClick={() => handleAddToCart(cur)}>
                  Add to Cart
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <Footer />
    </div>
  );
}

export default Categories;

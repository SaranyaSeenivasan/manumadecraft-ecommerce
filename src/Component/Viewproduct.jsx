import { useState } from "react";
import { FaStar } from "react-icons/fa";
import Navbar from "./Navbar";
import image1 from "../assets/view_product/image1.png";
import image2 from "../assets/view_product/image2.png";
import image3 from "../assets/view_product/image3.png";
import image4 from "../assets/view_product/image4.png";
import ProductDetails from "./ProductDetails";
import "../index.css";
import { useNavigate } from "react-router-dom";

export default function Viewproduct() {
  const [quantity, setQuantity] = useState(1);
   const navi=useNavigate()

  const product = {
    title: "Terracotta Vase – Earthy Elegance",
    category: "Terracotta",
    status: "In Stock",
    rating: 4.5,
    reviews: 32,
    price: 899,
    description:
      "This handcrafted terracotta vase brings timeless charm with its natural earthy tones and smooth finish. Perfect for fresh blooms or as a standalone décor piece, it adds warmth and authenticity to any space while showcasing the artistry of traditional clay craft.",
    images: [image1, image2, image3, image4],
  };

  // State for dynamic main image
  const [selectedImage, setSelectedImage] = useState(image1);

  return (
    <div>
      <Navbar />
      <div style={styles.container}>
        {/* Left: Main Image + Thumbnails */}
        <div style={styles.imagesSection}>
          <img
            src={selectedImage}
            alt={product.title}
            style={styles.mainImage}
          />

          <div style={styles.thumbnailRow}>
            {product.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`Thumbnail ${i + 1}`}
                onClick={() => setSelectedImage(img)}
                style={{
                  ...styles.thumbnail,
                  border:
                    selectedImage === img
                      ? "2px solid #d97706"
                      : "2px solid transparent",
                }}
              />
            ))}
          </div>
        </div>

        {/* Right: Product Info */}
        <div style={styles.infoSection}>
          <div style={styles.tags}>
            <span style={{ ...styles.tag, ...styles.category }}>
              {product.category}
            </span>
            <span style={{ ...styles.tag, ...styles.status }}>
              {product.status}
            </span>
          </div>

          <h1 style={styles.title}>{product.title}</h1>

          <div style={styles.rating}>
            <FaStar style={styles.star} />
            <span>{product.rating}</span>
            <span style={styles.reviews}>({product.reviews} reviews)</span>
          </div>

          <p style={styles.price}>₹{product.price}</p>
          <p style={styles.description}>{product.description}</p>

          <div style={styles.quantityRow}>
            <span>Quantity</span>
            <div style={styles.quantityBox}>
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                style={styles.qtyBtn}
              >
                –
              </button>
              <span style={styles.qtyValue}>{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                style={styles.qtyBtn}
              >
                +
              </button>
            </div>
          </div>

          <div style={styles.buttons}>
            <button style={styles.addToCart}>Add to Cart</button>
            <button style={styles.buyNow}   onClick={() => navi("/shipping")}>Buy Now</button>
          </div>

          <div style={styles.features}>
            <div>
              <p style={styles.featureTitle}>🚚 Free Shipping</p>
              <p style={styles.featureText}>On orders over ₹500</p>
            </div>
            <div>
              <p style={styles.featureTitle}>✔️ Authentic</p>
              <p style={styles.featureText}>Handcrafted guarantee</p>
            </div>
            <div>
              <p style={styles.featureTitle}>↩️ Easy Returns</p>
              <p style={styles.featureText}>30-day policy</p>
            </div>
          </div>
        </div>
      </div>
      <ProductDetails/>
    </div>
  );
}

const styles = {
  container: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "2rem",
    maxWidth: "1200px",
    margin: "2rem auto",
    padding: "1rem",
    alignItems: "flex-start",
  },
  imagesSection: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
  },
  mainImage: {
    width: "400px",
    height: "400px",
    objectFit: "cover",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
    marginBottom: "1rem",
  },
  thumbnailRow: {
    display: "flex",
    gap: "1rem",
    flexWrap: "wrap",
  },
  thumbnail: {
    width: "80px",
    height: "80px",
    objectFit: "cover",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "border 0.2s",
  },
  infoSection: {
    alignSelf: "flex-start",
  },
  tags: {
    display: "flex",
    gap: "1rem",
    marginBottom: "0.5rem",
  },
  tag: {
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "0.9rem",
  },
  category: {
    background: "#f3f4f6",
    color: "#374151",
  },
  status: {
    background: "#dcfce7",
    color: "#166534",
  },
  title: {
    fontSize: "1.8rem",
    fontWeight: "bold",
    marginBottom: "0.5rem",
  },
  rating: {
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
    marginBottom: "1rem",
  },
  star: {
    color: "#fbbf24",
  },
  reviews: {
    color: "#6b7280",
    fontSize: "0.9rem",
  },
  price: {
    fontSize: "1.8rem",
    color: "#dc2626",
    fontWeight: "bold",
    marginBottom: "1rem",
  },
  description: {
    color: "#374151",
    lineHeight: "1.6",
    marginBottom: "1.5rem",
  },
  quantityRow: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    marginBottom: "1.5rem",
  },
  quantityBox: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #d1d5db",
    borderRadius: "6px",
  },
  qtyBtn: {
    padding: "0.5rem 1rem",
    fontSize: "1.2rem",
    border: "none",
    background: "#f3f4f6",
    cursor: "pointer",
  },
  qtyValue: {
    padding: "0 1.2rem",
  },
  buttons: {
    display: "flex",
    gap: "1rem",
    marginBottom: "2rem",
  },
  addToCart: {
    flex: 1,
    background: "#16a34a",
    color: "white",
    padding: "0.8rem",
    borderRadius: "6px",
    border: "none",
    fontSize: "1rem",
    cursor: "pointer",
  },
  buyNow: {
    flex: 1,
    background: "#1e3a8a",
    color: "white",
    padding: "0.8rem",
    borderRadius: "6px",
    border: "none",
    fontSize: "1rem",
    cursor: "pointer",
  },
  features: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "1rem",
    textAlign: "center",
  },
  featureTitle: {
    fontWeight: "bold",
  },
  featureText: {
    color: "#6b7280",
    fontSize: "0.9rem",
  },
};

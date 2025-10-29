import "../index.css";
import { useContext } from "react";
import { MyContext } from "../App";
import Clay from "../assets/clayplanter.png";
import handwoven from "../assets/handwoven.png";
import Vintage from "../assets/vintageLeather.png";
import waterBottle from "../assets/waterBottle.png";
import Jewellybox from "../assets/JewelleryBox.png";
import Whistleheart from "../assets/Component 1.png";

function Dashboard3() {
  const { addcart, setAddcart, wishlist, setWishlist } = useContext(MyContext);

  const headingStyle = {
    color: "#E94052",
    fontSize: "36px",
    margin: "0 0 6px 70px",
  };

  const underlineStyle = {
    width: "200px",
    height: "3px",
    backgroundColor: "#E94052",
    borderRadius: "2px",
    marginTop: "4px",
    marginLeft: "70px",
  };

  const imageStyle = {
    width: "420px",
    height: "300px",
    borderTopLeftRadius: "20px",
    borderTopRightRadius: "20px",
    objectFit: "cover",
  };

  const cardContainer = {
    position: "relative",
    width: "420px",
    flexShrink: 0,
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  };

  const wishlistIcon = {
    position: "absolute",
    top: "20px",
    left: "350px",
    borderRadius: "50%",
    padding: "6px",
    cursor: "pointer",
  };

  const pcard = {
    backgroundColor: "#8AB6B0",
    position: "relative",
    bottom: "20px",
    padding: "10px",
    color: "#142A46",
    borderBottomLeftRadius: "20px",
    borderBottomRightRadius: "20px",
  };

  const buttonStyle = {
    backgroundColor: "#142A46",
    color: "white",
    border: "none",
    borderRadius: "12px",
    height: "50px",
    width: "150px",
    fontSize: "18px",
    marginTop: "10px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  };

  // Product list
  const cards = [
    {
      img: Clay,
      title: "Mini Clay Planter",
      category: "Home Decor",
      desc: "Perfect for succulents & tiny plants",
      price: "₹199",
      priceNum: 199,
    },
    {
      img: handwoven,
      title: "Handwoven Indigo Scarf",
      category: "Textile & Lifestyle",
      desc: "Freshly Crafted - Indigo Elegance",
      price: "₹1299",
      priceNum: 1299,
    },
    {
      img: Vintage,
      title: "Vintage Leather Messenger",
      category: "Leather Goods",
      desc: "Leather bags with adjustable strap",
      price: "₹4200",
      priceNum: 4200,
    },
    {
      img: Jewellybox,
      title: "Wooden Jewelry Box",
      category: "Gifts",
      desc: "Perfect keepsake for your treasures",
      price: "₹849",
      priceNum: 849,
    },
    {
      img: waterBottle,
      title: "Clay Water Bottle (1L)",
      category: "Clay & Potter",
      desc: "Naturally cool & healthy",
      price: "₹599",
      priceNum: 599,
    },
  ];

  // ✅ Add to cart with quantity tracking
  const handleAddToCart = (product) => {
    const existing = addcart.find((item) => item.title === product.title);

    if (existing) {
      setAddcart(
        addcart.map((item) =>
          item.title === product.title
            ? { ...item, quantity: (item.quantity || 1) + 1 }
            : item
        )
      );
      alert(`Quantity updated for ${product.title}`);
    } else {
      setAddcart([
        ...addcart,
        { ...product, price: product.priceNum, quantity: 1 },
      ]);
      alert(`${product.title} added to cart!`);
    }
  };

  // ❤️ Wishlist toggle
  const handleWishlist = (product) => {
    if (wishlist.find((item) => item.title === product.title)) {
      setWishlist(wishlist.filter((item) => item.title !== product.title));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  return (
    <div>
      {/* Section Header */}
      <div
        style={{
          marginTop: "60px",
          marginLeft: "30px",
          marginRight: "30px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div>
          <p style={headingStyle}>New Arrivals</p>
          <div style={underlineStyle}></div>
        </div>
      </div>

      {/* Product Cards */}
      <div className="dash3-cont">
        {cards.map((card, index) => {
          const isInWishlist = wishlist.some(
            (item) => item.title === card.title
          );

          return (
            <div key={index} style={cardContainer} className="container">
              {/* Wishlist Icon */}
              <div style={wishlistIcon} onClick={() => handleWishlist(card)}>
                <img
                  src={Whistleheart}
                  alt="Wishlist"
                  style={{
                    width: "32px",
                    height: "32px",
                    filter: isInWishlist
                      ? "invert(22%) sepia(100%) saturate(5000%) hue-rotate(340deg)"
                      : "none",
                    transition: "filter 0.3s ease",
                  }}
                />
              </div>

              {/* Product Image */}
              <img style={imageStyle} src={card.img} alt={card.title} />

              {/* Product Details */}
              <div style={pcard}>
                <p style={{ fontSize: "24px", fontWeight: "bold" }}>
                  {card.title}
                </p>
                <p style={{ fontSize: "20px" }}>{card.category}</p>
                <p style={{ fontSize: "16px", fontStyle: "italic" }}>
                  "{card.desc}"
                </p>
                <p style={{ fontSize: "20px" }}>
                  <b>Price:</b> {card.price}
                </p>

                {/* Add to Cart Button */}
                <button
                  style={buttonStyle}
                  onMouseOver={(e) =>
                    (e.currentTarget.style.backgroundColor = "#E94052")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.backgroundColor = "#142A46")
                  }
                  onClick={() => handleAddToCart(card)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Dashboard3;

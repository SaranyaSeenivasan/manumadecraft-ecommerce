import "../index.css";
import Diffuser from "../assets/Diffuser.png";
import Candleholder from "../assets/Candleholder.png";
import Tray from "../assets/Tray.png";
import Aleovera from "../assets/Aleovera.png";
import Embroidary from "../assets/embroidary.png";
import Whistleheart from "../assets/Component 1.png";
import { useContext } from "react";
import { MyContext } from "../App";

function Dashboard4() {
  const { addcart, setAddcart, wishlist, setWishlist } = useContext(MyContext);

  const headingStyle = {
    color: "#E94052",
    fontSize: "36px",
    margin: "0 0 6px 0",
    marginLeft: "70px",
  };

  const underlineStyle = {
    width: "160px",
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

  const cardTitle = { fontSize: "24px" };
  const cardCategory = { fontSize: "20px" };
  const cardDesc = { fontSize: "16px" };
  const prize = { fontSize: "20px" };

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

  // Card data
  const cards = [
    {
      img: Diffuser,
      title: "Clay Aroma Diffuser",
      category: "Clay & Pottery",
      desc: "Handcrafted ceramic diffuser for essential oils",
      price: 299,
    },
    {
      img: Candleholder,
      title: "Handwoven Indigo Scarf",
      category: "Textile & Lifestyle",
      desc: "Freshly Crafted - Indigo Elegance",
      price: 1299,
    },
    {
      img: Tray,
      title: "Candle Holder",
      category: "Wood & Bamboo",
      desc: "Polished bamboo tray, eco-friendly & durable",
      price: 359,
    },
    {
      img: Embroidary,
      title: "Thread Embroidered Cushion",
      category: "Textiles & Lifestyle",
      desc: "Vibrant designs stitched by hand",
      price: 799,
    },
    {
      img: Aleovera,
      title: "Organic Aloe Vera Skin Cream",
      category: "Wellness & Selfcare",
      desc: "Handmade hydrating cream with natural ingredients",
      price: 650,
    },
  ];

  // ✅ Add to cart (quantity update)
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
      setAddcart([...addcart, { ...product, quantity: 1 }]);
      alert(`${product.title} added to cart!`);
    }
  };

  // ✅ Wishlist toggle
  const handleWishlist = (product) => {
    if (wishlist.find((item) => item.title === product.title)) {
      setWishlist(wishlist.filter((item) => item.title !== product.title));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  return (
    <div>
      {/* Header */}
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
          <p style={headingStyle}>Our Picks</p>
          <div style={underlineStyle}></div>
        </div>
      </div>

      {/* Cards Container (kept same class for layout) */}
      <div className="dash3-cont">
        {cards.map((card, index) => {
          const isInWishlist = wishlist.some(
            (item) => item.title === card.title
          );
          return (
            <div key={index} style={cardContainer} className="container">
              {/* Wishlist icon */}
              <div style={wishlistIcon} onClick={() => handleWishlist(card)}>
                <img
                  src={Whistleheart}
                  alt="Wishlist Icon"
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

              {/* Product image */}
              <img style={imageStyle} src={card.img} alt={card.title} />

              {/* Product details */}
              <div style={pcard}>
                <p style={cardTitle}>
                  <b>{card.title}</b>
                </p>
                <p style={cardCategory}>{card.category}</p>
                <p style={cardDesc}>
                  <i>"{card.desc}"</i>
                </p>
                <p style={prize}>
                  <b>Price:</b> ₹{card.price}
                </p>

                {/* Add to cart button */}
                <button
                  style={buttonStyle}
                  className="cartbutton"
                  onMouseOver={(e) =>
                    (e.currentTarget.style.backgroundColor = "#E94052")
                  }
                  onMouseOut={(e) =>
                    (e.currentTarget.style.backgroundColor = "#142A46")
                  }
                  onClick={() => handleAddToCart(card)}
                >
                  Add to cart
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Dashboard4;

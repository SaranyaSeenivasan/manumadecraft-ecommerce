import ClayPottery from "../assets/clay&potary.png";
import HomeDecor from "../assets/homeDecor.png";
import Jewellery from "../assets/jewellery.png";
import Textile from "../assets/textile.png";
import Art from "../assets/art.png";
import EcoFriendly from "../assets/eco&friendly.png";
import Gift from "../assets/gifts.png";
import Wood from "../assets/wood.png";
import Leather from "../assets/leather.png";
import Selfcare from "../assets/selfcare.png";
import Toys from "../assets/toys.png";
import Musical from "../assets/musical.png";
import { useNavigate } from "react-router-dom";
import "../index.css";

function Dashboard2() {
  const navigate = useNavigate();

  const imagestyle = {
    height: "250px",
    width: "250px",
    borderRadius: "20px",
    objectFit: "cover",
  };

  const overlayStyle = {
    height: "75px",
    width: "250px",
    backgroundColor: "rgba(0, 0, 0, 0.2)",
    borderRadius: "0 0 20px 20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    position: "absolute",
    bottom: "0",
    border: "none",
  };

  const pstyle = {
    fontSize: "20px",
    color: "white",
    margin: "6px 0 2px 0",
    fontWeight: "700",
  };

  const p2style = {
    fontSize: "14px",
    color: "white",
    margin: 0,
  };

  const cardStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "relative",
    cursor: "pointer", // so it looks clickable
  };

  const categories = [
    { img: ClayPottery, title: "Clay & Pottery", desc: "Ceramics, pots, kitchenware", onClick: () => navigate("/Category") },
    { img: HomeDecor, title: "Home Decor", desc: "Decor, wall art & miniatures", onClick: () => navigate("/Category")  },
    { img: Jewellery, title: "Handmade Jewelry", desc: "Earrings & necklaces", onClick: () => navigate("/Category")  },
    { img: Textile, title: "Textiles & Lifestyle", desc: "Clothing, fashion & daily style", onClick: () => navigate("/Category")  },
    { img: Wood, title: "Wood & Bamboo", desc: "Tables & kitchenware", onClick: () => navigate("/Category")  },
    { img: Art, title: "Stationery & Art", desc: "Painted books & paper goods", onClick: () => navigate("/Category")  },
    { img: EcoFriendly, title: "Eco-Friendly", desc: "Reusable, natural & sustainable", onClick: () => navigate("/Category")  },
    { img: Gift, title: "Gifts", desc: "Unique gifts", onClick: () => navigate("/Category")  },
    { img: Leather, title: "Leather Goods", desc: "Crafted in genuine leather", onClick: () => navigate("/Category")  },
    { img: Selfcare, title: "Wellness & Self-Care", desc: "Organic creams, soaps", onClick: () => navigate("/Category")  },
    { img: Toys, title: "Handmade Toys", desc: "Wooden & soft toys", onClick: () => navigate("/Category")  },
    { img: Musical, title: "Musical Instruments", desc: "Traditional sounds", onClick: () => navigate("/Category")  },
  ];

  return (
    <div id="categories"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        marginTop: "40px",
        textAlign: "center",
      }}
    >
      {/* Title + Underline */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <p
          style={{
            fontSize: "36px",
            color: "#E94052",
            fontWeight: "200",
            margin: "0 0 6px 0",
          }}
        >
          Categories You’ll Love
        </p>
        <div
          style={{
            width: "390px",
            height: "3px",
            backgroundColor: "#E94052",
            margin: "0 auto",
            borderRadius: "2px",
          }}
        ></div>
      </div>

      {/* Subtitle */}
      <p
        style={{
          fontSize: "24px",
          maxWidth: "762px",
          color: "#3D3D3D",
          marginBottom: "40px",
        }}
      >
        Choose from timeless handmade categories designed for everyday beauty
      </p>

      {/* Cards Grid */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "50px",
          justifyContent: "center",
        }}
      >
        {categories.map((cat, index) => (
          <div
            key={index}
            style={cardStyle}
            className="card-container"
            onClick={cat.onClick} // handle navigation if defined
          >
            <img style={imagestyle} src={cat.img} alt={cat.title} />
            <div style={overlayStyle}>
              <p style={pstyle}>{cat.title}</p>
              <p style={p2style}>{cat.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard2;

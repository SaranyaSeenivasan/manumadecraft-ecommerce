import "../index.css";
import { useContext, useState } from "react";
import { MyContext } from "../App";
import { Link, useNavigate } from "react-router-dom";

const divstyle = {
  backgroundColor: "#142A46",
  padding: "18px 100px",
};

const linkstyle = {
  textDecoration: "none",
  color: "white",
  fontSize: "24px",
  marginLeft: "24px",
  cursor: "pointer",
};

function Navbar() {
  const navigate = useNavigate();
  const { addcart, setAddcart } = useContext(MyContext);
  const [showCart, setShowCart] = useState(false);

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  const handleRemove = (title) => {
    setAddcart(addcart.filter((item) => item.title !== title));
  };

  const increaseQty = (title) => {
    setAddcart((prev) =>
      prev.map((item) =>
        item.title === title
          ? { ...item, quantity: item.quantity ? item.quantity + 1 : 2 }
          : item
      )
    );
  };

  const decreaseQty = (title) => {
    setAddcart((prev) =>
      prev.map((item) =>
        item.title === title && item.quantity && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // ✅ Calculate total price safely
  const totalPrice = addcart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  return (
    <div style={divstyle}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {/* Logo + Title */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <img src="/Logo.png" alt="Logo" style={{ width: "32px", height: "51px" }} />
          <div>
            <p style={{ color: "white", margin: 0, fontWeight: "600" }}>Manumade</p>
            <p style={{ color: "white", fontSize: "14px", margin: 0 }} id="logo">
              crafted with care
            </p>
          </div>
        </div>

        {/* Nav Links */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <Link to="/" style={linkstyle}>Home</Link>
          <div style={linkstyle} onClick={() => handleScroll("about")}>About</div>
          <div style={linkstyle} onClick={() => handleScroll("categories")}>Categories</div>
          <div style={linkstyle} onClick={() => handleScroll("discover")}>Discover</div>
          <div style={linkstyle} onClick={() => handleScroll("support-footer")}>Support</div>
         

          {/* Cart Icon */}
          <div
            style={{ position: "relative", cursor: "pointer" }}
            onMouseEnter={() => setShowCart(true)}
            onMouseLeave={() => setShowCart(false)}
          >
            <img src="cart.png" alt="cart" style={{ width: "22px", height: "22px" }} />
            {addcart.length > 0 && (
              <div
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-8px",
                  backgroundColor: "#E94052",
                  color: "white",
                  borderRadius: "50%",
                  width: "18px",
                  height: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: "700",
                }}
              >
                {addcart.reduce((sum, item) => sum + (item.quantity || 1), 0)}
              </div>
            )}

            {/* Cart Preview Dropdown */}
            {showCart && addcart.length > 0 && (
              <div
                style={{
                  position: "absolute",
                  top: "30px",
                  right: "0",
                  backgroundColor: "white",
                  padding: "10px",
                  borderRadius: "10px",
                  boxShadow: "0 0 10px rgba(0,0,0,0.2)",
                  width: "400px",
                  maxHeight: "400px",
                  overflowY: "auto",
                  zIndex: 1000,
                }}
              >
                <p style={{ margin: "0 0 10px 0", fontWeight: "600", color: "#142A46" }}>Cart Items</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {addcart.map((item, index) => (
                    <div
                      key={index}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "10px",
                        borderBottom: "1px solid #eee",
                        paddingBottom: "10px",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <img src={item.img} alt={item.title} style={{ width: "60px", height: "60px", borderRadius: "5px" }} />
                        <div>
                          <p style={{ fontSize: "14px", margin: "0", color: "#142A46" }}>{item.title}</p>
                          <p style={{ margin: "0", fontWeight: "600" }}>₹{item.price * (item.quantity || 1)}</p>
                          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "5px" }}>
                            <button onClick={() => decreaseQty(item.title)}>-</button>
                            <span>{item.quantity || 1}</span>
                            <button onClick={() => increaseQty(item.title)}>+</button>
                          </div>
                        </div>
                      </div>

                      <button
                        style={{
                          background: "#E94052",
                          color: "white",
                          border: "none",
                          borderRadius: "50%",
                          width: "22px",
                          height: "22px",
                          fontSize: "14px",
                          cursor: "pointer",
                        }}
                        onClick={() => handleRemove(item.title)}
                      >
                        &times;
                      </button>
                    </div>
                  ))}

                  {/* Total & Single Buy Now */}
                  <div style={{ marginTop: "10px", borderTop: "1px solid #ddd", paddingTop: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontWeight: "600" }}>Total: ₹{totalPrice}</span>
                    <button
                      style={{
                        background: "#142A46",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        padding: "6px 12px",
                        cursor: "pointer",
                      }}
                      onClick={() => navigate("/shipping")}
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

        

          {/* Profile + Sign Up */}
          <div
            style={{
              backgroundColor: "rgba(217, 217, 217, 0.5)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              border: "1px solid rgba(217, 217, 217, 0.5)",
              padding: "5px 10px",
              borderRadius: "15px",
            }}
          >
            <img
              src="profile.png"
              alt="profile"
              style={{ width: "24px", height: "24px", cursor: "pointer" }}
                  onClick={() => navigate("/admin")}
              
            />
           
            <img src="down.png" alt="dropdown" style={{ width: "16px", height: "16px" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;

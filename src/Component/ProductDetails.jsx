import React, { useState } from "react";
import "../index.css";
import Star from "../assets/Star.png";


const ProductDetails = () => {
  const [activeTab, setActiveTab] = useState("Detail");
 

  const buttonStyle = (tab) => ({
    fontSize: "18px",
    margin: "0 16px",
    padding: "8px 16px",
    border: "none",
    borderRadius: "6px",
    backgroundColor: activeTab === tab ? "#A8C3A0" : "#F5E4D7",
    color: activeTab === tab ? "#142A46" : "#142A46",
    cursor: "pointer",
    fontWeight: "500",
    transition: "background-color 0.2s",
  });

  const navStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5E4D7",
    padding: "12px 0",
    borderBottom: "1px solid #e0d6c3",
    gap:"200px"
  };

  const contentStyle = {
    border: "5px solid #F5E4D7",
    borderRadius: "15px",
    padding: "20px",
    marginTop: "20px",
    backgroundColor: "#fff",
    color:"#142A46"
  };

 
  const reviewRowStyle = {
    borderBottom: "1px solid #ccc",
    padding: "12px 0",
  };

  return (
    <div>
      {/* Tabs */}
      <div style={navStyle}>
        {["Detail", "Artisan", "Reviews", "Shipping"].map((tab) => (
          <button
            key={tab}
            style={buttonStyle(tab)}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content Section */}
      <div style={contentStyle}>
        {activeTab === "Detail" && (
          <div>
            <h3 >Features</h3>
            <ul>
              <li>100% handmade by skilled potters</li>
              <li>Traditional terracotta finish with earthy tones</li>
              <li>Breathable material keeps flowers fresh longer</li>
              <li>Unique natural variations in color & texture</li>
              <li>Eco-friendly and sustainable craft</li>
              
            </ul>
              <div
          style={{
            width: "100%",
            height: "3px",
            backgroundColor: "#F5E4D7",
            margin: "0 auto",
            borderRadius: "2px",
          }}
        ></div>

            <h3>Specifications</h3>
            <ul>
              <li>
                <b>Dimensions:</b> Height: 10 inches, Width: 6 inches, Weight: 2.2 lbs
              </li>
              <li>
                <b>Material:</b> Premium terracotta clay, kiln-fired for durability
              </li>
              <li >
                <b>Finish:</b> Natural matte surface with rustic detailing
              </li>
            </ul>
                  <div
          style={{
            width: "100%",
            height: "3px",
            backgroundColor: "#F5E4D7",
            margin: "0 auto",
            borderRadius: "2px",
          }}
        ></div>
            

            <h3>Care Instructions</h3>
            <ul>
              <li>Wipe clean with a soft, dry cloth</li>
              <li>Avoid harsh detergents or chemical cleaners</li>
              <li>
                Indoor use recommended; if placed outdoors, protect from heavy rain or frost
              </li>
            </ul>
                  <div
          style={{
            width: "100%",
            height: "3px",
            backgroundColor: "#F5E4D7",
            margin: "0 auto",
            borderRadius: "2px",
          }}
        ></div>
          </div>
        )}

        {activeTab === "Artisan" && (
          <div>
            <h3 >Artisan</h3>
            <p>
              <b>Crafted by:</b> Master Potter Ramesh Kumar
            </p>
            <p>
              <b>Location:</b> Kumbakonam, Tamil Nadu, India
            </p>
            <p >
              <b>About:</b> Made using age-old terracotta wheel-throwing traditions, where each vase
              is sun-dried and kiln-fired to achieve its rustic earthy finish. No two pieces are
              ever identical, making every vase one-of-a-kind.
            </p>
          </div>
        )}

        {activeTab === "Reviews" && (
          <div>
            {[1, 2, 3].map((i) => (
              <div key={i} style={reviewRowStyle}>
                <p>
                  <img src={Star} alt="star" style={{ width: "16px" }} /> 4.5/5 based on 32 reviews
                </p>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <p>Priya S</p>
                  <p>
                    <img src={Star} alt="star" style={{ width: "16px" }} /> 4.5
                  </p>
                  <p>Verified Purchase</p>
                </div>
                <p>“Beautiful piece, gives my living room an earthy charm.”</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "Shipping" && (
          <div>
            <p>
              <b>Shipping:</b> Free shipping on orders above ₹1,500
            </p>
            <p>
              <b>Dispatch Time:</b> 3–5 business days
            </p>
            <p>
              <b>Delivery:</b> 7–10 business days (India-wide)
            </p>
            <p>
              <b>Returns:</b> Easy 15-day return policy if unused & in original condition
            </p>
            <p>
              <b>Packaging:</b> Eco-friendly, double-layer protective packaging to prevent breakage
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;

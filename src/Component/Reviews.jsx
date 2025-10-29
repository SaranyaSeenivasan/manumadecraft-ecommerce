import "../index.css";
import Star from "../assets/Star.png";

function Reviews() {
  const cardStyle = {
    backgroundColor: "rgba(168, 195, 160, 0.5)",
    width: "350px",
    height: "350px",
    borderRadius: "12px",
    padding: "20px",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    textAlign: "center",
    transition: "all 0.3s ease", // smooth hover transition
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  };

  const dividerStyle = {
    width: "80%",
    height: "3px",
    backgroundColor: "#E94052",
    borderRadius: "2px",
    margin: "10px auto",
  };

  // hover effect
  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = "scale(1.05)";
    e.currentTarget.style.boxShadow = "0 8px 16px rgba(0,0,0,0.15)";
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
  };

  return (
    <div>
      {/* Title Section */}
      <div style={{ textAlign: "center", marginBottom: "40px", marginTop: "40px" }}>
        <p style={{ fontSize: "38px", color: "#8AB6B0", margin: 0 }}>What Our</p>
        <p style={{ fontSize: "38px", color: "#E94052", margin: "5px 0" }} id="logo1">
          Community Says
        </p>
        <p style={{ fontSize: "24px", color: "#142A46", marginTop: "10px" }}>
          Real stories from customers who have discovered the joy of authentic, handcrafted treasures.
        </p>
      </div>

      {/* Review Cards Wrapper */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "60px",
          flexWrap: "wrap",
          width: "100%",
        }}
      >
        {/* Card 1 */}
        <div
          style={cardStyle}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div style={{ display: "flex", gap: "5px" }}>
            {[...Array(5)].map((_, i) => (
              <img key={i} src={Star} alt="Star" />
            ))}
          </div>
          <p style={{ fontSize: "14px", color: "#142A46", lineHeight: "1.5" }}>
            "The pottery I ordered exceeded my expectations! You can feel the love and care that went into each piece. My kitchen has never looked more beautiful and authentic."
          </p>
          <div style={dividerStyle}></div>
          <p style={{ fontSize: "20px", color: "#142A46", margin: "5px 0" }}>Sarah Chen</p>
          <p style={{ fontSize: "16px", color: "#142A46", margin: "5px 0" }}>Portland, OR</p>
          <p style={{ color: "#E94052", margin: "5px 0" }}>Purchased: Rustic Terracotta Dinner Set</p>
        </div>

        {/* Card 2 */}
        <div
          style={cardStyle}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div style={{ display: "flex", gap: "5px" }}>
            {[...Array(5)].map((_, i) => (
              <img key={i} src={Star} alt="Star" />
            ))}
          </div>
          <p style={{ fontSize: "14px", color: "#142A46", lineHeight: "1.5" }}>
            "Manumade has become my go-to for unique gifts. The artisans' stories make each purchase meaningful, and the quality is consistently outstanding."
          </p>
          <div style={dividerStyle}></div>
          <p style={{ fontSize: "20px", color: "#142A46", margin: "5px 0" }}>Marcus Rodriguez</p>
          <p style={{ fontSize: "16px", color: "#142A46", margin: "5px 0" }}>Austin, TX</p>
          <p style={{ color: "#E94052", margin: "5px 0" }}>Purchased: Hand-Woven Wall Tapestry</p>
        </div>

        {/* Card 3 */}
        <div
          style={cardStyle}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div style={{ display: "flex", gap: "5px" }}>
            {[...Array(5)].map((_, i) => (
              <img key={i} src={Star} alt="Star" />
            ))}
          </div>
          <p style={{ fontSize: "14px", color: "#142A46", lineHeight: "1.5" }}>
            "I love knowing that my purchases support real artists and sustainable practices. The packaging even reflects the care and thoughtfulness of the brand."
          </p>
          <div style={dividerStyle}></div>
          <p style={{ fontSize: "20px", color: "#142A46", margin: "5px 0" }}>Emma Thompson</p>
          <p style={{ fontSize: "16px", color: "#142A46", margin: "5px 0" }}>Seattle, WA</p>
          <p style={{ color: "#E94052", margin: "5px 0" }}>Purchased: Organic Wool Blanket</p>
        </div>
      </div>

      {/* Footer Text */}
      <div>
        <p style={{ fontSize: "24px", color: "#142A46", textAlign: "center", marginTop: "40px" }}>
          Join thousands of satisfied customers
        </p>
        <p style={{ fontSize: "24px", color: "#142A46", textAlign: "center" }}>
          <b style={{ fontSize: "30px" }}>4.9/</b> 5.0 from 2,847 reviews
        </p>
      </div>
    </div>
  );
}

export default Reviews;

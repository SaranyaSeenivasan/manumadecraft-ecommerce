import "../index.css";
import { useNavigate } from "react-router-dom";

function Dashboard1() {
  const navi = useNavigate();

  return (
    <div id="about" style={{ position: "relative", width: "100%", height: "100vh" }}>
      {/* Background Image */}
      <img
        src="Rect.png"
        alt="background"
        style={{ height: "100%", width: "100%", objectFit: "cover" }}
      />

      {/* Overlay Row (Card + Text Block) */}
      <div
        style={{
          position: "absolute",
          top: "150px",
          left: "40px",
          right: "40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "40px",
        }}
      >
        {/* Overlay Card */}
        <div
          style={{
            flex: "0 0 600px",
            height: "300px",
            backgroundColor: "rgba(245, 228, 215, 0.5)", // semi-transparent background
            border: "1px solid rgba(245, 228, 215, 0.5)",
            borderRadius: "12px",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Image + Text inside Card */}
          <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
            <img
              src="dash1.png"
              alt="Product"
              style={{ height: "230px", width: "230px", objectFit: "cover" }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <p
                style={{
                  fontSize: "24px",
                  fontWeight: "600",
                  margin: 0,
                  color: "#142A46",
                  textAlign: "center",
                }}
              >
                Bring Nature Home in Style
              </p>
              <p
                style={{
                  fontSize: "20px",
                  margin: 0,
                  lineHeight: "28px",
                  color: "#3D3D3D",
                  textAlign: "center",
                }}
              >
                Handcrafted clay pots, perfect for your little green buddies!
              </p>
            </div>
          </div>

          {/* Button */}
          <button
            style={{
              fontSize: "20px",
              width: "100%",
              height: "60px",
              borderRadius: "10px",
              border: "none",
              backgroundColor: "#E94052",
              color: "white",
              fontWeight: "600",
              cursor: "pointer",
              marginTop: "20px",
              transition: "all 0.3s ease",
            }}
            onClick={() => navi("/Category")}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#c5303e")}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#E94052")}
          >
            Shop Now
          </button>
        </div>

        {/* Right Side Text Block */}
        <div style={{ flex: "0 0 500px", textAlign: "center" }}>
          <p
            style={{
              fontSize: "30px",
              fontWeight: "600",
              color: "#F5E4D7",
              marginBottom: "20px",
            }}
          >
            Handcrafted clay pots, perfect for your little green buddies!
          </p>
          <p
            style={{
              fontSize: "20px",
              color: "#F5E4D7",
              fontWeight: "lighter",
              lineHeight: "28px",
            }}
          >
            Discover unique, eco-friendly, and timeless handmade products from
            skilled artisans.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard1;

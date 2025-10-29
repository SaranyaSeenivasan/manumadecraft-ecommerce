import "../index.css";
import comm from '../assets/comm.png';
import fav from '../assets/fav.png';
import leaf from '../assets/leaf.png';

function Dashboard7() {
  const maindiv = {
    backgroundColor: "rgba(245, 228, 215, 0.5)",
    width: "100%",
    minHeight: "590px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    marginTop: "20px",
    padding: "20px",
    boxSizing: "border-box",
  };

  const container = {
    display: "flex",
    width: "100%",
    maxWidth: "1200px",
    gap: "40px",
    flexWrap: "wrap",
  };

  const leftDiv = {
    marginTop:"100px",
    flex: "1 1 0", // evenly share width
    textAlign: "left",
  };

  const rightDiv = {
    flex: "1 1 0", // evenly share width
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  };

  const infoBox = {
    backgroundColor: "rgba(168, 195, 160, 0.6)",
    padding: "8px",
    borderRadius: "10px",
    width: "100%",
    boxSizing: "border-box",
    maxHeight:"200px"
  };

  const iconTitleRow = {
    display: "flex",
    alignItems: "center", // vertical align
    gap: "10px",          // space between icon and title
    marginBottom: "10px",
  };

  const titleStyle = {
    color: "#E94052",
    fontSize: "22px",
    fontWeight: "bold",
    marginLeft:"30px", // removes default margin
  };

  return (
    <div  style={maindiv}>
      <div style={container}>
        {/* Left Section */}
        <div style={leftDiv}>
         <p style={{ fontSize: "38px", color: "#8AB6B0", margin: 0,textAlign:"center" }}>Our Story of</p>
<p id="logo1" style={{ fontSize: "38px", color: "#E94052", marginTop: "10px",textAlign:"center" , marginBottom: "20px" }}>
  Craftsmanship
</p>

          <p style={{ fontSize: "16px", color: "#142A46", lineHeight: "1.6" }}>
            Manumade was born from a simple belief: that handmade items carry the soul of their
            creators. We connect passionate artisans with people who value authenticity,
            sustainability, and the beauty of imperfection that makes each piece truly unique.
          </p>
          <p style={{ fontSize: "16px", color: "#142A46", lineHeight: "1.6" }}>
            Every purchase supports not just an artist, but entire communities, traditional
            techniques passed down through generations, and a more sustainable way of living that
            honors both people and planet.
          </p>
        </div>

        {/* Right Section */}
        <div style={rightDiv}>
          {/* Crafted with Love */}
          <div style={infoBox}>
            <div style={iconTitleRow}>
              <img style={{ height: "24px", width: "24px" }} src={fav} alt="fav" />
              <p style={titleStyle}>Crafted with Love</p>
            </div>
            <p style={{ fontSize: "16px", color: "#142A46", lineHeight: "1.6" }}>
              Every item is made by skilled artisans who pour their passion and expertise into each
              creation, ensuring unmatched quality and character.
            </p>
          </div>

          {/* Sustainably Made */}
          <div style={infoBox}>
            <div style={iconTitleRow}>
              <img style={{ height: "24px", width: "24px" }} src={leaf} alt="leaf" />
              <p style={titleStyle}>Sustainably Made</p>
            </div>
            <p style={{ fontSize: "16px", color: "#142A46", lineHeight: "1.6" }}>
              We prioritize eco-friendly materials and traditional methods that respect the
              environment and support regenerative practices.
            </p>
          </div>

          {/* Community Focused */}
          <div style={infoBox}>
            <div style={iconTitleRow}>
              <img style={{ height: "24px", width: "24px" }} src={comm} alt="comm" />
              <p style={titleStyle}>Community Focused</p>
            </div>
            <p style={{ fontSize: "16px", color: "#142A46", lineHeight: "1.6" }}>
              By supporting local artisans and fair trade practices, we help preserve cultural
              traditions and empower creative communities worldwide.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard7;

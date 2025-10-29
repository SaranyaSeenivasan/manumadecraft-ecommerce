import Clay_Diyas from "../assets/Clay_Diyas.png";
import Wall_Hanging from "../assets/Wall_Hanging.png";
import Homemade_Candles from "../assets/Homemade_Candles.png";
import Bamboo_Products from "../assets/Bamboo_Products.png";
import Clay_idols from "../assets/Clay_idols.png";
import Decorative_Items from "../assets/Decorative_Items.png";
import Celebrate from "../assets/Celebrate.png";
import Upward from "../assets/upward.png";
import "../index.css";

function Dashboard5() {
  const products = [
    { img: Clay_Diyas, title: "Clay Diyas" },
    { img: Wall_Hanging, title: "Festive Wall Hanging" },
    { img: Homemade_Candles, title: "Handmade Candles" },
    { img: Bamboo_Products, title: "Bamboo Products" },
    { img: Clay_idols, title: "Mini Clay Idols" },
    { img: Decorative_Items, title: "Decorative Lanterns" },
    { img: Celebrate, title: "Celebrate in Style" },
  ];

  const styles = {
    container: {
      marginTop: "60px",
      padding: "0 30px",
    },
    heading: {
      color: "#E94052",
      fontSize: "36px",
      margin: "0 0 6px 0",
    },
    underline: {
      width: "378px",
      height: "3px",
      backgroundColor: "#E94052",
      borderRadius: "2px",
      margin: "4px 0 20px 0",
    },
    scrollRow: {
      display: "flex",
      gap: "20px",
      overflowX: "auto",
      paddingBottom: "10px",
      scrollbarWidth: "none", // Firefox
      msOverflowStyle: "none", // IE/Edge
    },
    card: {
      flexShrink: 0,
      width: "356px",
      borderRadius: "16px",
      backgroundColor: "rgba(0, 0, 0, 0.2)",
      overflow: "hidden",
      textAlign: "center",
      transition: "transform 0.2s",
      position: "relative", // for overlay
    },
    image: {
      width: "100%",
      height: "400px",
      objectFit: "cover",
      display: "block",
    },
    pdiv: {
      position: "absolute",
      bottom: "0",
      left: "0",
      width: "100%",
      background: "rgba(0,0,0,0.4)",
      padding: "8px 12px",
      height: "60px",
      display: "flex",
      justifyContent: "space-around", // left/right alignment
      alignItems: "center", // vertical centering
    },
    title: {
      fontSize: "20px",
      margin: 0,
      color: "#A8C3A0",
      textAlign: "left",
      marginTop:"15px"
    },
    upward: {
      height: "24px",
      width: "24px",
      border: "1px solid #A8C3A080",
      borderRadius: "50%",
      cursor: "pointer",
       marginTop:"15px",
       backgroundColor:""
    },
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <p style={styles.heading}>Seasonal/Festival Picks</p>
      <div style={styles.underline}></div>

      {/* Products */}
      <div style={styles.scrollRow} className="hide-scrollbar">
        {products.map((p, i) => (
          <div key={i} style={styles.card}>
            <img src={p.img} alt={p.title} style={styles.image} />
            <div style={styles.pdiv}>
              <p style={styles.title}>{p.title}</p>
              <img src={Upward} alt="up" style={styles.upward} />
            </div>
          </div>
        ))}
      </div>

      {/* Hide scrollbar cross-browser */}
      <style>
        {`
          .hide-scrollbar::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>
    </div>
  );
}

export default Dashboard5;

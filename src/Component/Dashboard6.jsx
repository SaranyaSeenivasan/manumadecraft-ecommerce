import { useState, useEffect } from "react";
import Timer_image from "../assets/Timer_image.png";
import Tea_pai from "../assets/Tea_pai.png";
import "../index.css";

function Dashboard6() {
  const image = {
    height: "100%",
    width: "100%",
  };


  const [time, setTime] = useState(new Date().toLocaleTimeString());

  
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval); 
  }, []);

  return (
    <div id="discover" style={{ position: "relative", minHeight: "100vh" }}>
      {/* Timer background banner */}
      <div style={{ marginTop: "40px" }}>
        <img style={image} src={Timer_image} alt="Timer_image" />
      </div>

      {/* Product section */}
      <div
        style={{
          display: "flex",
          gap: "60px",
        }}
      >
        {/* Left side image */}
        <div style={{  position: "absolute",
          top: "40%",
          left: "25%",
          transform: "translate(-50%, -50%)",}}>
          <img src={Tea_pai} alt="Tea_pai" style={{height:"400px",width:"400px"  ,  marginLeft:"20px" }} />
        </div>

        {/* Right side text */}
        <div style={{position: "absolute",
          top: "35%",
          left: "70%",
          transform: "translate(-50%, -50%)",
          color:"#F5E4D7"}}>
          <p style={{ fontSize: "38px", }}>
            Festive Bamboo & Wooden Collection
          </p>
          <p  style={{ fontSize: "24px", }}>“Celebrate with handcrafted elegance – Save 20% today.”</p>
         <p style={{ fontSize: "24px" }}>
  Deal expires in <span style={{ fontSize: "36px" }}>{time}</span>
</p>
          <button
            style={{
              padding: "10px 10px",
              fontSize: "22px",
              cursor: "pointer",
              border: "none",
              borderRadius: "10px",
              backgroundColor: "#E94052",
              color: "white",
              width:"500px",
            
            }}
          >
            Explore Collection
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard6;

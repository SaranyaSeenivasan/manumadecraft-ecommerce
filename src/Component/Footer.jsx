import "../index.css"
import Facebook from '../assets/Facebook.png'
import Whatsapp from '../assets/Whatsapp.png'
import Instagram from '../assets/Instagram.png'
import Youtube from '../assets/Youtube.png'
import Linkdin from '../assets/Linkdin.png'

function Footer() {
  // Footer container
  const footerStyle = {
    backgroundColor: "#142A46",
    padding: "40px 60px",
    maxWidth: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    flexWrap: "wrap", // ✅ Responsive on smaller screens
    gap: "40px",
  }

  const logoWrapper = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "16px",
  }

  const logoImg = { width: "32px", height: "51px" }

  const brandName = {
    color: "white",
    margin: 0,
    fontWeight: "600",
    fontSize: "18px",
  }

  const tagline = {
    color: "white",
    fontSize: "14px",
    margin: 0,
    opacity: 0.8,
  }

  const text = {
    fontSize: "16px",
    color: "#FAF6F2",
    margin: "6px 0",
    lineHeight: "1.6",
  }

  const sectionTitle = {
    color: "#FAF6F2",
    fontWeight: "600",
    fontSize: "20px",
    marginBottom: "12px",
  }

  const listStyle = {
    listStyle: "none",
    padding: 0,
    margin: 0,
    color: "#FAF6F2",
    fontSize: "15px",
    lineHeight: "1.8",
    fontSize:"16px"
  }

  const socialIcons = {
    display: "flex",
    gap: "12px",
    marginTop: "20px",
  }
   const dividerStyle = {
        width: "100%",
        height: "2px",
        backgroundColor: "#F5E4D7",
        borderRadius: "2px",
        margin: "10px auto",
    };

  return (
    <div id="support-footer" style={footerStyle}>
      {/* Column 1: Logo + About */}
      <div style={{ maxWidth: "300px",marginTop:"20px" }}>
        <div style={logoWrapper}>
          <img src="/Logo.png" alt="Logo" style={logoImg} />
          <div>
            <p style={brandName}>Manumade</p>
            <p style={tagline} id="logo">
              crafted with care
            </p>
          </div>
        </div>

        <p style={text}>
          Connecting artisans with conscious consumers through authentic,
          handcrafted treasures that celebrate creativity and sustainability.
        </p>
        <div style={{fontSize:"20px",marginTop:"35px",marginBottom:"35px",  color:"#FAF6F2"}}><b>Get in Touch</b></div>
        <p style={text}>hello@manumade.com</p>
        <p style={text}>+91 9876 543210</p>
        <p style={text}>Tamil Nadu, India</p>

        <div style={socialIcons}>
          <img src={Facebook} alt="Facebook" />
          <img src={Whatsapp} alt="Whatsapp" />
          <img src={Instagram} alt="Instagram" />
          <img src={Youtube} alt="Youtube" />
          <img src={Linkdin} alt="Linkdin" />
        </div>
      </div>

      {/* Column 2: Categories */}
      <div>
        <p style={sectionTitle}>Categories</p>
        <ul style={listStyle}>
          <li>All products</li>
          <li>Clay & Pottery</li>
          <li>Home Décor</li>
          <li>Handmade Jewelry</li>
          <li>Textiles & Lifestyle</li>
          <li>Wood & Bamboo</li>
          <li>Stationery & Art</li>
          <li>Eco-Friendly</li>
          <li>Gifts</li>
          <li>Leather Goods</li>
          <li>Wellness & Self-care</li>
          <li>Handmade Toys</li>
          <li>Musical Instruments</li>
        </ul>
      </div>

      {/* Column 3: Support */}
      <div>
        <p style={sectionTitle}>Support</p>
        <ul style={listStyle}>
          <li>About Us</li>
          <li>Contact</li>
          <li>FAQ</li>
          <li>Shipping Policy</li>
          <li>Return Policy</li>
          <li>Privacy Policy</li>
        </ul>
      </div>

      {/* Column 4: Company */}
      <div>
        <p style={sectionTitle}>Company</p>
        <ul style={listStyle}>
          <li>About Us</li>
          <li>Our Artisans</li>
          <li>Sustainability</li>
          <li>Press & Media</li>
          <li>Careers</li>
          <li>Blog</li>
        </ul>
      </div>
       <div style={dividerStyle}></div>
       <div style={{display:"flex",color:"#F5E4D7",gap:"30px",fontSize:"20px"}}>
        <p>© 2025 Etsy, Inc.</p>
        <p style={{marginLeft:"50px"}}>   India   |   English (UK)   |   ₹ (INR)</p>
       <div style={{display:"flex",gap:"30px",marginLeft:"100px"}}>
         <p>Terms of Service</p>
        <p>Privacy policy</p>
        <p>Cookies</p>
        <p>Regions</p>
       </div>
       </div>


    </div>
  )
}

export default Footer

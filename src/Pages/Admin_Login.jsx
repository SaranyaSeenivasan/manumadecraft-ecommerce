import { useRef, useState } from "react"
import "../index.css"
import Eye from '../assets/Form_Cards/open_pass.png'
import Username from '../assets/Form_Cards/Username.png'
import Email from '../assets/Form_Cards/email.png'
import Login_back from '../assets/Form_Cards/Login_back.png'
import { useNavigate } from "react-router-dom"

function Admin_Login() {
    const navigate=useNavigate()
  // Refs
  const usernameRef = useRef(null)
  const emailRef = useRef(null)
  const passwordRef = useRef(null)

  // State for messages
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    const username = usernameRef.current.value
    const password = passwordRef.current.value

    // Condition check
    if (username === "admin"  && password === "1234") {
      setSuccess("Login successful ")
      navigate('/admindash')
    
    }
    else if(username=== "" && password ===""){
      setError("please enter username or password")
    } else {
      setError("Invalid username,  or password ")
    }
  }

  const container = {
    background: "linear-gradient(140deg, #0a1e3bff 0%, #e7ecf5ff 100%)",
    minHeight: "100vh",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }

  const wrapper = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "rgba(0,0,0,0.2)",
    padding: "40px",
    borderRadius: "20px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
    width: "100%",
    maxWidth: "900px",
    gap: "40px",
    marginTop: "50px",
    marginBottom: "50px",
  }

  const inputWrapper = {
    position: "relative",
    marginBottom: "20px",
  }

  const input = {
    width: "100%",
    padding: "10px 0px 10px 0px",
    border: "none",
    borderBottom: "2px solid #ccc",
    fontSize: "14px",
    backgroundColor: "transparent",
    color: "white",
    outline: "none",
  }

  const icon = {
    position: "absolute",
    right: "8px",
    top: "50%",
    transform: "translateY(-50%)",
    width: "18px",
    height: "18px",
    cursor: "pointer",
  }

  const button = {
    width: "100%",
    padding: "12px",
    background: "linear-gradient(160deg, #142A46 0%, #3167AC 100%)",
    color: "white",
    border: "none",
    borderRadius: "20px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "10px",
  }

  return (
    <div style={container}>
      <div style={wrapper}>
        {/* Left Side - Image */}
        <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <img
            src={Login_back}
            alt="Login illustration"
            style={{ height: "400px", width: "350px", objectFit: "cover", borderRadius: "20px" }}
          />
        </div>

        {/* Right Side - Form */}
        <div style={{ flex: 1 }}>
          <h1 style={{ textAlign: "center", color: "white", marginBottom: "20px" }}>Admin Login</h1>
          <form onSubmit={handleSubmit}>
            {/* Username */}
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500", color: "white" }}>Username</label>
            <div style={inputWrapper}>
              <input type="text" style={input} ref={usernameRef} />
            
            </div>


            {/* Password */}
            <label style={{ display: "block", marginBottom: "6px", fontWeight: "500", color: "white" }}>Password</label>
            <div style={inputWrapper}>
              <input type="password" style={input} ref={passwordRef} />
             
            </div>

            {/* Error / Success Message */}
            {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
            {success && <p style={{ color: "lightgreen", textAlign: "center" }}>{success}</p>}

            {/* Submit */}
            <button style={button} type="submit" >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Admin_Login

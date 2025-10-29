import React, { useState, useContext } from "react";
import Navbar from "../Component/Navbar";
import { useNavigate } from "react-router-dom";
import { MyContext } from "../App";

const Shipping = () => {
  const navigate = useNavigate();
  const { addcart, addInfo } = useContext(MyContext);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    saveForFuture: false,
    agreeTerms: false,
    subscribeNewsletter: false,
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const subtotal = addcart.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );
  const tax = Math.round(subtotal * 0.03);
  const total = subtotal + tax;

  const placeOrder = () => {
    if (!formData.agreeTerms) {
      alert("Please agree to the Terms & Conditions before placing your order.");
      return;
    }

    addInfo({
      customer: formData,
      items: addcart.map((item) => ({ ...item })),
      subtotal,
      tax,
      total,
      date: new Date().toLocaleString(),
    });

    alert("Order placed successfully!");
    navigate("/order");
  };

  const styles = {
    container: {
      background: "#f9fafb",
      minHeight: "100vh",
      padding: "20px",
      fontFamily: "Arial, sans-serif",
    },
    rowFlex: { display: "flex", gap: "20px", marginBottom: "20px" },
    card: {
      flex: 1,
      background: "#fff",
      borderRadius: "8px",
      padding: "20px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
    },
    title: { fontSize: "18px", marginBottom: "15px", color: "#333" },
    formRow: { display: "flex", gap: "10px", marginBottom: "10px" },
    input: {
      flex: 1,
      padding: "10px",
      border: "1px solid #ddd",
      borderRadius: "6px",
    },
    checkboxLabel: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontSize: "14px",
      marginTop: "10px",
    },
    summaryItem: {
      display: "flex",
      justifyContent: "space-between",
      marginBottom: "10px",
    },
    summaryDetails: {
      borderTop: "1px solid #ddd",
      paddingTop: "10px",
      marginTop: "10px",
    },
    summaryRow: {
      display: "flex",
      justifyContent: "space-between",
      margin: "5px 0",
    },
    summaryTotal: {
      display: "flex",
      justifyContent: "space-between",
      margin: "5px 0",
      fontWeight: "bold",
      fontSize: "16px",
    },
    free: { color: "green" },
    button: {
      width: "100%",
      background: "#e63946",
      color: "white",
      fontSize: "16px",
      padding: "12px",
      border: "none",
      borderRadius: "6px",
      marginTop: "15px",
      cursor: "pointer",
    },
  };

  return (
    <div>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.rowFlex}>
          {/* Shipping Form */}
          <div style={styles.card}>
            <h2 style={styles.title}>Shipping Address</h2>
            <form>
              <div style={styles.formRow}>
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  style={styles.input}
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>
              <div style={styles.formRow}>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  style={styles.input}
                />
                <input
                  type="tel"
                  name="phoneNumber"
                  placeholder="Mobile Number"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>
              <input
                type="text"
                name="address"
                placeholder="Address"
                value={formData.address}
                onChange={handleInputChange}
                style={{ ...styles.input, width: "100%", marginBottom: "10px" }}
              />
              <div style={styles.formRow}>
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleInputChange}
                  style={styles.input}
                />
                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={formData.state}
                  onChange={handleInputChange}
                  style={styles.input}
                />
                <input
                  type="text"
                  name="zipCode"
                  placeholder="ZIP Code"
                  value={formData.zipCode}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>
              <label style={styles.checkboxLabel}>
                <input
                  type="checkbox"
                  name="saveForFuture"
                  checked={formData.saveForFuture}
                  onChange={handleInputChange}
                />
                Save for future use
              </label>
            </form>
          </div>

          {/* Order Summary */}
          <div style={styles.card}>
            <h2 style={styles.title}>Order Summary</h2>
            {addcart.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              <>
                {addcart.map((item, index) => (
                  <div key={index} style={styles.summaryItem}>
                    <div>
                      <p>{item.title}</p>
                      <p style={{ fontSize: "12px", color: "#666" }}>
                        Qty: {item.quantity || 1}
                      </p>
                    </div>
                    <p>₹{item.price * (item.quantity || 1)}</p>
                  </div>
                ))}
                <div style={styles.summaryDetails}>
                  <div style={styles.summaryRow}>
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div style={styles.summaryRow}>
                    <span>Shipping</span>
                    <span style={styles.free}>Free</span>
                  </div>
                  <div style={styles.summaryRow}>
                    <span>Tax</span>
                    <span>₹{tax}</span>
                  </div>
                  <div style={styles.summaryTotal}>
                    <span>Total</span>
                    <span>₹{total}</span>
                  </div>
                </div>
              </>
            )}
            <label style={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleInputChange}
                required
              />
              I agree to the Terms & Conditions
            </label>
            <label style={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="subscribeNewsletter"
                checked={formData.subscribeNewsletter}
                onChange={handleInputChange}
              />
              Subscribe to newsletter
            </label>
            <button style={styles.button} onClick={placeOrder}>
              Place your Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shipping;

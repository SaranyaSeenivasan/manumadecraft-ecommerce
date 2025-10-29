import React, { useContext } from "react";
import { CheckCircle, Package, Mail } from "lucide-react";
import Navbar from "./Navbar";
import { MyContext } from "../App"; // ✅ import context

function Orderconfirmation() {
  const { addcart } = useContext(MyContext); // ✅ get cart items

  // ✅ Calculate totals dynamically
  const subtotal = addcart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
  const tax = Math.round(subtotal * 0.03); // 3% tax
  const total = subtotal + tax;

  // ✅ Generate dynamic order number & dates
  const orderData = {
    orderNumber: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
    orderDate: new Date().toLocaleDateString("en-GB"),
    totalAmount: `₹${total}`,
    paymentMethod: "Cash on delivery",
    estimatedDelivery: new Date(new Date().setDate(new Date().getDate() + 7)).toLocaleDateString("en-GB"),
  };

  const styles = {
    container: { minHeight: "100vh", background: "#F5E4D7", padding: "48px 16px", fontFamily: "Arial, sans-serif" },
    wrapper: { maxWidth: "960px", margin: "0 auto" },
    header: { textAlign: "center", marginBottom: "48px" },
    successIcon: { display: "inline-flex", alignItems: "center", justifyContent: "center", width: "80px", height: "80px", background: "#dcfce7", borderRadius: "50%", marginBottom: "24px" },
    heading: { fontSize: "28px", fontWeight: "bold", color: "#111827", marginBottom: "16px" },
    subText: { fontSize: "18px", color: "#4b5563", marginBottom: "24px" },
    orderBadge: { display: "inline-block", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "8px", padding: "12px 24px", color: "#dc2626", fontWeight: "600" },
    gridLg: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" },
    card: { background: "white", borderRadius: "8px", padding: "24px", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" },
    cardHeader: { display: "flex", alignItems: "center", marginBottom: "24px" },
    cardTitle: { fontSize: "20px", fontWeight: "600", color: "#111827" },
    row: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f3f4f6" },
    lastRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0" },
    label: { color: "#4b5563" },
    value: { color: "#111827", fontWeight: "500" },
    valueStrong: { color: "#111827", fontWeight: "600", fontSize: "18px" },
    step: { display: "flex", alignItems: "flex-start", gap: "16px" },
    stepCircle: { width: "32px", height: "32px", background: "#fee2e2", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#dc2626", fontWeight: "600", fontSize: "14px" },
    stepTitle: { fontWeight: "600", color: "#111827", marginBottom: "4px" },
    stepDesc: { fontSize: "14px", color: "#4b5563" },
  };

  return (
    <div>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.wrapper}>
          {/* Success Header */}
          <div style={styles.header}>
            <div style={styles.successIcon}>
              <CheckCircle size={48} color="#22c55e" />
            </div>
            <h1 style={styles.heading}>Order Placed</h1>
            <p style={styles.subText}>
              Thank you! A little piece of craft is travelling to you.
            </p>
            <div style={styles.orderBadge}>
              Order No: #{orderData.orderNumber}
            </div>
          </div>

          {/* Main Content Grid */}
          <div style={styles.gridLg}>
            {/* Order Details */}
            <div style={styles.card}>
              <div style={styles.cardHeader}>
                <Package size={20} color="#4b5563" style={{ marginRight: "8px" }} />
                <h2 style={styles.cardTitle}>Order Details</h2>
              </div>

              <div>
                {addcart.map((item, index) => (
                  <div key={index} style={styles.row}>
                    <span style={styles.label}>{item.title} (x{item.quantity || 1})</span>
                    <span style={styles.valueStrong}>₹{item.price * (item.quantity || 1)}</span>
                  </div>
                ))}

                <div style={styles.row}>
                  <span style={styles.label}>Subtotal</span>
                  <span style={styles.valueStrong}>₹{subtotal}</span>
                </div>
                <div style={styles.row}>
                  <span style={styles.label}>Tax</span>
                  <span style={styles.valueStrong}>₹{tax}</span>
                </div>
                <div style={styles.lastRow}>
                  <span style={styles.label}>Total Amount</span>
                  <span style={styles.valueStrong}>₹{total}</span>
                </div>

                <div style={styles.row}>
                  <span style={styles.label}>Payment Method</span>
                  <span style={styles.value}>{orderData.paymentMethod}</span>
                </div>
                <div style={styles.lastRow}>
                  <span style={styles.label}>Estimated Delivery</span>
                  <span style={styles.value}>{orderData.estimatedDelivery}</span>
                </div>
              </div>
            </div>

            {/* What's Next */}
            <div style={styles.card}>
              <div style={styles.cardHeader}>
                <Mail size={20} color="#4b5563" style={{ marginRight: "8px" }} />
                <h2 style={styles.cardTitle}>What's Next?</h2>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <div style={styles.step}>
                  <div style={styles.stepCircle}>1</div>
                  <div>
                    <h3 style={styles.stepTitle}>Order Confirmation</h3>
                    <p style={styles.stepDesc}>
                      You'll receive an email confirmation shortly with your order details.
                    </p>
                  </div>
                </div>

                <div style={styles.step}>
                  <div style={styles.stepCircle}>2</div>
                  <div>
                    <h3 style={styles.stepTitle}>Processing</h3>
                    <p style={styles.stepDesc}>
                      Our artisans will carefully prepare your handcrafted items.
                    </p>
                  </div>
                </div>

                <div style={styles.step}>
                  <div style={styles.stepCircle}>3</div>
                  <div>
                    <h3 style={styles.stepTitle}>Shipping</h3>
                    <p style={styles.stepDesc}>
                      You'll receive tracking information once your order ships.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Orderconfirmation;

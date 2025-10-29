import React, { useContext } from "react";
import { MyContext } from "../App";
import { useNavigate } from "react-router-dom";

const Admin_dash = () => {
  const { orders } = useContext(MyContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div>
      {/* Header */}
      <div
        style={{
          backgroundColor: "#142A46",
          padding: "20px 40px",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <img
            src="/Logo.png"
            alt="Logo"
            style={{ width: "40px", height: "40px" }}
          />
          <div>
            <p style={{ margin: 0, fontWeight: 600 }}>Manumade</p>
            <p style={{ margin: 0, fontSize: "14px" }}>crafted with care</p>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            cursor: "pointer",
          }}
          onClick={handleLogout}
        >
          <img
            src="/Logout.png"
            alt="Logout"
            style={{ width: "20px", height: "20px" }}
          />
          <span>Logout</span>
        </div>
      </div>

      <h1 style={{ textAlign: "center", color: "#E94052", marginTop: "40px" }}>
        Customer Purchase History
      </h1>

      <div style={{ padding: "20px" }}>
        {orders.length === 0 ? (
          <p style={{ textAlign: "center", color: "#555", marginTop: "40px" }}>
            No orders yet 😔
          </p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#142A46", color: "white" }}>
                <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                  Order Date
                </th>
                <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                  Customer Name
                </th>
                <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                  Email
                </th>
                <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                  Phone
                </th>
                <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                  Address
                </th>
                <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                  Total Amount
                </th>
                <th style={{ padding: "10px", border: "1px solid #ddd" }}>
                  Items
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr
                  key={index}
                  style={{
                    backgroundColor: index % 2 === 0 ? "#f8f8f8" : "#e7ecf5",
                    transition: "background 0.3s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.background = "#d0e1f9")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.background =
                      index % 2 === 0 ? "#f8f8f8" : "#e7ecf5")
                  }
                >
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {order.date}
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {order.customer?.firstName} {order.customer?.lastName}
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {order.customer?.email}
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {order.customer?.phoneNumber}
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {order.customer?.address}, {order.customer?.city},{" "}
                    {order.customer?.state}, {order.customer?.zipCode}
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    ₹{order.total.toLocaleString()}
                  </td>
                  <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                    {order.items
                      ?.map(
                        (item) =>
                          `${item.title} (Qty: ${item.quantity || 1}, ₹${
                            item.price * (item.quantity || 1)
                          })`
                      )
                      .join(", ")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Admin_dash;

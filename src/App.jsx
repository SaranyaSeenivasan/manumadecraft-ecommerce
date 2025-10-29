import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React, { createContext, useState, useEffect } from "react";

import Home from "./Pages/Home";
import Categories from "./Component/Categories";
import About from "./Pages/About";
import Viewproduct from "./Component/Viewproduct";
import Shipping from "./Component/Shipping";
import Orderconfirmation from "./Component/Orderconfirmation";
import Admin_Login from "./Pages/Admin_Login";
import Admin_dash from "./Pages/Admin_dash";



export const MyContext = createContext();

function App() {
  const [addcart, setAddcart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]); 


  useEffect(() => {
    const savedOrders = localStorage.getItem("orders");
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  
  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  
  const addInfo = (orderData) => {
    setOrders((prevOrders) => [...prevOrders, orderData]);
  };

  return (
    <MyContext.Provider
      value={{
        addcart,
        setAddcart,
        wishlist,
        setWishlist,
        orders,
        addInfo,
      }}
    >
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/category" element={<Categories />} />
          <Route path="/about" element={<About />} />
          <Route path="/viewproduct" element={<Viewproduct />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/order" element={<Orderconfirmation />} />
          <Route path="/admin" element={<Admin_Login />} />
          <Route path="/admindash" element={<Admin_dash />} />
          
        </Routes>
      </Router>
    </MyContext.Provider>
  );
}

export default App;

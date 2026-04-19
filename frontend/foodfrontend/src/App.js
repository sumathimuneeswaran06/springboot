import React, { useState } from "react";

function App() {

  const [customerName, setCustomerName] = useState("");

  // ✅ Fixed Menu
  const menu = [
    { name: "Biryani", price: 200 },
    { name: "Fried Rice", price: 150 },
    { name: "Pizza", price: 300 },
    { name: "Burger", price: 120 },
    { name: "Noodles", price: 140 },
    { name: "Chicken 65", price: 180 },
    { name: "Parotta", price: 50 },
    { name: "Dosa", price: 60 },
    { name: "Idli", price: 20 },
    { name: "Ice Cream", price: 90 }
  ];

  // ✅ Orders (CRUD here)
  const [orders, setOrders] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  // 🛒 CREATE ORDER
  const orderFood = (item) => {
    if (!customerName) {
      alert("Enter customer name!");
      return;
    }

    const newOrder = {
      customer: customerName,
      food: item.name,
      price: item.price
    };

    setOrders([...orders, newOrder]);
  };

  // ❌ DELETE ORDER
  const deleteOrder = (index) => {
    const updated = orders.filter((_, i) => i !== index);
    setOrders(updated);
  };

  // ✏️ EDIT ORDER
  const editOrder = (index) => {
    const order = orders[index];
    setCustomerName(order.customer);
    setEditIndex(index);
  };

  // ✅ UPDATE ORDER
  const updateOrder = (item) => {
    const updatedOrders = [...orders];
    updatedOrders[editIndex] = {
      customer: customerName,
      food: item.name,
      price: item.price
    };
    setOrders(updatedOrders);
    setEditIndex(null);
    setCustomerName("");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>🍔 Online Food Ordering System</h2>

      {/* CUSTOMER NAME */}
      <input
        type="text"
        placeholder="Customer Name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
      />

      <h3>🍽️ Menu</h3>

      {/* MENU */}
      <table border="1" align="center">
        <thead>
          <tr>
            <th>Food</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {menu.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.price}</td>
              <td>
                {editIndex !== null ? (
                  <button onClick={() => updateOrder(item)}>Update</button>
                ) : (
                  <button onClick={() => orderFood(item)}>Order</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>🧾 Orders</h3>

      {/* ORDERS TABLE */}
      <table border="1" align="center">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Food</th>
            <th>Price</th>
            <th>CRUD</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order, index) => (
            <tr key={index}>
              <td>{order.customer}</td>
              <td>{order.food}</td>
              <td>{order.price}</td>
              <td>
                <button onClick={() => editOrder(index)}>Edit</button>
                <button onClick={() => deleteOrder(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
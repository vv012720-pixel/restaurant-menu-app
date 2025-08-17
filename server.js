const express = require("express");
const path = require("path");
const app = express();

app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

let menu = [
  { id: 1, name: "Pizza", price: 10 },
  { id: 2, name: "Burger", price: 7 },
  { id: 3, name: "Pasta", price: 8 }
];

let orders = [];

// API to get menu
app.get("/api/menu", (req, res) => {
  res.json(menu);
});

// API to place order
app.post("/api/order", (req, res) => {
  let order = req.body;
  orders.push(order);
  res.json({ message: "Order received!", order });
});

// Start server
app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});
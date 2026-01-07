const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Serve static frontend files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, "../frontend")));

// Sample trucks data
let trucks = [
  { id: 1, name: "TATA 407", owner: "Ravi", status: "Available" },
  { id: 2, name: "Ashok Leyland", owner: "Amit", status: "Booked" },
];

// ✅ API to get all trucks
app.get("/api/trucks", (req, res) => {
  res.json(trucks);
});

// ✅ API to book a truck
app.post("/api/book", (req, res) => {
  const { truckId, customerName } = req.body;
  let truck = trucks.find(t => t.id === truckId);

  if (truck && truck.status === "Available") {
    truck.status = `Booked by ${customerName}`;
    res.json({ success: true, message: `Truck ${truckId} booked successfully!` });
  } else {
    res.json({ success: false, message: "Truck not available" });
  }
});

// ✅ Start the server
app.listen(5000, () => {
  console.log("✅ Backend running at http://localhost:5000");
});

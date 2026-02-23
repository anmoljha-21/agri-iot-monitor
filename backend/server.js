const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// REQUIRED endpoint from assignment
app.post("/contact", (req, res) => {
  if (!req.body) {
    return res.status(400).json({
      success: false,
      message: "No data received",
    });
  }

  console.log("Received data:", req.body);

  res.json({
    success: true,
    message: "Data received successfully",
  });
});
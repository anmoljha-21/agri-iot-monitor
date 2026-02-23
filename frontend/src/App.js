import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [reading, setReading] = useState({
  temperature: 0,
  humidity: 0,
  moisture: 0,
});

const [history, setHistory] = useState([]);

  // simulate sensor data every 3 seconds
  useEffect(() => {
  const interval = setInterval(() => {
    const newReading = {
      temperature: Number((20 + Math.random() * 15).toFixed(1)),
      humidity: Number((40 + Math.random() * 40).toFixed(1)),
      moisture: Number((20 + Math.random() * 60).toFixed(1)),
      timestamp: new Date().toLocaleTimeString(),
    };

    setReading(newReading);

    setHistory((prev) => {
      const updated = [newReading, ...prev];
      return updated.slice(0, 10);
    });
    sendToBackend(newReading);

  }, 3000);

  return () => clearInterval(interval);
}, []);

  const soilStatus =
    reading.moisture < 40 ? "Dry" : "Normal";

    const sendToBackend = async (data) => {
  try {
    const response = await fetch("http://localhost:5000/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    console.log("Backend response:", result);
  } catch (error) {
    console.error("Error sending data:", error);
  }
};

  return (
    <div className="container">
      <h1>🌾 Farm Sensor Dashboard</h1>

      <div className="cards">
        <div className="card">
          <h3>Temperature</h3>
          <p>{reading.temperature} °C</p>
        </div>

        <div className="card">
          <h3>Humidity</h3>
          <p>{reading.humidity} %</p>
        </div>

        <div className="card">
          <h3>Soil Moisture</h3>
          <p>{reading.moisture} %</p>
        </div>

        <div className="card">
          <h3>Soil Status</h3>
          <p>{soilStatus}</p>
        </div>
      </div>

      <h2>Last 10 Sensor Readings</h2>

    <table className="table">
      <thead>
        <tr>
          <th>Temperature</th>
          <th>Humidity</th>
          <th>Moisture</th>
        </tr>
      </thead>
      <tbody>
        {history.map((item, index) => (
          <tr key={index}>
            <td>{item.temperature}</td>
            <td>{item.humidity}</td>
            <td>{item.moisture}</td>
          </tr>
        ))}
      </tbody>
    </table>

    <h2>Sensor Trends</h2>

<div style={{ width: "90%", height: 300, margin: "0 auto" }}>
  <ResponsiveContainer>
    <LineChart data={history}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="timestamp" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Line type="monotone" dataKey="temperature" stroke="#ff7300" />
      <Line type="monotone" dataKey="humidity" stroke="#387908" />
      <Line type="monotone" dataKey="moisture" stroke="#8884d8" />
    </LineChart>
  </ResponsiveContainer>
</div>
    </div>
  );
}

export default App;
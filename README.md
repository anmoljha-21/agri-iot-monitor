# 🌾 AgriTech IoT – Farm Sensor Monitoring Web App

## 📌 Project Overview
This project is a simple full-stack web application that simulates agricultural IoT sensor data and displays real-time environmental conditions on a responsive dashboard.

The system demonstrates the end-to-end data flow from simulated sensors to a Node.js backend and finally to a visual React frontend dashboard.

---

## 🚀 Features
- Real-time sensor simulation (temperature, humidity, soil moisture)
- Live dashboard cards
- Soil status indicator (Dry/Normal)
- Last 10 sensor readings table
- Live trend graph
- REST API integration (POST /contact)
- Responsive UI

---

## 🛠️ Technologies Used

### Frontend
- React.js
- JavaScript
- CSS
- Recharts

### Backend
- Node.js
- Express.js
- CORS

---

## 🔄 Data Flow
Simulated Sensor → React Frontend → POST /contact → Express Backend → JSON Response

---

## ▶️ Steps to Run the Project

### 1️⃣ Clone repository
```bash
git clone https://github.com/anmoljha-21/agri-iot-monitor.git
cd agri-iot-monitor
2️⃣ Run Backend
cd backend
npm install
node server.js

Backend runs on:

http://localhost:5000
3️⃣ Run Frontend
cd frontend
npm install
npm start

Frontend runs on:

http://localhost:3000
✅ Assignment Requirements Covered

✔ Frontend + Backend separation

✔ REST API implementation

✔ IoT data simulation

✔ Responsive dashboard

✔ Proper client–server communication

👨‍💻 Author

Anmol Jha
GitHub: https://github.com/anmoljha-21/agri-iot-monitor
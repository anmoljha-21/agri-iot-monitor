# 🌾 AgriTech IoT – Farm Sensor Monitoring Web App

## 📌 Project Overview
This project is a simple full-stack web application that simulates agricultural IoT sensor data and displays real-time environmental conditions on a responsive dashboard.

The system demonstrates the end-to-end data flow from simulated sensors to a backend server and finally to a visual frontend dashboard.

---

## 🚀 Features
- Real-time sensor simulation (temperature, humidity, soil moisture)
- Live dashboard cards
- Soil status indicator (Dry/Normal)
- Last 10 sensor readings table
- Live trend graph
- REST API integration
- Responsive UI

---

## 🛠️ Technologies Used

**Frontend**
- React.js
- JavaScript
- CSS
- Recharts

**Backend**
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
git clone <your-repo-url>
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

Frontend + Backend separation

REST API implementation

IoT data simulation

Responsive dashboard

Proper client–server communication


---

# 🚀 STEP 4 — GitHub Push

From project root run:

```bash
git init
git add .
git commit -m "Initial commit: Agri IoT monitoring app"

Then create repo on GitHub and run:

git branch -M main
git remote add origin https://github.com/anmoljha-21/agri-iot-monitor
git push -u origin main
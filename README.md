# AuraSense: Contactless RF Intelligence System

AuraSense is a modern Electronics and Telecommunication Engineering (ENTC) embedded platform that leverages WiFi Channel State Information (CSI) for contactless human presence detection, breathing monitoring, and activity classification.

Designed for healthcare, smart environments, and edge AI applications, AuraSense turns standard wireless signals into a privacy-preserving sensing layer. It detects movement and physiological signs without the use of cameras, wearables, or microphones—relying purely on RF physics and edge computing.

## 📡 Core Features

1. **Human Presence Detection**: Identify occupancy through WiFi signal disturbances and multipath propagation analysis.
2. **Breathing Rate Estimation**: Isolate micro-movements (0.1–0.5 Hz) using advanced Digital Signal Processing (DSP) to calculate breathing cadence.
3. **Motion & Activity Classification**: Classify human states (walking, sitting, standing) and detect critical events like falls using lightweight Edge AI.
4. **Real-Time Analytics Dashboard**: Monitor RF heatmaps, activity logs, and vitals via a React web interface.
5. **No Local Server Required for Testing**: Uses a public MQTT broker (`broker.hivemq.com`) for instant telemetry without Docker or complex installations.

## 🛠️ Technology Stack

- **Hardware**: ESP32-S3 (programmed via Arduino IDE)
- **Signal Processing**: Python (Hampel filtering, Butterworth Bandpass filters)
- **Backend Core**: Python (Flask, Flask-SocketIO)
- **Communication Protocols**: MQTT (via Paho-MQTT), WebSockets
- **Frontend Dashboard**: React.js, Vite, Lucide-React

## 📂 Repository Structure

```
AuraSense/
├── firmware/
│   └── AuraSense_Node/
│       └── AuraSense_Node.ino   # ESP32-S3 Arduino code for CSI extraction
├── backend/
│   ├── app.py                   # Python Flask & MQTT backend
│   └── requirements.txt         # Backend Python dependencies
├── dsp_pipeline/
│   └── processor.py             # DSP filtering algorithms (Hampel, Butterworth)
├── frontend/                    # React.js dashboard UI (Vite)
└── README.md
```

## 🚀 Deployment Instructions

### 1. Hardware Setup (ESP32-S3)
1. Open `firmware/AuraSense_Node/AuraSense_Node.ino` in the Arduino IDE.
2. Install the **PubSubClient** library via the Library Manager.
3. Update `ssid` and `password` with your local Wi-Fi credentials.
4. Select your ESP32-S3 board and upload the code.

### 2. Backend Setup
1. Ensure Python 3.x is installed.
2. Open a terminal in the `backend` folder:
   ```bash
   cd backend
   pip install -r requirements.txt
   python app.py
   ```
   *The backend will automatically connect to the public `broker.hivemq.com` MQTT server.*

### 3. Frontend Dashboard Setup
1. Ensure Node.js is installed.
2. Open a new terminal in the `frontend` folder:
   ```bash
   cd frontend
   npm install --legacy-peer-deps
   npm run dev
   ```
3. Open your browser to `http://localhost:5173` to view the live dashboard.

## 🔭 Future Scope

- **Multi-Target Tracking**: Implementing advanced MIMO beamforming to distinguish multiple individuals simultaneously.
- **Heart Rate Extraction**: Enhancing the DSP pipeline to isolate 0.8–2.0 Hz micro-movements for ballistocardiography.
- **Federated Learning**: Enabling secure, distributed model updates across multiple smart-home deployments.

---
*AuraSense: Engineering the future of contactless health and environmental intelligence.*

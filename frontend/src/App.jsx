import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { Activity, Heart, ShieldAlert, Wifi, Settings, RefreshCw, Play, MonitorSmartphone, Target, User, Cpu } from 'lucide-react';
import './App.css';

const SOCKET_URL = 'http://localhost:5000';

function App() {
  const [sensorData, setSensorData] = useState({
    state: 'ABSENT',
    breathing_rate: '--',
    heart_rate: '--',
    confidence: '92',
    rssi: '-43',
    variance: '0.31',
    motion: '0.021',
    persons: '0',
    csi_amplitude: []
  });
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const socket = io(SOCKET_URL);
    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));
    socket.on('sensor_update', (data) => {
      setSensorData(prev => ({ ...prev, ...data }));
    });
    return () => socket.disconnect();
  }, []);

  return (
    <div className="app-container">
      {/* 3D Wireframe Background Simulation */}
      <div className="wireframe-container">
        <div className="grid-floor"></div>
        <div className="dome dome-1"></div>
        <div className="dome dome-2"></div>
        <div className="dome dome-3"></div>
        <div className="center-cube"></div>
      </div>

      {/* Top Header */}
      <header className="top-nav">
        <div className="logo-section">
          <div className="logo-icon-wrapper">
             <span className="pi-symbol">π</span>
          </div>
          <div className="logo-text">
            <h1>AuraSense</h1>
            <span>WIFI CSI SENSING OBSERVATORY</span>
          </div>
        </div>
        
        <div className="top-controls">
          <div className="status-indicator">
            <span className="dot pulse"></span> DEMO
          </div>
          <button className="control-btn run-locally">
            <Play size={14} /> Auto-Cycle
          </button>
          <button className="control-btn pose-fusion">
            Pose Fusion
          </button>
          <button className="icon-btn">
            <Settings size={18} />
          </button>
        </div>
      </header>

      {/* Subtitle */}
      <div className="subtitle-text">
        Baseline calibration with no human presence in the monitored zone.
      </div>

      {/* Main Content Area */}
      <main className="main-content">
        
        {/* Left Panel: VITAL SIGNS */}
        <aside className="side-panel left-panel">
          <div className="panel-header">VITAL SIGNS</div>
          
          <div className="metric-group">
            <div className="metric-label">
              <Heart size={14} className="icon-red" /> HEART RATE
            </div>
            <div className="metric-value">
              <span className="number">{sensorData.heart_rate}</span> <span className="unit">BPM</span>
            </div>
            <div className="progress-bar-bg"><div className="progress-bar-fill" style={{width: '0%'}}></div></div>
          </div>

          <div className="metric-group">
            <div className="metric-label">
              <Activity size={14} className="icon-cyan" /> RESPIRATION
            </div>
            <div className="metric-value">
              <span className="number">{sensorData.breathing_rate}</span> <span className="unit">RPM</span>
            </div>
            <div className="progress-bar-bg"><div className="progress-bar-fill" style={{width: '0%'}}></div></div>
          </div>

          <div className="metric-group">
            <div className="metric-label">
              <Target size={14} className="icon-yellow" /> CONFIDENCE
            </div>
            <div className="metric-value highlight-green">
              <span className="number">{sensorData.confidence}</span><span className="unit">%</span>
            </div>
            <div className="progress-bar-bg"><div className="progress-bar-fill bg-green" style={{width: `${sensorData.confidence}%`}}></div></div>
          </div>
        </aside>

        {/* Right Panel: WIFI SIGNAL */}
        <aside className="side-panel right-panel">
          <div className="panel-header">WIFI SIGNAL</div>
          
          <div className="signal-stats">
            <div className="stat-row">
              <span>RSSI</span>
              <span className="stat-val blue">{sensorData.rssi} dBm</span>
            </div>
            <div className="stat-row">
              <span>Variance</span>
              <span className="stat-val blue">{sensorData.variance}</span>
            </div>
            <div className="stat-row">
              <span>Motion</span>
              <span className="stat-val blue">{sensorData.motion}</span>
            </div>
            <div className="stat-row">
              <span>Persons</span>
              <span className="stat-val blue">{sensorData.persons}</span>
            </div>
            
            <div className="signal-waveform">
              <div className="wave-line"></div>
            </div>
          </div>

          <div className="presence-section">
            <div className="panel-header">PRESENCE</div>
            <div className={`presence-btn ${sensorData.state === 'ABSENT' ? 'absent' : 'present'}`}>
              {sensorData.state}
            </div>
          </div>
        </aside>

      </main>

      {/* Bottom Footer */}
      <footer className="bottom-bar">
        <div className="modes">
          <div className="mode-item active">
             <span className="mode-dot pink"></span> Human Pose Estimation
          </div>
          <div className="mode-item">
             <span className="mode-dot red"></span> Vital Sign Monitoring
          </div>
          <div className="mode-item">
             <span className="mode-dot blue"></span> Presence Detection
          </div>
        </div>
        
        <div className="hotkeys">
          <span>[A] Orbit</span>
          <span>[D] Scenario</span>
          <span>[F] FPS</span>
          <span>[S] Settings</span>
          <span>[Space] Pause</span>
        </div>
      </footer>
    </div>
  );
}

export default App;

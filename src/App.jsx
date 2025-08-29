import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import DroneView from './components/DroneView';
import ControlPanel from './components/ControlPanel';
import StatusPanel from './components/StatusPanel';
import './App.css';

function App() {
  const [isConnected, setIsConnected] = useState(false);
  const [batteryLevel, setBatteryLevel] = useState(75);
  const [altitude, setAltitude] = useState(0);
  const [speed, setSpeed] = useState(0);
  const [recording, setRecording] = useState(false);

  useEffect(() => {
    // Simulate connection after 2 seconds
    const timer = setTimeout(() => {
      setIsConnected(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app">
      <Header />
      <div className="main-content">
        <div className="left-panel">
          <DroneView recording={recording} />
          <StatusPanel 
            isConnected={isConnected}
            batteryLevel={batteryLevel}
            altitude={altitude}
            speed={speed}
          />
        </div>
        <div className="right-panel">
          <ControlPanel 
            isConnected={isConnected}
            recording={recording}
            setRecording={setRecording}
            setAltitude={setAltitude}
            setSpeed={setSpeed}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
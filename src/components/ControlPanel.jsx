import React, { useState } from 'react';
import { 
  Play, 
  Pause, 
  RotateCw, 
  ArrowUp, 
  ArrowDown, 
  ArrowLeft, 
  ArrowRight,
  Home,
  Zap,
  Camera,
  Settings
} from 'lucide-react';
import './ControlPanel.css';

const ControlPanel = ({ isConnected, recording, setRecording, setAltitude, setSpeed }) => {
  const [throttle, setThrottle] = useState(50);
  const [yaw, setYaw] = useState(0);
  const [pitch, setPitch] = useState(0);
  const [roll, setRoll] = useState(0);

  const handleThrottleChange = (value) => {
    setThrottle(value);
    setAltitude(value * 2); // Convert to meters
    setSpeed(value * 0.5); // Convert to m/s
  };

  const handleTakeoff = () => {
    if (isConnected) {
      setAltitude(10);
      setSpeed(2);
    }
  };

  const handleLand = () => {
    if (isConnected) {
      setAltitude(0);
      setSpeed(0);
    }
  };

  const handleRecordToggle = () => {
    if (isConnected) {
      setRecording(!recording);
    }
  };

  return (
    <div className="control-panel">
      <div className="panel-header">
        <h3>Flight Control</h3>
        <div className={`connection-status ${isConnected ? 'connected' : 'disconnected'}`}>
          <div className="status-dot"></div>
          <span>{isConnected ? 'Connected' : 'Connecting...'}</span>
        </div>
      </div>

      <div className="control-section">
        <h4>Flight Mode</h4>
        <div className="mode-buttons">
          <button className="mode-btn active">Manual</button>
          <button className="mode-btn">Auto</button>
          <button className="mode-btn">Return</button>
        </div>
      </div>

      <div className="control-section">
        <h4>Primary Controls</h4>
        <div className="primary-controls">
          <button 
            className={`control-action takeoff ${!isConnected ? 'disabled' : ''}`}
            onClick={handleTakeoff}
            disabled={!isConnected}
          >
            <Play size={20} />
            Takeoff
          </button>
          <button 
            className={`control-action land ${!isConnected ? 'disabled' : ''}`}
            onClick={handleLand}
            disabled={!isConnected}
          >
            <Pause size={20} />
            Land
          </button>
          <button 
            className={`control-action return ${!isConnected ? 'disabled' : ''}`}
            disabled={!isConnected}
          >
            <Home size={20} />
            Return
          </button>
        </div>
      </div>

      <div className="control-section">
        <h4>Throttle</h4>
        <div className="throttle-control">
          <div className="throttle-slider">
            <input
              type="range"
              min="0"
              max="100"
              value={throttle}
              onChange={(e) => handleThrottleChange(Number(e.target.value))}
              className="slider"
              disabled={!isConnected}
            />
            <div className="throttle-value">{throttle}%</div>
          </div>
        </div>
      </div>

      <div className="control-section">
        <h4>Direction Control</h4>
        <div className="direction-pad">
          <button className={`dir-btn up ${!isConnected ? 'disabled' : ''}`} disabled={!isConnected}>
            <ArrowUp size={20} />
          </button>
          <div className="dir-row">
            <button className={`dir-btn left ${!isConnected ? 'disabled' : ''}`} disabled={!isConnected}>
              <ArrowLeft size={20} />
            </button>
            <button className={`dir-btn center ${!isConnected ? 'disabled' : ''}`} disabled={!isConnected}>
              <RotateCw size={20} />
            </button>
            <button className={`dir-btn right ${!isConnected ? 'disabled' : ''}`} disabled={!isConnected}>
              <ArrowRight size={20} />
            </button>
          </div>
          <button className={`dir-btn down ${!isConnected ? 'disabled' : ''}`} disabled={!isConnected}>
            <ArrowDown size={20} />
          </button>
        </div>
      </div>

      <div className="control-section">
        <h4>Camera Control</h4>
        <div className="camera-controls">
          <button 
            className={`camera-btn ${recording ? 'recording' : ''} ${!isConnected ? 'disabled' : ''}`}
            onClick={handleRecordToggle}
            disabled={!isConnected}
          >
            <Camera size={18} />
            {recording ? 'Stop Recording' : 'Start Recording'}
          </button>
          <button className={`camera-btn ${!isConnected ? 'disabled' : ''}`} disabled={!isConnected}>
            <Settings size={18} />
            Settings
          </button>
        </div>
      </div>

      <div className="control-section">
        <h4>Emergency</h4>
        <button className="emergency-btn">
          <Zap size={20} />
          Emergency Stop
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
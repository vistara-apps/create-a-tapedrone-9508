import React, { useState, useEffect } from 'react';
import { Camera, Video, Circle, Square, Maximize } from 'lucide-react';
import './DroneView.css';

const DroneView = ({ recording }) => {
  const [cameraMode, setCameraMode] = useState('photo');
  const [isLive, setIsLive] = useState(true);

  useEffect(() => {
    // Simulate live connection
    setIsLive(true);
  }, []);

  return (
    <div className="drone-view">
      <div className="view-header">
        <div className="view-status">
          <div className={`status-indicator ${isLive ? 'live' : 'offline'}`}>
            <div className="status-dot"></div>
            <span>{isLive ? 'LIVE' : 'OFFLINE'}</span>
          </div>
          <div className="view-info">
            <span>1920x1080</span>
            <span>•</span>
            <span>60fps</span>
          </div>
        </div>
        <div className="view-controls">
          <button 
            className={`control-btn ${cameraMode === 'photo' ? 'active' : ''}`}
            onClick={() => setCameraMode('photo')}
          >
            <Camera size={18} />
          </button>
          <button 
            className={`control-btn ${cameraMode === 'video' ? 'active' : ''}`}
            onClick={() => setCameraMode('video')}
          >
            <Video size={18} />
          </button>
          <button className="control-btn">
            <Maximize size={18} />
          </button>
        </div>
      </div>
      
      <div className="view-container">
        <div className="video-feed">
          <div className="video-overlay">
            <div className="crosshair">
              <div className="crosshair-h"></div>
              <div className="crosshair-v"></div>
            </div>
            
            {recording && (
              <div className="recording-indicator">
                <div className="rec-dot"></div>
                <span>REC</span>
              </div>
            )}
            
            <div className="grid-overlay">
              <div className="grid-line grid-v1"></div>
              <div className="grid-line grid-v2"></div>
              <div className="grid-line grid-h1"></div>
              <div className="grid-line grid-h2"></div>
            </div>
          </div>
          
          <div className="feed-content">
            <div className="drone-simulation">
              <div className="horizon-line"></div>
              <div className="terrain"></div>
              <div className="sky-gradient"></div>
            </div>
          </div>
        </div>
        
        <div className="capture-controls">
          <button className="capture-btn secondary">
            <Square size={20} />
          </button>
          <button className={`capture-btn primary ${recording ? 'recording' : ''}`}>
            {recording ? <Square size={24} /> : <Circle size={24} />}
          </button>
          <button className="capture-btn secondary">
            <Camera size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DroneView;
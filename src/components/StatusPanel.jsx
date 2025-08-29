import React from 'react';
import { 
  Battery, 
  Wifi, 
  Thermometer, 
  Navigation, 
  Clock,
  Signal,
  MapPin,
  Wind
} from 'lucide-react';
import './StatusPanel.css';

const StatusPanel = ({ isConnected, batteryLevel, altitude, speed }) => {
  const temperature = 24;
  const signalStrength = 85;
  const flightTime = '12:34';
  const gpsStatus = isConnected ? 'GPS Lock' : 'No GPS';
  const windSpeed = 3.2;

  const getBatteryColor = (level) => {
    if (level > 60) return '#00ff88';
    if (level > 30) return '#ffc107';
    return '#ff4757';
  };

  const getSignalBars = (strength) => {
    const bars = Math.ceil(strength / 25);
    return Array.from({ length: 4 }, (_, i) => i < bars);
  };

  return (
    <div className="status-panel">
      <div className="panel-header">
        <h3>System Status</h3>
        <div className={`system-health ${isConnected ? 'healthy' : 'warning'}`}>
          <div className="health-dot"></div>
          <span>{isConnected ? 'All Systems Operational' : 'System Check'}</span>
        </div>
      </div>

      <div className="status-grid">
        <div className="status-card">
          <div className="status-icon">
            <Battery size={20} style={{ color: getBatteryColor(batteryLevel) }} />
          </div>
          <div className="status-content">
            <div className="status-label">Battery</div>
            <div className="status-value" style={{ color: getBatteryColor(batteryLevel) }}>
              {batteryLevel}%
            </div>
            <div className="battery-bar">
              <div 
                className="battery-fill" 
                style={{ 
                  width: `${batteryLevel}%`,
                  backgroundColor: getBatteryColor(batteryLevel)
                }}
              ></div>
            </div>
          </div>
        </div>

        <div className="status-card">
          <div className="status-icon">
            <Signal size={20} style={{ color: isConnected ? '#00ff88' : '#ff4757' }} />
          </div>
          <div className="status-content">
            <div className="status-label">Signal</div>
            <div className="status-value">{signalStrength}%</div>
            <div className="signal-bars">
              {getSignalBars(signalStrength).map((active, i) => (
                <div 
                  key={i} 
                  className={`signal-bar ${active ? 'active' : ''}`}
                  style={{ backgroundColor: active ? '#00ff88' : 'rgba(255,255,255,0.2)' }}
                ></div>
              ))}
            </div>
          </div>
        </div>

        <div className="status-card">
          <div className="status-icon">
            <Navigation size={20} style={{ color: '#00aaff' }} />
          </div>
          <div className="status-content">
            <div className="status-label">Altitude</div>
            <div className="status-value">{altitude.toFixed(1)}m</div>
          </div>
        </div>

        <div className="status-card">
          <div className="status-icon">
            <Wind size={20} style={{ color: '#00aaff' }} />
          </div>
          <div className="status-content">
            <div className="status-label">Speed</div>
            <div className="status-value">{speed.toFixed(1)} m/s</div>
          </div>
        </div>

        <div className="status-card">
          <div className="status-icon">
            <Thermometer size={20} style={{ color: '#ffc107' }} />
          </div>
          <div className="status-content">
            <div className="status-label">Temperature</div>
            <div className="status-value">{temperature}°C</div>
          </div>
        </div>

        <div className="status-card">
          <div className="status-icon">
            <MapPin size={20} style={{ color: isConnected ? '#00ff88' : '#ff4757' }} />
          </div>
          <div className="status-content">
            <div className="status-label">GPS</div>
            <div className="status-value">{gpsStatus}</div>
          </div>
        </div>

        <div className="status-card">
          <div className="status-icon">
            <Clock size={20} style={{ color: '#00aaff' }} />
          </div>
          <div className="status-content">
            <div className="status-label">Flight Time</div>
            <div className="status-value">{flightTime}</div>
          </div>
        </div>

        <div className="status-card">
          <div className="status-icon">
            <Wind size={20} style={{ color: '#ffffff' }} />
          </div>
          <div className="status-content">
            <div className="status-label">Wind Speed</div>
            <div className="status-value">{windSpeed} m/s</div>
          </div>
        </div>
      </div>

      <div className="telemetry-section">
        <h4>Telemetry Data</h4>
        <div className="telemetry-grid">
          <div className="telemetry-item">
            <span className="telemetry-label">Lat:</span>
            <span className="telemetry-value">37.7749°</span>
          </div>
          <div className="telemetry-item">
            <span className="telemetry-label">Lon:</span>
            <span className="telemetry-value">-122.4194°</span>
          </div>
          <div className="telemetry-item">
            <span className="telemetry-label">Heading:</span>
            <span className="telemetry-value">045°</span>
          </div>
          <div className="telemetry-item">
            <span className="telemetry-label">Satellites:</span>
            <span className="telemetry-value">12</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusPanel;
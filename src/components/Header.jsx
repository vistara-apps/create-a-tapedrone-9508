import React from 'react';
import { Zap, Settings, User } from 'lucide-react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">
          <div className="logo-icon">
            <Zap size={24} />
          </div>
          <span className="logo-text">TapeDrone</span>
        </div>
      </div>
      
      <div className="header-center">
        <nav className="nav">
          <a href="#" className="nav-item active">Control</a>
          <a href="#" className="nav-item">Gallery</a>
          <a href="#" className="nav-item">Settings</a>
          <a href="#" className="nav-item">Analytics</a>
        </nav>
      </div>
      
      <div className="header-right">
        <button className="header-btn">
          <Settings size={20} />
        </button>
        <button className="header-btn">
          <User size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;
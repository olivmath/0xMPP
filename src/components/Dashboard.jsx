import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();

  const handleEnterGovernance = () => {
    navigate('/proposals');
  };

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        <h1 className="dashboard-title">0X</h1>
        
        <div className="dashboard-subtitle">
          <span className="subtitle-text">Multi-Sig</span>
          <span className="subtitle-text">Proposals</span>
          <span className="subtitle-text">Protocol</span>
        </div>
        
        <button 
          className="dashboard-button"
          onClick={handleEnterGovernance}
        >
          Enter in Governance
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartPulse } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="glass-container" style={{ justifyContent: 'center' }}>
      <div className="onboarding-wrapper">
        <div className="splash-card">
          <div className="splash-logo">
            <HeartPulse size={64} strokeWidth={1.5} />
          </div>
          <div>
            <h1>PrecisionGluco</h1>
            <p style={{ marginTop: '0.5rem', fontSize: '1.3rem' }}>Smart Diabetes Management</p>
          </div>
          <button 
            className="btn-primary" 
            style={{ marginTop: '2rem' }}
            onClick={() => navigate('/onboarding')}
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, ClipboardList, ArrowRightCircle } from 'lucide-react';

export default function PathSelection() {
  const navigate = useNavigate();

  return (
    <div className="glass-container" style={{ justifyContent: 'center' }}>
      <div className="onboarding-wrapper" style={{ flexDirection: 'column', gap: '2rem' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <h2>How would you like to proceed?</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Choose the best way to build your health profile
          </p>
        </div>

        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          
          {/* Card A: Prescription Upload */}
          <div 
            className="stat-card violet" 
            style={{ width: '320px', height: '360px', cursor: 'pointer', transition: 'transform 0.3s' }}
            onClick={() => navigate('/prescription')}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-10px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{display:'flex', justifyContent:'space-between'}}>
              <div className="small-stat-icon" style={{ width: '64px', height: '64px' }}><FileText size={32} color="white"/></div>
              <div className="circle-btn"><ArrowRightCircle size={18} color="white"/></div>
            </div>
            <div className="stat-card-bottom" style={{marginTop:'0', flexDirection: 'column', alignItems: 'flex-start'}}>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Upload Report</h3>
                <p className="subtitle" style={{ fontSize: '1rem', lineHeight: '1.4' }}>
                  Have a prescription or lab report? Upload it and our AI will extract the data automatically.
                </p>
              </div>
            </div>
          </div>

          {/* Card B: Questionnaire */}
          <div 
            className="stat-card pink" 
            style={{ width: '320px', height: '360px', cursor: 'pointer', transition: 'transform 0.3s' }}
            onClick={() => navigate('/questionnaire')}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-10px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{display:'flex', justifyContent:'space-between'}}>
              <div className="small-stat-icon" style={{ width: '64px', height: '64px' }}><ClipboardList size={32} color="white"/></div>
              <div className="circle-btn"><ArrowRightCircle size={18} color="white"/></div>
            </div>
            <div className="stat-card-bottom" style={{marginTop:'0', flexDirection: 'column', alignItems: 'flex-start'}}>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Questionnaire</h3>
                <p className="subtitle" style={{ fontSize: '1rem', lineHeight: '1.4' }}>
                  Answer a few simple health questions manually to build your profile.
                </p>
              </div>
            </div>
          </div>

        </div>
        
        <button className="btn-secondary" onClick={() => navigate(-1)} style={{ marginTop: '1rem' }}>
          Go Back
        </button>

      </div>
    </div>
  );
}

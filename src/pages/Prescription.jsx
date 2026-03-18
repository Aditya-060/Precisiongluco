import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, File, CheckCircle } from 'lucide-react';

export default function Prescription() {
  const navigate = useNavigate();
  const [uploaded, setUploaded] = useState(false);

  // Mock upload handler
  const handleUpload = () => {
    setTimeout(() => {
      setUploaded(true);
    }, 1500);
  };

  return (
    <div className="glass-container">
      <div className="onboarding-wrapper" style={{ alignItems: 'flex-start', padding: '2rem 0' }}>
        
        <div style={{ width: '100%', maxWidth: '1000px', margin: '0 auto', display: 'flex', gap: '2rem' }}>
          
          {/* Left Column: Upload & Details */}
          <div className="form-card" style={{ flex: 1, height: 'fit-content' }}>
            <div className="form-header">
              <h2>Document Upload</h2>
              <p>Upload your lab report or prescription</p>
            </div>

            {/* Drag & Drop Zone */}
            <div 
              style={{
                border: '2px dashed var(--purple-light)',
                borderRadius: 'var(--radius-md)',
                padding: '3rem 2rem',
                textAlign: 'center',
                background: 'rgba(107, 85, 184, 0.05)',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
              onClick={handleUpload}
            >
              <UploadCloud size={48} color="var(--purple-primary)" style={{ margin: '0 auto 1rem' }} />
              <h3 style={{ marginBottom: '0.5rem' }}>Drag & drop file here</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Supports PDF, JPG, PNG up to 10MB</p>
              
              {uploaded && (
                <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: '#34C759', fontWeight: 600 }}>
                  <CheckCircle size={20} /> Report_Oct2023.pdf uploaded successfully!
                </div>
              )}
            </div>

            <div className="input-group">
              <label>Document Type</label>
              <div className="selector-group">
                <div className="selector-card active" style={{ padding: '0.75rem' }}>Lab Report</div>
                <div className="selector-card" style={{ padding: '0.75rem' }}>Prescription</div>
              </div>
            </div>

            <div className="form-grid">
              <div className="input-group">
                <label>Report Date</label>
                <input type="date" className="input-field" defaultValue="2023-10-12" />
              </div>
              <div className="input-group">
                <label>Diagnosis?</label>
                <div className="selector-group">
                  <div className="selector-card active" style={{ padding: '0.75rem' }}>Type 2</div>
                  <div className="selector-card" style={{ padding: '0.75rem' }}>None</div>
                </div>
              </div>
            </div>

            <div className="input-group">
              <label>Medications (Tags)</label>
              <div className="input-field" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span className="pill-badge" style={{ background: 'var(--purple-primary)', color: 'white' }}>Metformin &times;</span>
                <span className="pill-badge" style={{ background: 'var(--purple-primary)', color: 'white' }}>Glipizide &times;</span>
              </div>
            </div>

            <div className="form-actions" style={{ marginTop: '2rem' }}>
              <button className="btn-secondary" onClick={() => navigate(-1)}>Back</button>
              <button 
                className="btn-primary" 
                onClick={() => navigate('/dietary-profile')}
                style={{ opacity: uploaded ? 1 : 0.5, pointerEvents: uploaded ? 'auto' : 'none' }}
              >
                Continue to Diet
              </button>
            </div>
          </div>

          {/* Right Column: OCR Output */}
          <div style={{ width: '380px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div className="panel-header" style={{ marginBottom: 0 }}>
              <h2>Extracted Data</h2>
              <span className="view-all">OCR Active</span>
            </div>

            {!uploaded ? (
              <div className="white-card" style={{ textAlign: 'center', padding: '3rem 1.5rem', opacity: 0.6 }}>
                <File size={40} color="var(--text-light)" style={{ margin: '0 auto 1rem' }} />
                <p>Awaiting document upload...</p>
              </div>
            ) : (
              <>
                <div className="stat-card pink" style={{ flex: 'none' }}>
                  <h3 style={{ fontSize: '1rem', opacity: 0.9 }}>HbA1c Level</h3>
                  <div className="stat-card-bottom" style={{ marginTop: '1rem' }}>
                    <h2>6.8 <span style={{ fontSize: '1rem' }}>%</span></h2>
                  </div>
                </div>

                <div className="stat-card violet" style={{ flex: 'none' }}>
                  <h3 style={{ fontSize: '1rem', opacity: 0.9 }}>Fasting Blood Sugar</h3>
                  <div className="stat-card-bottom" style={{ marginTop: '1rem' }}>
                    <h2>112 <span style={{ fontSize: '1rem' }}>mg/dL</span></h2>
                  </div>
                </div>

                <div className="white-card">
                  <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>Other Markers</h3>
                  
                  <div className="activity-list" style={{ marginTop: '1rem' }}>
                    <div className="activity-item" style={{ borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '0.75rem' }}>
                      <div className="activity-details">
                        <h4 style={{ color: 'var(--text-main)' }}>Total Cholesterol</h4>
                      </div>
                      <div style={{ fontWeight: 600 }}>185 mg/dL</div>
                    </div>
                    
                    <div className="activity-item" style={{ borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '0.75rem' }}>
                      <div className="activity-details">
                        <h4 style={{ color: 'var(--text-main)' }}>Triglycerides</h4>
                      </div>
                      <div style={{ fontWeight: 600 }}>142 mg/dL</div>
                    </div>
                    
                    <div className="activity-item">
                      <div className="activity-details">
                        <h4 style={{ color: 'var(--text-main)' }}>Creatinine (Kidney)</h4>
                      </div>
                      <div style={{ fontWeight: 600 }}>0.9 mg/dL</div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

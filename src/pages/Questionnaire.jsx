import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Eye, Battery, AlertCircle } from 'lucide-react';

export default function Questionnaire() {
  const navigate = useNavigate();

  return (
    <div className="glass-container" style={{ justifyContent: 'center' }}>
      <div className="onboarding-wrapper" style={{ padding: '2rem 0' }}>
        
        <div className="form-card" style={{ maxWidth: '700px' }}>
          <div className="form-header">
            <h2>Symptom Questionnaire</h2>
            <p>Help us understand your current health status</p>
          </div>

          <div className="form-grid">
            <div className="input-group">
              <label style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Urination Frequency</span>
                <span style={{color: 'var(--text-muted)'}}>High</span>
              </label>
              <input type="range" min="1" max="5" defaultValue="4" className="input-field" style={{ padding: '0', background: 'transparent' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '-8px' }}>
                <span>Normal</span>
                <span>Very Frequent</span>
              </div>
            </div>

            <div className="input-group">
              <label style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Thirst Level</span>
                <span style={{color: 'var(--text-muted)'}}>Normal</span>
              </label>
              <input type="range" min="1" max="5" defaultValue="2" className="input-field" style={{ padding: '0', background: 'transparent' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '-8px' }}>
                <span>Normal</span>
                <span>Unquenchable</span>
              </div>
            </div>
          </div>

          <div className="form-grid">
            <div className="input-group">
              <label>Recent Weight Loss</label>
              <div style={{ position: 'relative' }}>
                <Activity size={18} style={{ position: 'absolute', left: '1rem', top: '1rem', color: 'var(--text-light)' }} />
                <input type="number" className="input-field" placeholder="0" style={{ paddingLeft: '2.5rem' }} />
                <span style={{ position: 'absolute', right: '1rem', top: '1rem', color: 'var(--text-muted)' }}>kg</span>
              </div>
            </div>
            
            <div className="input-group">
              <label>Vision Issues</label>
              <div style={{ position: 'relative' }}>
                <Eye size={18} style={{ position: 'absolute', left: '1rem', top: '1rem', color: 'var(--text-light)' }} />
                <select className="input-field" style={{ paddingLeft: '2.5rem', appearance: 'none' }}>
                  <option value="none">Clear</option>
                  <option value="blurry">Blurry vision</option>
                  <option value="floaters">Floaters</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-grid">
            <div className="input-group">
              <label>Slow Healing Wounds?</label>
              <div className="selector-group">
                <div className="selector-card" style={{ padding: '0.75rem' }}>Yes</div>
                <div className="selector-card active" style={{ padding: '0.75rem' }}>No</div>
              </div>
            </div>
            <div className="input-group">
              <label>Tingling in Hands/Feet?</label>
              <div className="selector-group">
                <div className="selector-card active" style={{ padding: '0.75rem' }}>Yes</div>
                <div className="selector-card" style={{ padding: '0.75rem' }}>No</div>
              </div>
            </div>
          </div>

          <div className="input-group">
            <label style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Energy Levels (Fatigue)</span>
              <Battery size={18} color="var(--purple-primary)" />
            </label>
            <div className="progress-bar-bg" style={{ height: '12px', marginBottom: '0' }}>
              <div className="progress-fill pink" style={{ width: '40%' }}></div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              <span>Exhausted</span>
              <span>Full of Energy</span>
            </div>
          </div>

          <div className="form-grid">
             <div className="input-group">
              <label>Family History of Diabetes?</label>
              <select className="input-field" style={{ appearance: 'none' }}>
                <option value="none">No History</option>
                <option value="parents">Parents / Siblings</option>
                <option value="grandparents">Grandparents</option>
              </select>
            </div>
            
            <div className="input-group">
              <label>Hunger After Meals?</label>
              <div className="selector-group">
                <div className="selector-card" style={{ padding: '0.75rem' }}>Yes</div>
                <div className="selector-card active" style={{ padding: '0.75rem' }}>No</div>
              </div>
            </div>
          </div>

          <div className="highlight-box" style={{ background: 'rgba(255, 91, 137, 0.05)', color: 'var(--text-main)', border: '1px solid rgba(255, 91, 137, 0.2)', boxShadow: 'none' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <AlertCircle size={24} color="#FF5B89" />
              <div>
                <h4 style={{ fontSize: '0.95rem', marginBottom: '0.2rem' }}>Optional: Skin Condition</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Upload photos of dark patches (Acanthosis Nigricans) if applicable.</p>
              </div>
            </div>
            <button className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', color: '#FF5B89' }}>Upload</button>
          </div>

          <div className="form-actions" style={{ marginTop: '1rem' }}>
            <button className="btn-secondary" onClick={() => navigate(-1)}>Back</button>
            <button className="btn-primary" onClick={() => navigate('/dietary-profile')}>Continue to Diet</button>
          </div>

        </div>
      </div>
    </div>
  );
}

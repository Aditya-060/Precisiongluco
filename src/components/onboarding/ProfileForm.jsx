import React from 'react';
import { User, Calendar, Ruler, Weight, Droplet, MapPin } from 'lucide-react';

export default function ProfileForm({ onNext }) {
  return (
    <div className="form-card">
      <div className="form-header">
        <h2>Personal Profile</h2>
        <p>Tell us a bit about yourself (Step 1 of 2)</p>
      </div>

      <div className="step-indicator">
        <div className="step-dot active"></div>
        <div className="step-dot"></div>
      </div>

      <div className="input-group">
        <label>Full Name</label>
        <div style={{ position: 'relative' }}>
          <User size={18} style={{ position: 'absolute', left: '1rem', top: '1rem', color: 'var(--text-light)' }} />
          <input type="text" className="input-field" placeholder="e.g. John Doe" style={{ paddingLeft: '2.5rem' }} />
        </div>
      </div>

      <div className="form-grid">
        <div className="input-group">
          <label>Date of Birth</label>
          <div style={{ position: 'relative' }}>
            <Calendar size={18} style={{ position: 'absolute', left: '1rem', top: '1rem', color: 'var(--text-light)' }} />
            <input type="date" className="input-field" style={{ paddingLeft: '2.5rem' }} />
          </div>
        </div>
        
        <div className="input-group">
          <label>Blood Group</label>
          <div style={{ position: 'relative' }}>
            <Droplet size={18} style={{ position: 'absolute', left: '1rem', top: '1rem', color: 'var(--text-light)' }} />
            <select className="input-field" style={{ paddingLeft: '2.5rem', appearance: 'none' }}>
              <option value="">Select...</option>
              <option value="A+">A+</option>
              <option value="O+">O+</option>
              <option value="B+">B+</option>
              <option value="AB+">AB+</option>
            </select>
          </div>
        </div>
      </div>

      <div className="input-group">
        <label>Gender</label>
        <div className="selector-group">
          <div className="selector-card active">Male</div>
          <div className="selector-card">Female</div>
          <div className="selector-card">Other</div>
        </div>
      </div>

      <div className="form-grid">
        <div className="input-group">
          <label style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Height</span>
            <span style={{color: 'var(--purple-primary)', cursor: 'pointer', fontSize: '0.8rem'}}>cm / ft</span>
          </label>
          <div style={{ position: 'relative' }}>
            <Ruler size={18} style={{ position: 'absolute', left: '1rem', top: '1rem', color: 'var(--text-light)' }} />
            <input type="number" className="input-field" placeholder="175" style={{ paddingLeft: '2.5rem' }} />
            <span style={{ position: 'absolute', right: '1rem', top: '1rem', color: 'var(--text-muted)' }}>cm</span>
          </div>
        </div>
        
        <div className="input-group">
          <label style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Weight</span>
            <span style={{color: 'var(--purple-primary)', cursor: 'pointer', fontSize: '0.8rem'}}>kg / lbs</span>
          </label>
          <div style={{ position: 'relative' }}>
            <Weight size={18} style={{ position: 'absolute', left: '1rem', top: '1rem', color: 'var(--text-light)' }} />
            <input type="number" className="input-field" placeholder="72" style={{ paddingLeft: '2.5rem' }} />
             <span style={{ position: 'absolute', right: '1rem', top: '1rem', color: 'var(--text-muted)' }}>kg</span>
          </div>
        </div>
      </div>

      {/* Auto-calculated BMI Read-only Highlight */}
      <div className="highlight-box">
        <div>
          <p style={{ opacity: 0.8, fontSize: '0.85rem' }}>Calculated BMI</p>
          <h3 style={{ fontSize: '1.25rem', marginTop: '0.2rem' }}>23.5</h3>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.2)', padding: '0.4rem 1rem', borderRadius: '100px', fontSize: '0.85rem' }}>
          Normal Weight
        </div>
      </div>

      <div className="input-group">
        <label>Location / Region</label>
        <div style={{ position: 'relative' }}>
          <MapPin size={18} style={{ position: 'absolute', left: '1rem', top: '1rem', color: 'var(--text-light)' }} />
          <input type="text" className="input-field" placeholder="City, Country" style={{ paddingLeft: '2.5rem' }} />
        </div>
      </div>

      <div className="form-actions" style={{ justifyContent: 'flex-end' }}>
        <button className="btn-primary" onClick={onNext}>Continue</button>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Briefcase, Moon } from 'lucide-react';

export default function LifestyleForm({ onBack, onNext }) {
  const [stress, setStress] = useState(2);
  const stressEmojis = ['😌', '🙂', '😐', '😟', '😫'];

  return (
    <div className="form-card">
      <div className="form-header">
        <h2>Lifestyle & Habits</h2>
        <p>Your daily routine helps us personalize your care (Step 2 of 2)</p>
      </div>

      <div className="step-indicator">
        <div className="step-dot"></div>
        <div className="step-dot active"></div>
      </div>

      <div className="input-group">
        <label>Occupation Type</label>
        <div style={{ position: 'relative' }}>
          <Briefcase size={18} style={{ position: 'absolute', left: '1rem', top: '1rem', color: 'var(--text-light)' }} />
          <select className="input-field" style={{ paddingLeft: '2.5rem', appearance: 'none' }}>
            <option value="">Select...</option>
            <option value="desk">Desk Job (Sedentary)</option>
            <option value="active">Active/Field Job</option>
            <option value="remote">Working from Home</option>
            <option value="student">Student</option>
          </select>
        </div>
      </div>

      <div className="form-grid full">
        <div className="input-group">
          <label style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Physical Activity</span>
            <span style={{color: 'var(--text-muted)'}}>Moderate</span>
          </label>
          <input type="range" min="1" max="5" defaultValue="3" className="input-field" style={{ padding: '0', background: 'transparent' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '-8px' }}>
            <span>Sedentary</span>
            <span>Highly Active</span>
          </div>
        </div>
      </div>

      <div className="form-grid">
        <div className="input-group">
          <label>Sleep Hours (avg)</label>
          <div style={{ position: 'relative' }}>
            <Moon size={18} style={{ position: 'absolute', left: '1rem', top: '1rem', color: 'var(--text-light)' }} />
            <input type="number" min="3" max="14" className="input-field" placeholder="7" style={{ paddingLeft: '2.5rem' }} />
            <span style={{ position: 'absolute', right: '1rem', top: '1rem', color: 'var(--text-muted)' }}>hrs</span>
          </div>
        </div>
        
        <div className="input-group">
          <label>Blood Sugar Check?</label>
          <div className="selector-group">
            <div className="selector-card active" style={{ padding: '0.75rem' }}>Yes</div>
            <div className="selector-card" style={{ padding: '0.75rem' }}>No</div>
          </div>
        </div>
      </div>

      <div className="form-grid">
         <div className="input-group">
          <label>Smoking</label>
          <div className="selector-group">
             <div className="selector-card" style={{ padding: '0.75rem' }}>Yes</div>
             <div className="selector-card active" style={{ padding: '0.75rem' }}>No</div>
          </div>
        </div>
        <div className="input-group">
          <label>Alcohol</label>
          <div className="selector-group">
             <div className="selector-card" style={{ padding: '0.75rem' }}>Occa.</div>
             <div className="selector-card active" style={{ padding: '0.75rem' }}>No</div>
          </div>
        </div>
      </div>

      <div className="input-group">
        <label>Stress Level</label>
        <div className="selector-group" style={{ justifyContent: 'space-between' }}>
          {[0, 1, 2, 3, 4].map(level => (
            <div 
              key={level} 
              className={`selector-card ${stress === level ? 'active' : ''}`}
              onClick={() => setStress(level)}
              style={{ fontSize: '1.5rem', padding: '0.5rem' }}
            >
              {stressEmojis[level]}
            </div>
          ))}
        </div>
      </div>

      <div className="form-actions">
        <button className="btn-secondary" onClick={onBack}>Back</button>
        <button className="btn-primary" onClick={onNext}>Complete Profile</button>
      </div>
    </div>
  );
}
